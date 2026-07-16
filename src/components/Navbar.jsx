import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", href: "#hero" },
    { name: "Experience", href: "#experience" },
    { name: "Performance", href: "#performance" },
    { name: "Design", href: "#design" },
    { name: "Engineering", href: "#engineering" },
    { name: "Interior", href: "#interior" },
    { name: "Gallery", href: "#gallery" },
    { name: "Specifications", href: "#specifications" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "glass-navbar py-5 md:py-6"
          : "bg-transparent py-8 md:py-10"
      }`}
    >
      <div className="max-w-[90vw] xl:max-w-[85vw] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Bugatti Logo Emblem */}
        <a href="#hero" className="flex items-center gap-4 group">
          <svg
            className="w-10 h-10 fill-current text-white group-hover:text-bugatti-blue transition-colors duration-300"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Elegant EB Monogram or custom shield path */}
            <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5 Z M42 75 L32 75 L32 25 L48 25 C58 25 63 30 63 36.5 C63 41 60 45 54.5 46.5 C61 48 64.5 53 64.5 59.5 C64.5 68 58 75 46 75 L42 75 Z" />
            <path d="M42 33 L45 33 C50.5 33 53 34.5 53 37.5 C53 40.5 50.5 42 45 42 L42 42 L42 33 Z M42 50 L46 50 C52 50 54.5 51.5 54.5 55.5 C54.5 59.5 52 67 46 67 L42 67 L42 50 Z" />
          </svg>
          <span className="font-display font-bold tracking-[0.25em] text-lg text-white group-hover:tracking-[0.3em] transition-all duration-500">
            BUGATTI
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10 xl:gap-14">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-[11px] md:text-xs tracking-[0.2em] text-white/70 hover:text-white uppercase transition-colors duration-300 py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-bugatti-blue to-bugatti-blue-glow transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden lg:block">
          <a
            href="https://www.instagram.com/abin_46_7"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-btn px-6 py-2 border border-white/20 hover:border-bugatti-blue-glow rounded-full text-xs uppercase tracking-widest text-white font-medium bg-white/5 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          className="lg:hidden text-white hover:text-bugatti-blue-glow transition-colors duration-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-bugatti-dark/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl tracking-[0.2em] text-white/70 hover:text-white uppercase transition-all hover:scale-105"
          >
            {link.name}
          </a>
        ))}
        <a
          href="https://www.instagram.com/abin_46_7"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-4 px-8 py-3 border border-bugatti-blue rounded-full uppercase tracking-widest text-sm text-white hover:bg-bugatti-blue transition-all"
        >
          Contact Us
        </a>
      </div>
    </nav>
  );
}
