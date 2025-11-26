import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";
import { BarChart3, Coins, Image, Droplets, Zap, Share2, Users, Settings, BookOpen } from "lucide-react";

const menuItems = [
  { title: "Dashboard", icon: BarChart3, href: "/" },
  { title: "Token Manager", icon: Coins, href: "/token" },
  { title: "NFT Gallery", icon: Image, href: "/nfts" },
  { title: "Liquidity Pools", icon: Droplets, href: "/liquidity" },
  { title: "Meme Wrapper", icon: Zap, href: "/wrapper" },
  { title: "Cross-Chain Bridge", icon: Share2, href: "/bridge" },
  { title: "Farming", icon: Users, href: "/farming" },
  { title: "Admin Panel", icon: Settings, href: "/admin" },
  { title: "Documentation", icon: BookOpen, href: "/docs" },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 py-3 text-lg font-bold">MEME EATER</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={location === item.href}>
                    <Link href={item.href} className="flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
