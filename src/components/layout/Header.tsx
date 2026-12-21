import { useState, useEffect } from 'react';
import { Home, Calendar, Zap, BookOpen, Users, Mail, Lock } from 'lucide-react';
import { Link, useRouterState } from '@tanstack/react-router';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '/', icon: Home },
    { name: 'Eventos', href: '/eventos', icon: Calendar },
    { name: 'Desafios', href: '#', badge: 'Em breve', icon: Zap },
    { name: 'Blog', href: '#', badge: 'Em breve', icon: BookOpen },
    { name: 'Comunidade', href: '/comunidade', icon: Users },
    { name: 'Contato', href: '/contato', icon: Mail },
  ];

  const isActivePath = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath === href || currentPath.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    `relative inline-flex items-center h-9 px-3 rounded-control text-sm font-medium transition-colors ${
      isActivePath(href)
        ? 'text-fg bg-raised'
        : 'text-fg-2 hover:text-fg hover:bg-raised/70'
    }`;

  const mobileItemClass = (active: boolean) =>
    `relative flex flex-auto flex-col items-center gap-1 px-1 py-2 rounded-control transition-colors ${
      active ? 'text-accent-ink bg-raised' : 'text-fg-2 hover:text-fg'
    }`;

  return (
    <>
      {/* Header desktop */}
      <header
        className={`fixed top-0 z-50 w-full border-b transition-[background-color,border-color] duration-200 ${
          isScrolled
            ? 'bg-canvas/85 backdrop-blur-md border-line'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto max-w-site px-4 md:px-8">
          <div className="flex h-16 items-center justify-between gap-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 rounded-control">
              <img src="/logoElemento-64.webp" width={64} height={61} alt="" className="h-8 w-8 object-contain" />
              <span className="text-[17px] font-semibold tracking-[-0.01em] text-fg">
                Café Bugado
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
              {navItems.map(item =>
                item.badge ? (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    aria-disabled="true"
                    className="group relative inline-flex items-center gap-1.5 h-9 px-3 rounded-control text-sm font-medium text-fg-3 cursor-default"
                  >
                    {item.name}
                    <Lock className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-tag border border-line bg-surface px-2 py-1 text-meta text-fg-2 shadow-float opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      {item.badge}
                    </span>
                  </a>
                ) : item.href.includes('#') ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className={linkClass(item.href)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={linkClass(item.href)}
                    aria-current={isActivePath(item.href) ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </nav>

            {/* Right side - Theme toggle */}
            <div className="flex items-center">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md"
        aria-label="Navegação principal"
      >
        <div className="flex items-stretch gap-0.5 rounded-card border border-line bg-surface/95 p-1.5 shadow-float backdrop-blur-md">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = isActivePath(item.href);

            if (item.badge) {
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTooltip(activeTooltip === item.name ? null : item.name);
                    setTimeout(() => setActiveTooltip(null), 2000);
                  }}
                  aria-disabled="true"
                  className="relative flex flex-auto flex-col items-center gap-1 px-1 py-2 rounded-control text-fg-3"
                >
                  <Lock className="absolute top-1 right-1.5 h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
                  {activeTooltip === item.name && (
                    <span
                      role="status"
                      className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-tag border border-line bg-surface px-2 py-1 text-meta text-fg-2 shadow-float animate-rise"
                    >
                      Em breve
                    </span>
                  )}
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  <span className="whitespace-nowrap text-[11px] font-medium leading-none">{item.name}</span>
                </button>
              );
            }

            if (item.href.includes('#')) {
              return (
                <a key={item.name} href={item.href} className={mobileItemClass(false)}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  <span className="whitespace-nowrap text-[11px] font-medium leading-none">{item.name}</span>
                </a>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.href}
                className={mobileItemClass(isActive)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                <span className="whitespace-nowrap text-[11px] font-medium leading-none">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
