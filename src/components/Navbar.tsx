import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onBookTour: () => void;
}

const NAV_LINKS = [
  { label: 'Villas', href: '#villas' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'EMI Calculator', href: '#emi-calculator' },
  { label: 'VIP Pass', href: '#vip-pass' },
];

export default function Navbar({ isDark, onToggleTheme, onBookTour }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerClasses = scrolled
    ? 'bg-[#FAF9F6]/92 dark:bg-[#0D0E11]/92 backdrop-blur-md border-b border-[#E5E1D8] dark:border-[#24272E] shadow-sm'
    : 'bg-[#FAF9F6]/85 dark:bg-[#0D0E11]/80 backdrop-blur-sm border-b border-[#E5E1D8]/70 dark:border-[#24272E]/60';

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 ${headerClasses}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Valora <span className="text-[#B89B5E] dark:text-[#C8AD72]">Estates</span>
        </a>

        {/* Primary Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4D4942] dark:text-[#BDB9B0]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1A1A] dark:hover:text-[#F5F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] rounded-sm"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-[1px] w-0 bg-[#B89B5E] dark:bg-[#C8AD72] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions: Theme Toggle + CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to obsidian dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-9 w-16 items-center rounded-full border border-[#D8D3C8] dark:border-[#323640] bg-[#F2EFE9] dark:bg-[#191B22] p-1 transition-colors hover:border-[#B89B5E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] cursor-pointer"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF] dark:bg-[#2A2E38] text-[#1A1A1A] dark:text-[#C8AD72] shadow-sm transition-transform duration-200 ${
                isDark ? 'translate-x-7' : 'translate-x-0'
              }`}
            >
              {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
          </button>

          <button
            type="button"
            onClick={onBookTour}
            className="hidden sm:inline-flex items-center justify-center bg-[#B89B5E] hover:bg-[#9E8248] dark:bg-[#C8AD72] dark:hover:bg-[#D5BD86] text-[#FAF9F6] dark:text-[#0D0E11] px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D0E11] cursor-pointer"
          >
            Book Private Tour
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-[#E5E1D8] dark:border-[#2A2D35] text-[#1A1A1A] dark:text-[#F5F3EE] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E1D8] dark:border-[#24272E] bg-[#FAF9F6] dark:bg-[#0D0E11] px-5 py-5 animate-valora-in">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#1A1A1A] dark:text-[#F5F3EE] border-b border-[#EFECE5] dark:border-[#1E2026]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookTour();
              }}
              className="mt-4 w-full bg-[#B89B5E] dark:bg-[#C8AD72] text-[#FAF9F6] dark:text-[#0D0E11] py-3 text-sm font-semibold tracking-wide cursor-pointer"
            >
              Book Private Tour
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
