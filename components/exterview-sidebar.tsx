"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { 
  Home,
  Briefcase,
  CalendarDays, 
  Settings, 
  Menu, 
  SquareMenu,
  PanelLeft,
  X,
  GraduationCap,
  Users2
} from "lucide-react"
import { 
  PersonIcon,
  QuestionMarkCircledIcon,
  GearIcon,
  IdCardIcon,
  RocketIcon
} from "@radix-ui/react-icons"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
// Simple OrgLogo component defined inline to resolve missing import
const OrgLogo = () => (
  <div className="flex items-center gap-2">
    <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
    <span className="font-medium text-black dark:text-white whitespace-pre">Exterview</span>
  </div>
)
import { NavUser } from "./common/nav-user"

// Define types
interface SidebarContextProps {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  animate: boolean
  state: "expanded" | "collapsed"
  toggleSidebar: () => void
  isLocked: boolean
  setIsLocked: React.Dispatch<React.SetStateAction<boolean>>
}

interface SidebarLinkProps {
  href: string
  icon: React.ReactElement
  label: string
  isActive?: boolean
  onClick?: (e: React.MouseEvent) => void
}

// Create sidebar context
const SidebarContext = React.createContext<SidebarContextProps | undefined>(undefined)

export const useSidebar = () => {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

// Sidebar Provider component
export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode
  open?: boolean
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>
  animate?: boolean
}) => {
  const [openState, setOpenState] = useState(true)
  const [isLocked, setIsLocked] = useState(true)
  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false

  const open = openProp !== undefined ? openProp : openState
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState
  const state = open ? "expanded" : "collapsed"

  const toggleSidebar = () => {
    if (!open) {
      // When clicking expand while collapsed
      setOpen(true)      // Expand the sidebar
      setIsLocked(true)  // Keep it expanded and disable hover
    } else if (!isLocked) {
      // When clicking expand while temporarily expanded (from hover)
      setIsLocked(true)  // Lock it in expanded state
    } else {
      // When clicking collapse while expanded
      setOpen(false)     // Collapse the sidebar
      setIsLocked(false) // Enable hover functionality
    }
  }

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate, state, toggleSidebar, isLocked, setIsLocked }}>
      {children as React.ReactNode}
    </SidebarContext.Provider>
  )
}

// Sidebar collapse button component
function SidebarCollapseButton() {
  const { state, toggleSidebar } = useSidebar()
  const isCollapsed = state === "collapsed"


  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className="h-8 w-8 absolute right-2 top-6 z-10"
      title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
    >
      <PanelLeft className="h-4 w-4" />
    </Button>
  )
}

// Sidebar link component
const SidebarLink = ({ href, icon, label, isActive, onClick }: SidebarLinkProps) => {
  const { open, animate } = useSidebar()

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center py-2 text-base min-w-[48px] min-h-[48px]",
        open ? "justify-start gap-5 px-2" : "justify-center px-2",
        isActive ? "text-neutral-800 font-medium bg-neutral-100 rounded-md" : "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100/50 rounded-md",
        "group/sidebar",
      )}
      onClick={onClick}
    >
      {React.cloneElement(icon as React.ReactElement, {
        className: cn(
          "flex-shrink-0 transition-transform duration-200",
          open ? "h-5 w-5" : "h-4 w-4",
          !open && "transform scale-110",
          isActive ? "text-neutral-800" : "text-neutral-600"
        ),
      } as { className: string })}
      <motion.span
        animate={{
          width: open ? "auto" : "0",
          opacity: animate ? (open ? 1 : 0) : 1,
          visibility: open ? "visible" : "hidden"
        }}
        className="text-lg group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre overflow-hidden"
      >
        {label}
      </motion.span>
    </Link>
  );
}

// Desktop sidebar component
const DesktopSidebar = ({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof motion.div>, 'children'> & { children: React.ReactNode | null }) => {
  const { open, setOpen, animate, isLocked } = useSidebar()

  return (
    <motion.div
      className={cn(
        "h-full hidden md:flex md:flex-col bg-background border-r flex-shrink-0",
        open ? "px-3 py-4" : "px-1 py-4",
        className,
      )}
      animate={{
        width: animate ? (open ? "250px" : "60px") : "250px",
      }}
      onMouseEnter={() => !isLocked && setOpen(true)}
      onMouseLeave={() => !isLocked && setOpen(false)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Mobile sidebar component
const MobileSidebar = ({ className, children, ...props }: React.ComponentProps<"div"> & { children: React.ReactNode }) => {
  const { open, setOpen } = useSidebar()

  return (
    <>
      <div
        className={cn(
  "h-5 sm:h-16 px-4 py-4 flex flex-row md:hidden items-center justify-between bg-background border-b w-[60px] absolute md:static left-0 top-[15px]",
)}
        {...props}
      >
        <div className="flex justify-end z-20 w-full">
          <SquareMenu className="text-neutral-800 dark:text-neutral-200 cursor-pointer" onClick={() => setOpen(!open)} />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className={cn(
                "fixed h-full w-full inset-0 bg-background p-2 sm:p-10 z-[100] flex flex-col justify-between",
                className,
              )}
            >
              <div
                className="absolute right-10 top-5 sm:top-10 z-50 text-neutral-800 dark:text-neutral-200 cursor-pointer"
                onClick={() => setOpen(!open)}
              >
                {/* <X /> */}
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

// Main sidebar component
export const SidebarBody = ({ className, children, ...props }: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <DesktopSidebar className={className} {...props}>
        {children as React.ReactNode}
      </DesktopSidebar>
      <MobileSidebar className={className} {...(props as React.ComponentProps<"div">)}>
        {children as React.ReactNode}
      </MobileSidebar>
    </>
  )
}

// Organization logo component
// export const OrgLogo = () => {
//   return (
//     <div className="flex items-center gap-2">
//       <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
//       <span className="font-medium text-black dark:text-white whitespace-pre">Exterview</span>
//     </div>
//   )
// }

// Main exported sidebar component
export function ExterviewSidebar({ activePage = "dashboard" }) {
  const { toast } = useToast()
  const router = useRouter()
  const [user, setUser] = useState<any>({ "custom:firstName": 'fetching'})
  const [open, setOpen] = useState(true)

  // Set --sidebar-width CSS variable on :root for global layout sync
  // Ensure sidebar CSS variable is set after DOM paint for layout sync
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Use requestAnimationFrame to ensure layout is updated after sidebar animation
      const raf = window.requestAnimationFrame(() => {
        const width = open ? '250px' : '60px';
        document.documentElement.style.setProperty('--sidebar-width', width);
      });
      return () => {
        window.cancelAnimationFrame(raf);
        document.documentElement.style.removeProperty('--sidebar-width');
      };
    }
  }, [open]);

  const showUnderDevelopmentToast = (e: React.MouseEvent, itemName: string) => {
    e.preventDefault()
    toast({
      title: `${itemName} - Under Development`,
      description: "This feature is currently under development and will be available soon.",
    })
  }

  const rawUserType = user["custom:userType"] ?? "recruiter"
  const userType = rawUserType.toLowerCase()
  const prefix = `/${userType}`

  // Main menu links
  const mainMenuLinks = [
    {
      label: "Dashboard",
      href: `${prefix}/dashboard`,
      icon: <Home />,
      isActive: activePage === "dashboard",
    },
    {
      label: "Jobs",
      href: `${prefix}/jobs`,
      icon: <Briefcase />,
      isActive: activePage === "jobs",
    },
    {
      label: "Interviewers",
      href: `${prefix}/allinterviewers`,
      icon: <IdCardIcon className="h-6 w-6" />,
      isActive: activePage === "interviewer",
    },
    {
      label: "Candidates",
      href: `${prefix}/candidates`,
      icon: <GraduationCap />,
      isActive: activePage === "candidates",
    },
    {
      label: "Team",
      href: "/recruiter/admins",
      icon: <Users2 />,
      isActive: activePage === "team",
    },
    {
      label: "Calendar",
      href: "/recruiter/calendar",
      icon: <CalendarDays />,
      isActive: activePage === "calendar",
    },
  ]

  // Preference links
  const preferenceLinks = [
    {
      label: "Settings",
      href: "/recruiter/settings",
      icon: <GearIcon className="h-6 w-6" />,
      isActive: activePage === "settings",
    },
    {
      label: "Help Center",
      href: "#",
      icon: <QuestionMarkCircledIcon className="h-6 w-6" />,
      isActive: activePage === "help",
      onClick: (e: React.MouseEvent) => showUnderDevelopmentToast(e, "Help Center"),
    },
  ]

  

  return (
    <SidebarProvider open={open} setOpen={setOpen}>
      <SidebarBody className="justify-between gap-10">
        <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden scaled-ui"style={{ minHeight: '88%' }}>
          {/* Header with logo and collapse button */}
          <div className={cn("flex h-2 sm:h-16 items-center relative")}>
            <motion.div
              animate={{
                opacity: open ? 1 : 0,
                width: open ? "auto" : "0",
                visibility: open ? "visible" : "hidden"
              }}
            >
              <Link href={`${prefix}/dashboard`} className="flex gap-2 font-semibold">
                <OrgLogo />
              </Link>
            </motion.div>
            <SidebarCollapseButton />
          </div>

          {/* Main menu section */}
          <div className="mt-1 sm:mt-8">
            <div className="mb-4 px-0">
              <motion.p
                animate={{
                  opacity: open ? 1 : 0,
                  visibility: open ? "visible" : "hidden",
                  height: "auto"
                }}
                className="text-xs uppercase text-neutral-500"
              >
                <img src="/assets/rockstar/Logo-Mobile.png" alt='' className="h-12 ml-0 block sm:hidden" />
              </motion.p>
            </div>
            <div className="flex flex-col gap-1 px-1 sm:gap-2 sm:px-2">
              {mainMenuLinks.map((link, idx) => (
                <SidebarLink key={idx} href={link.href} icon={link.icon} label={link.label} isActive={link.isActive} />
              ))}
            </div>
          </div>

          {/* Preference section */}
          <div className="mt-8">
            <div className="mb-4 px-2">
              <motion.p
                animate={{
                  opacity: open ? 1 : 0,
                  visibility: open ? "visible" : "hidden",
                  height: "auto"
                }}
                className="text-xs uppercase text-neutral-500"
              >
                PREFERENCE
              </motion.p>
            </div>
            <div className="flex flex-col gap-2 px-2">
              {preferenceLinks.map((link, idx) => (
                <SidebarLink
                  key={idx}
                  href={link.href}
                  icon={link.icon}
                  label={link.label}
                  isActive={link.isActive}
                  onClick={link.onClick}
                />
              ))}
            </div>
          </div>
        </div>

        {/* User profile section */}
        <div className="border-t pt-4">
          <motion.div
            animate={{
              opacity: open ? 1 : 0,
              height: open ? "auto" : 0,
            }}
            className="overflow-hidden scaled-ui"
          >
            <NavUser
              user={{
                name: user["custom:firstName"] ?? "Guest",
                phonenumber: user["phone_number"] ?? "",
                avatar: "",
                redirectRoute: `${userType}/sign-in`,
              }}
            />
          </motion.div>
        </div>
      </SidebarBody>
    </SidebarProvider>
  )

}

// For backward compatibility
export const ExterviewSidebarComponent = ExterviewSidebar
