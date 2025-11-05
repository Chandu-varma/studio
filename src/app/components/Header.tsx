"use client";

import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Developer', href: '#developer' },
  { name: 'Farming', href: '#farming' },
  { name: 'Mechanical', href: '#mechanical' },
  { name: 'Electrical', href: '#electrical' },
  { name: 'Woodcraft', href: '#woodcraft' },
  { name: 'Plumbing', href: '#plumbing' },
  { name: 'Integration', href: '#integration' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn("flex items-center gap-6", className)}>
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="text-sm font-medium text-text-secondary transition-all duration-300 hover:text-primary-neon hover:drop-shadow-glow"
        >
          {item.name}
        </a>
      ))}
    </nav>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-primary-neon/20" : "bg-transparent"
      )}
    >
      <div className="container max-w-6xl mx-auto h-16 flex items-center justify-between px-4">
        <a href="#" className="font-headline font-bold text-lg text-gradient">
          Swamy C. Atti
        </a>
        <div className="hidden md:flex items-center gap-4">
          <NavLinks />
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="text-text-primary"/>
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-primary-neon/20">
              <div className="flex flex-col p-6 pt-12">
                 <a href="#" className="font-headline font-bold text-lg mb-8 text-gradient">
                  Swamy Chandu Atti
                </a>
                <nav className="flex flex-col gap-6">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.name}>
                       <a
                          href={item.href}
                          className="text-lg font-medium text-text-secondary transition-colors hover:text-primary-neon"
                        >
                          {item.name}
                        </a>
                    </SheetClose>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
