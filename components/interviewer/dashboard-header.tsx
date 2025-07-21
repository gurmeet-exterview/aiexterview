"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ChevronRight, Ellipsis } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import CustomDropDown from "../custom/drop-down";

// Utility: Capitalize and format
const formatBreadcrumbName = (segment: string) => {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export function DashBoardHeader({ tabs }: { tabs?: boolean }) {
  const pathname = usePathname();

  const getBreadcrumb = () => {
    const rawParts = pathname.split("/").filter(Boolean);

    // Exclude unwanted parts like "rockstar"
    const pathParts = rawParts.filter((part) => part !== "rockstar");

    const breadcrumb: any = [];

    // Dynamically build from pathParts
    pathParts.forEach((part, index) => {
      const fullPath = `/${pathParts.slice(0, index + 1).join("/")}`;
      breadcrumb.push({
        name: formatBreadcrumbName(part),
        path: fullPath,
      });
    });

    return breadcrumb;
  };

  const breadcrumb = getBreadcrumb();
  return (
    <header>
      <div className="px-1 py-3 border-b">
        <div className="flex items-center mb-2">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-2xl font-semibold">
              {breadcrumb[breadcrumb.length - 1]?.name}
            </h1>
          </div>
        </div>

        {/* Breadcrumb Links */}
        <div className="flex items-center text-sm text-muted-foreground mt-1">
          {breadcrumb.map((item: any, index: any) => (
            <span key={index} className="flex items-center">
              {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
              {index === breadcrumb.length - 1 ? (
                <span>{item.name}</span>
              ) : (
                <Link href={item.path} className="hover:text-foreground">
                  {item.name}
                </Link>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Optional header controls */}
      {
        tabs &&
        <div className="py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-xs font-medium p-2 bg-white w-fit rounded-[4px]">
              Dashboard
            </div>
            <div className="border-[white] border-2 h-8" />
            <div className="bg-white rounded-[50%] w-8 h-8 flex items-center justify-center"><Ellipsis size={16} /></div>
            <div />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search"
                className="w-64 pl-4 py-2 pr-4 rounded-3xl"
              />
            </div>
            <CustomDropDown />
          </div>
        </div>
      }
    </header>
  );
}

