import { Link } from "react-router-dom";
import * as Sidebar from "@/components/ui/sidebar";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, Film01Icon, UserIcon } from "@hugeicons/core-free-icons";

const navItems = [
  { title: "Home", icon: Home01Icon, url: "/" },
  { title: "Movies", icon: Film01Icon, url: "/movies" },
];

const accountItems = [{ title: "Customer", icon: UserIcon, url: "/customer" }];

export function AppSidebar() {
  return (
    <Sidebar.Sidebar>
      <Sidebar.SidebarHeader className="">
        <span className="text-lg font-bold">Niche Movies</span>
        <hr className="fill-black" />
      </Sidebar.SidebarHeader>

      <Sidebar.SidebarContent>
        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Navigation</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu>
              {navItems.map((item) => (
                <Sidebar.SidebarMenuItem key={item.title}>
                  <Sidebar.SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                      <span>{item.title}</span>
                    </Link>
                  </Sidebar.SidebarMenuButton>
                </Sidebar.SidebarMenuItem>
              ))}
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>

        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Account</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu>
              {accountItems.map((item) => (
                <Sidebar.SidebarMenuItem key={item.title}>
                  <Sidebar.SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                      <span>{item.title}</span>
                    </Link>
                  </Sidebar.SidebarMenuButton>
                </Sidebar.SidebarMenuItem>
              ))}
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>
      </Sidebar.SidebarContent>

      <Sidebar.SidebarFooter className="px-4 py-3">
        <p className="text-muted-foreground text-xs">
          © Niche Movie Rental inc. (2025)
        </p>
      </Sidebar.SidebarFooter>
    </Sidebar.Sidebar>
  );
}
