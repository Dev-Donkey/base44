import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, Receipt, Package, Users, Building, BarChart3, Settings, LogOut, User as UserIcon
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { User } from "@/entities/User";

const navigationItems = [
  { title: "Dashboard", url: createPageUrl("Dashboard"), icon: LayoutDashboard, roles: ["admin", "user"] },
  { title: "Orders & Invoices", url: createPageUrl("Invoices"), icon: Receipt, roles: ["admin", "user"] },
  { title: "Products", url: createPageUrl("Products"), icon: Package, roles: ["admin", "user"] },
  { title: "Customers", url: createPageUrl("Customers"), icon: Users, roles: ["admin", "user"] },
  { title: "Branches", url: createPageUrl("Branches"), icon: Building, roles: ["admin"] },
  { title: "Reports", url: createPageUrl("Reports"), icon: BarChart3, roles: ["admin", "user"] },
  { title: "User Management", url: createPageUrl("UserManagement"), icon: UserIcon, roles: ["admin"] },
  { title: "Settings", url: createPageUrl("Settings"), icon: Settings, roles: ["admin"] }
];

export default function DesktopLayout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    User.me().then(setUser).catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    await User.logout();
    window.location.reload();
  };

  const filteredNavItems = navigationItems.filter(item => 
    !user || item.roles.includes(user.role)
  );

  return (
    <div className="min-h-screen flex w-full bg-background text-foreground">
      <Sidebar className="glass-effect border-r-0">
        <SidebarHeader className="border-b border-gray-200/50 p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center shadow-lg">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-xl">RestaurantPOS</h2>
              <p className="text-xs text-gray-500 font-medium">Business Management</p>
            </div>
          </div>
        </SidebarHeader>
        
        <SidebarContent className="p-4">
          <SidebarMenu>
            {filteredNavItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  className={`group hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl mb-1 ${
                    location.pathname === item.url 
                      ? 'bg-primary/10 text-primary shadow-sm border border-primary/20' 
                      : 'hover:shadow-sm'
                  }`}
                >
                  <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                    <item.icon className={`w-5 h-5 transition-colors ${
                      location.pathname === item.url ? 'text-primary' : 'text-gray-500 group-hover:text-primary'
                    }`} />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className="border-t border-gray-200/50 p-4">
          {user && (
            <div className="glass-effect rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-sm">
                    {user.full_name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{user.full_name || 'User'}</p>
                  <p className="text-xs text-gray-500 truncate capitalize">
                    {user.role === 'admin' ? 'SuperUser' : user.role}
                  </p>
                </div>
              </div>
              <Button onClick={handleLogout} variant="outline" size="sm" className="w-full justify-center gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          )}
        </SidebarFooter>
      </Sidebar>

      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto bg-background">
          {children}
        </div>
      </main>
    </div>
  );
}