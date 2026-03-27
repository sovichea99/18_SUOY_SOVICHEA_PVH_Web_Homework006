"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";

export function TeamSwitcher({ teams }) {
  const router = useRouter();
  const [activeTeam, setActiveTeam] = React.useState(teams[0]);

  if (!activeTeam) return null;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          onClick={() => router.push("/")}
          className="data-open:bg-orange-500 data-open:text-sidebar-accent-foreground"
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-orange-500 text-sidebar-primary-foreground">
            {activeTeam.logo}
          </div>

          <div className="grid flex-1 text-left text-lg leading-tight">
            <div className="flex flex-col gap-0.5 leading-none">
              <span
                className="truncate font-sans font-bold tracking-tight bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#ea580c] 
    bg-clip-text !text-transparent selection:bg-orange-100"
              >
                HRD Shop
              </span>

              <span
                className="block truncate text-[10px] font-extrabold uppercase tracking-widest 
    bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#ea580c] 
    bg-clip-text !text-transparent selection:bg-orange-100"
              >
                Admin V2.0
              </span>
            </div>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
