import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed w-full top-0 z-50 glass-header border-b border-border">
      <div className="container flex justify-between items-center h-20">
        <a href="#home" className="text-2xl font-extrabold text-primary">
          Snehal<span className="text-foreground">Food's</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-foreground/80 hover:text-primary transition-colors text-[0.95rem]"
            >
              {link.label}
            </a>
          ))}
          <Button variant="hero" size="default">
            Book a Table
          </Button>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-card border-t border-border p-6 flex flex-col gap-4 animate-fade-in-up">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-foreground/80 hover:text-primary transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button variant="hero" size="default" className="mt-2">
            Book a Table
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Header;
