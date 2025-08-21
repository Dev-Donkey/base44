import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, 
  Receipt, 
  Package, 
  Users, 
  Building, 
  BarChart3, 
  Settings,
  LogOut,
  Menu,
  X,
  User as UserIcon
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { User } from "@/entities/User";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
    roles: ["admin", "user"]
  },
  {
    title: "Orders & Invoices",
    url: createPageUrl("Invoices"),
    icon: Receipt,
    roles: ["admin", "user"]
  },
  {
    title: "Products",
    url: createPageUrl("Products"),
    icon: Package,
    roles: ["admin", "user"]
  },
  {
    title: "Customers",
    url: createPageUrl("Customers"),
    icon: Users,
    roles: ["admin", "user"]
  },
  {
    title: "Branches",
    url: createPageUrl("Branches"),
    icon: Building,
    roles: ["admin"]
  },
  {
    title: "Reports",
    url: createPageUrl("Reports"),
    icon: BarChart3,
    roles: ["admin", "user"]
  },
  {
    title: "User Management",
    url: createPageUrl("UserManagement"),
    icon: UserIcon,
    roles: ["admin"]
  },
  {
    title: "Settings",
    url: createPageUrl("Settings"),
    icon: Settings,
    roles: ["admin"]
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const currentUser = await User.me();
        setUser(currentUser);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    getCurrentUser();
  }, []);

  const handleLogout = async () => {
    await User.logout();
  };

  const filteredNavItems = navigationItems.filter(item => 
    !user || item.roles.includes(user.role)
  );

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-gray-50 to-gray-100">
        <style>{`
          :root {
            --primary: #49A00B;
            --primary-light: #E8F5E8;
            --primary-dark: #2D5016;
            --glass-bg: rgba(255, 255, 255, 0.95);
            --glass-border: rgba(255, 255, 255, 0.3);
          }
          
          .glass-effect {
            background: var(--glass-bg);
            backdrop-filter: blur(10px);
            border: 1px solid var(--glass-border);
          }
          
          .primary-gradient {
            background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          }
        `}</style>

        <Sidebar className="glass-effect border-r-0">
          <SidebarHeader className="border-b border-gray-200/50 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center shadow-lg">
                <Receipt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-xl text-gray-900">RestaurantPOS</h2>
                <p className="text-xs text-gray-500 font-medium">Business Management</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {filteredNavItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`group hover:bg-green-50 hover:text-green-700 transition-all duration-300 rounded-xl mb-1 ${
                          location.pathname === item.url 
                            ? 'bg-green-50 text-green-700 shadow-sm border border-green-200' 
                            : 'hover:shadow-sm'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className={`w-5 h-5 transition-colors ${
                            location.pathname === item.url ? 'text-green-600' : 'text-gray-500 group-hover:text-green-600'
                          }`} />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-200/50 p-4">
            {user && (
              <div className="glass-effect rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-gray-700 font-semibold text-sm">
                      {user.full_name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">
                      {user.full_name || 'User'}
                    </p>
                    <p className="text-xs text-gray-500 truncate capitalize">
                      {user.role === 'admin' ? 'SuperUser' : user.role}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="w-full justify-center gap-2 text-gray-600 hover:text-red-600 hover:border-red-200"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="glass-effect border-b border-gray-200/50 px-6 py-4 lg:hidden">
            <div className="flex items-center justify-between">
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
              <h1 className="text-lg font-bold text-gray-900">RestaurantPOS</h1>
              <div className="w-8" />
            </div>
          </header>

          <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}