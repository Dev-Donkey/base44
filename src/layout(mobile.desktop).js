import React, { useState, useEffect } from 'react';
import DesktopLayout from './components/layout/DesktopLayout';
import MobileLayout from './components/layout/MobileLayout';
import { SidebarProvider } from "@/components/ui/sidebar";

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => {
      setMatches(media.matches);
    };
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};

export default function Layout({ children, currentPageName }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --background: 240 5% 96%;
          --foreground: 240 6% 10%;
          --primary: 142.1 76.2% 36.3%; /* #49A00B */
          --primary-foreground: 355.7 100% 97.3%;
          
          --card: 0 0% 100%;
          --card-foreground: 240 6% 10%;

          --glass-bg: rgba(255, 255, 255, 0.6);
          --glass-border: rgba(200, 200, 200, 0.3);
        }

        .dark {
          --background: 240 4% 12%;
          --foreground: 0 0% 98%;
          --primary: 142.1 70.2% 42.3%;
          --primary-foreground: 355.7 100% 97.3%;

          --card: 240 4% 15%;
          --card-foreground: 0 0% 98%;

          --glass-bg: rgba(20, 20, 20, 0.5);
          --glass-border: rgba(60, 60, 60, 0.3);
        }
        
        .primary-gradient {
          background: linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(142.1 76.2% 26.3%) 100%);
        }
      `}</style>
      
      {isDesktop ? (
        <DesktopLayout currentPageName={currentPageName}>
          {children}
        </DesktopLayout>
      ) : (
        <MobileLayout currentPageName={currentPageName}>
          {children}
        </MobileLayout>
      )}
    </SidebarProvider>
  );
}