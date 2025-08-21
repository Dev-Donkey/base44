import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/entities/User";
import { 
  LayoutDashboard, Receipt, Package, Users, MoreHorizontal, Settings, BarChart3, LogOut, User as UserIcon
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

const mainNavItems = [
  { title: "Dashboard", url: createPageUrl("Dashboard"), icon: LayoutDashboard, roles: ["admin", "user"] },
  { title: "Orders", url: createPageUrl("Invoices"), icon: Receipt, roles: ["admin", "user"] },
  { title: "Products", url: createPageUrl("Products"), icon: Package, roles: ["admin", "user"] },
  { title: "Customers", url: createPageUrl("Customers"), icon: Users, roles: ["admin", "user"] },
];

const moreNavItems = [
  { title: "Reports", url: createPageUrl("Reports"), icon: BarChart3, roles: ["admin", "user"] },
  { title: "Settings", url: createPageUrl("Settings"), icon: Settings, roles: ["admin"] },
  { title: "Users", url: createPageUrl("UserManagement"), icon: UserIcon, roles: ["admin"] }
];

export default function MobileLayout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    User.me().then(setUser).catch(() => setUser(null));
  }, []);
  
  const handleLogout = async () => {
    await User.logout();
    window.location.reload();
  };

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.url;
    return (
      <Link
        to={item.url}
        className={`flex flex-col items-center justify-center gap-1 flex-1 transition-colors duration-200 ${
          isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'
        }`}
      >
        <item.icon className="w-6 h-6" />
        <span className="text-xs font-medium">{item.title}</span>
      </Link>
    );
  };
  
  const filteredMainNav = mainNavItems.filter(item => !user || item.roles.includes(user.role));
  const filteredMoreNav = moreNavItems.filter(item => !user || item.roles.includes(user.role));

  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground">
      <header className="p-4 border-b glass-effect sticky top-0 z-10">
        <h1 className="text-lg font-bold text-center">RestaurantPOS</h1>
      </header>

      <main className="flex-1 overflow-auto pb-24">
        {children}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 h-20 glass-effect border-t z-10">
        <nav className="flex items-center justify-around h-full px-2">
          {filteredMainNav.map(item => <NavItem key={item.title} item={item} />)}
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex flex-col items-center justify-center gap-1 flex-1 text-gray-500 hover:text-primary">
                <MoreHorizontal className="w-6 h-6" />
                <span className="text-xs font-medium">More</span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-56 mb-2" side="top" align="end">
              <div className="space-y-1">
                {filteredMoreNav.map(item => (
                  <Link key={item.title} to={item.url} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <item.icon className="w-4 h-4 text-gray-500" />
                    <span>{item.title}</span>
                  </Link>
                ))}
                <div className="border-t my-1"></div>
                <Button onClick={handleLogout} variant="ghost" size="sm" className="w-full justify-start gap-3 text-red-500 hover:text-red-600">
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </nav>
      </footer>
    </div>
  );
}