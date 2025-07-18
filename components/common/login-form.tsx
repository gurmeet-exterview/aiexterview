"use client"

import * as React from "react"
import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { Globe, Phone } from "lucide-react"
import { useForm } from "react-hook-form"

import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"
import { setPhone, setPending } from "@/store/slices/auth-interviewer"
import { mutationWrapper } from "@/graphql/mutation-wrapper"
import { requestOTP } from "@/graphql/mutations/request-otp"
import { confirmSignIn, signIn, signOut } from "@aws-amplify/auth"
import { authClient } from "@/lib/auth/custom/client"
import { loginSchema, type LoginSchema } from "@/schemas/recruiter/login"

interface OAuthProvider {
  id: "google" | "discord"
  name: string
  logo: string
}

const oAuthProviders = [
  { id: "google", name: "Google", logo: "/assets/logo-google.svg" },
  { id: "discord", name: "Discord", logo: "/assets/logo-discord.svg" },
] satisfies OAuthProvider[]

export function LoginForm(props: any) {
  const { handleLinkedinSignIn } = props
  const { userType } = props
  const dispatch = useDispatch()
  const [otp, setOTP] = useState(Array(6).fill(""))
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const otpInputs = useRef<(HTMLInputElement | null)[]>([])
  const { toast } = useToast()
  const router = useRouter()
  React.useEffect(() => {
    const checkAndSignOut = async () => {
      try {
          await signOut({ global: true }); // Global sign out clears all sessions
      } catch (err) {
        console.log("No existing session or already signed out");
      }
    };
  
    checkAndSignOut();
  }, []);
  const onAuth = React.useCallback(async (providerId: OAuthProvider["id"]): Promise<void> => {
    setPending(true)

    const { error } = await authClient.signInWithOAuth({ provider: providerId })

    if (error) {
      setPending(false)
      alert(error)
      return
    }

    setPending(false)

    // Redirect to OAuth provider
  }, [])

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      otp: "",
    },
  })

  const handleOTPChange = (index: number, value: string) => {
    if (value && !/^\d+$/.test(value)) return

    const newOTP = [...otp]
    newOTP[index] = value.slice(0, 1)
    setOTP(newOTP)
    form.setValue("otp", newOTP.join(""))

    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus()
    } else if (value && index === 5) {
      // Auto-verify when all 6 digits are entered
      const completeOTP = [...newOTP.slice(0, 5), value].join("")
      if (completeOTP.length === 6) {
        form.setValue("otp", completeOTP)
        const formValues = form.getValues()
        verifyOTP({ ...formValues, otp: completeOTP })
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus()
    }
  }

  const sendOTP = async (phone: string) => {
    const phoneWithPrefix = phone.startsWith("+91") ? phone : "+91" + phone
    console.log(phoneWithPrefix, 3131241356)
    setIsLoading(true)
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const response = (await mutationWrapper(requestOTP, { phone: phoneWithPrefix })) as any
      toast({
        title: "OTP Sent",
        description: response.requestOTP.message || "OTP has been sent to your phone",
      })
    } catch (error) {
      console.error("Error sending OTP:", error) // will be removed after integrating apis
      toast({
        title: "Error",
        description: "Failed to send OTP. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const verifyOTP = async (data: LoginSchema) => {
    if (!data.otp || data.otp.trim() === "" || data.otp.length !== 6) {
      toast({
        title: "Error",
        description: "Please enter a valid 6-digit OTP",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      return confirmSignIn({ challengeResponse: data.otp || "" }).then((res) => {
        console.log("Verifying OTP:", res) // Debugging log (to be removed later)
        if (!res?.isSignedIn) {
          toast({
            title: "Error",
            description: "Invalid OTP. Please try again.",
            variant: "destructive",
          })
          setIsLoading(false)
          return
        }
        toast({
          title: "Success",
          description: "Successfully logged in.",
        })
        router.push(`/${userType}/dashboard`)
        return res
      })
    } catch (error) {
      console.error("OTP verification error:", error)
      toast({
        title: "Error",
        description: "Failed to verify OTP. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmit = async (data: LoginSchema) => {
    if (!otpSent) {
      try {
        const phoneWithPrefix = "+91" + data.phone
        const { nextStep } = await signIn({
          username: phoneWithPrefix,
          password: phoneWithPrefix,
          options: {
            authFlowType: "CUSTOM_WITH_SRP",
          },
        })
        console.log("222", nextStep)
        if (nextStep.signInStep === "DONE") {
          // UserProvider will handle Router refresh
          // After refresh, GuestGuard will handle the redirect
          return
        }
        console.log("333", nextStep)
        if (nextStep.signInStep === "CONFIRM_SIGN_IN_WITH_CUSTOM_CHALLENGE") {
          // setSendOtp(false);
          setOtpSent(true)
          return
        }
        console.log("444")
        dispatch(setPhone(phoneWithPrefix))
        // await sendOTP(phoneWithPrefix);
      } catch (error) {
        console.error("Error initiating login:", error)
        toast({
          title: "Error",
          description: "User not found or login failed. Please check your phone number.",
          variant: "destructive",
        })
      }
    } else {
      await verifyOTP(data)
    }
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-between gap-10">
      <div className="flex justify-between items-center w-full">
        <Image src="/assets/rockstar/logo.png" alt="Exterview Logo" width={140} height={24} className="h-8 w-auto" />
        <Button variant="outline" className="inline-flex items-center gap-2 text-sm py-0 font-medium">
          <Globe className="h-4 w-4" />
          <span>Visit Website</span>
        </Button>
      </div>
      <div className="flex-1 h-full flex flex-col justify-center items-center w-full">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">Login</h1>
            <p className="text-sm text-muted-foreground">Enter your phone number to receive a one time passcode</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder="Enter 10 digit number"
                          {...field}
                          className="pl-16"
                          disabled={otpSent}
                          maxLength={10}
                          onChange={(e) => {
                            // Only allow digits
                            const value = e.target.value.replace(/\D/g, "")
                            field.onChange(value)
                          }}
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          <Phone className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-500 font-medium">+91</span>
                        </div>
                      </div>
                    </FormControl>
                    <FormDescription>Please enter your 10 digit phone number</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className={otpSent ? "block" : "hidden"}>
                <FormField
                  control={form.control}
                  name="otp"
                  render={({}) => (
                    <FormItem>
                      <FormLabel>Enter OTP</FormLabel>
                      <FormControl>
                        <div className="flex gap-3">
                          {Array(6)
                            .fill(0)
                            .map((_, index) => (
                              <Input
                                key={index}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                className="text-center text-lg p-0"
                                value={otp[index]}
                                onChange={(e) => handleOTPChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                disabled={isLoading}
                                ref={(el) => {
                                  otpInputs.current[index] = el
                                }}
                              />
                            ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" className="w-full bg-[#1561ff]" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                    {otpSent ? "Verifying..." : "Sending OTP..."}
                  </div>
                ) : otpSent ? (
                  "Verify"
                ) : (
                  "Send OTP"
                )}
              </Button>
            </form>
          </Form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            {userType === "interviewer" && (
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#FAFAFA] px-2 ">Or</span>
              </div>
            )}
          </div>

          {userType === "interviewer" && (
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start gap-2 rounded-lg h-full"
                onClick={() => console.log("Sign in with Google")} // will be removed after integrating apis
              >
                <Image src="/assets/rockstar/mail.png" alt="Google Logo" width={20} height={20} className="h-8 w-8" />
                Sign in with Gmail
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start gap-2 h-full rounded-lg"
                onClick={() => handleLinkedinSignIn()} // will be removed after integrating apis
              >
                <Image
                  src="/assets/rockstar/linkedin.png"
                  alt="LinkedIn Logo"
                  width={20}
                  height={20}
                  className="h-8 w-8"
                />
                Sign in with LinkedIn
              </Button>
            </div>
          )}
        </div>
      </div>
      {userType === "interviewer" && (
        <p className="text-center text-sm ">
          Don't have an account?{" "}
          <Link href="/auth/rockstar/sign-up" className="font-medium underline underline-offset-4">
            Register here
          </Link>
        </p>
      )}
    </div>
  )
}
