"use client";

import { useState, useEffect, useCallback, memo } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";

// Memoized nav link to prevent re-renders
const NavLink = memo(function NavLink({
  item,
  isActive,
  onClick,
}: {
  item: { name: string; href: string };
  isActive: boolean;
  onClick: (href: string) => void;
}) {
  return (
    <a
      href={item.href}
      onClick={(e) => {
        e.preventDefault();
        onClick(item.href);
      }}
      className={cn(
        "relative px-4 py-2 text-sm font-medium transition-colors",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {item.name}
      {isActive && (
        <div className="absolute inset-x-2 -bottom-px h-0.5 bg-primary transition-all" />
      )}
    </a>
  );
});

// Memoized mobile nav link
const MobileNavLink = memo(function MobileNavLink({
  item,
  isActive,
  onClick,
  index,
}: {
  item: { name: string; href: string };
  isActive: boolean;
  onClick: (href: string) => void;
  index: number;
}) {
  return (
    <li
      className="opacity-0 animate-[fadeInLeft_0.3s_ease-out_forwards]"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <a
        href={item.href}
        onClick={(e) => {
          e.preventDefault();
          onClick(item.href);
        }}
        className={cn(
          "block rounded-lg px-4 py-3 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        {item.name}
      </a>
    </li>
  );
});

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Use passive listener for scroll
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stable callback with useCallback
  const handleNavClick = useCallback((href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300 animate-[slideDown_0.5s_ease-out_forwards]",
          isScrolled ? "glass border-b border-border py-3" : "py-5"
        )}
      >
        <nav className="container-custom flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="text-xl font-bold tracking-tight transition-transform hover:scale-105 active:scale-95"
          >
            <span className="text-gradient">JE</span>
            <span className="text-foreground">.</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  item={item}
                  isActive={activeSection === item.href.replace("#", "")}
                  onClick={handleNavClick}
                />
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="p-2 md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="glass border-b border-border md:hidden animate-[slideDown_0.3s_ease-out_forwards]">
            <ul className="container-custom flex flex-col gap-2 py-4">
              {navItems.map((item, index) => (
                <MobileNavLink
                  key={item.name}
                  item={item}
                  isActive={activeSection === item.href.replace("#", "")}
                  onClick={handleNavClick}
                  index={index}
                />
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
