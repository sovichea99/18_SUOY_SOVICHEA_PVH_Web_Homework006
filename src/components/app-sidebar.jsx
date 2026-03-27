"use client"

import * as React from "react"
import { 
  Package, 
  Users, 
  LayoutGrid, 
  Settings, 
  GalleryVerticalEndIcon 
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "../components/ui/sidebar"

import { NavMain } from "@/components/nav-main"
import { TeamSwitcher } from "@/components/team-switcher"

const data = {
  user: {
    name: "Admin User",
    email: "admin@example.com",
    avatar: "/avatars/admin.jpg",
  },
  teams: [
    {
      name: "My Store",
      logo:<GalleryVerticalEndIcon />,
      plan: "Pro Plan",
    },
  ],
  navMain: [
    {
      title: "Products",
      url: "/products",
      icon: <Package />, 
    },
    {
      title: "Customers",
      url: "/customers",
      icon: <Users />,
    },
    {
      title: "Categories",
      url: "/categories",
      icon: <LayoutGrid />,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: <Settings />,
    },
  ],
}

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <div className="text-red-500 text-md flex justify-center p-6 group-data-[collapsible=icon]:hidden">Sign out</div>
      <SidebarRail />
    </Sidebar>
  )
}