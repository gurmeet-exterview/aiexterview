import { useEffect, useState, ComponentType } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, fetchAuthSession } from "aws-amplify/auth";

const roleRoutes = {
  admin: ["/admin"],
  recruiter: ["/recruiter"],
  internal_interviewer: ["/internal-interviewer"],
  external_interviewer: ["/external-interviewer"],
  super_admin: ["/super-admin"],
};
export default function withAuth(Component: ComponentType<any>, allowedRoles: string[] = [], redirectUrl: string = "/") {
  interface UserState {
    userId: string;
    userRole: string;
  }

  return function AuthGuard(props:any) {
    const [user, setUser] = useState<UserState | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
      async function checkAuth() {
        try {
          const userData = await getCurrentUser();
          console.log('userData', userData);
          if (!userData) {
            throw new Error("User not authenticated");
          }
          
          // Fetching userPoolId from session
          const session = await fetchAuthSession();
          const idToken = session.tokens?.idToken?.payload;
          const userPoolId = idToken?.iss?.split("/")[idToken?.iss?.split("/").length-1] || "";
          
          let userRole = "";
          
          if (userPoolId === process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID) {
            userRole = "super_admin";
          } else if (userPoolId === process.env.NEXT_PUBLIC_RECRUITER_USER_POOL_ID) {
            userRole = "admin";
          } else if (userPoolId === process.env.NEXT_PUBLIC_INTERVIEWER_USER_POOL_ID) {
            userRole = "internal_interviewer";
          } else if (userPoolId === process.env.NEXT_PUBLIC_COGNITOPOOLID) {
            userRole = "external_interviewer";
          }
          // Future upgrade: Using Cognito Groups instead
          // const userRole = userData.signInUserSession.accessToken.payload["cognito:groups"]?.[0];
          
          if (!allowedRoles.includes(userRole)) {
            router.replace("/unauthorized");
          } else {
            setUser({ userId: userData.userId, userRole });
          }
        } catch (error) {
          console.log(redirectUrl, 'redirectUrl');
          router.push(redirectUrl);
          console.error("Error checking authentication:", error);
        } finally {
          setLoading(false);
        }
      }
      console.log("checkAuth");
      checkAuth();
    }, [router]);

    // if (loading) return <p>Loading...</p>;
    return <Component {...props} user={user} />;
  };
}

export function withNoAuth(Component: ComponentType<any>, redirectUrl = "/") {
  return function NoAuthGuard(props: any ) {
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
      async function checkAuth() {
        try {
          await getCurrentUser();
          router.push(redirectUrl);
        } catch {
          setLoading(false);
        }
      }
      checkAuth();
    }, [router]);

    if (loading) return <p>User already logged in, redirecting to dashboard...</p>;
    return <Component {...props} />;
  };
}
