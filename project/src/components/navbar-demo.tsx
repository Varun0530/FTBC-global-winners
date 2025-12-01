import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useEffect, useState, useTransition } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LoginModal } from "./login-modal";
import { useAuth } from "@/contexts/auth-context";
import { NavbarCoinCounter } from "./navbar-coin-counter";

interface NavbarDemoProps {
  showAuthButtons?: boolean;
  showCoinCounter?: boolean;
}

export default function NavbarDemo({
  showAuthButtons = false,
  showCoinCounter = false,
}: NavbarDemoProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isRewardsPage = location.pathname.startsWith('/rewards');
  const [, startTransition] = useTransition();
  const { isAuthenticated, login, logout } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (!showCoinCounter || typeof window === 'undefined') {
      return true;
    }
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (!showCoinCounter || typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      setIsDesktop(event.matches);
    };

    setIsDesktop(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }

    mediaQuery.addListener(handleChange);
    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, [showCoinCounter]);

  const smoothNavigate = (path: string) => {
    startTransition(() => {
      navigate(path);
    });
  };

  const handleProtectedNavigation = (path: string, requiresAuth: boolean) => {
    if (!requiresAuth) {
      smoothNavigate(path);
      return;
    }

    if (isAuthenticated) {
      smoothNavigate(path);
      return;
    }

    setPendingNavigation(path);
    setIsLoginModalOpen(true);
  };

  const handleLoginSuccess = (email: string) => {
    login(email);
    setIsLoginModalOpen(false);
    if (pendingNavigation) {
      smoothNavigate(pendingNavigation);
      setPendingNavigation(null);
    }
  };

  const handleCloseModal = () => {
    setIsLoginModalOpen(false);
    setPendingNavigation(null);
  };

  const navItems = [
    {
      name: "Dashboard",
      link: "/dashboard",
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      name: "Rewards",
      link: "/rewards",
      path: "/rewards",
      requiresAuth: true,
    },
    {
      name: "Champions",
      link: "/",
      path: "/",
      requiresAuth: false,
    },
    {
      name: "Resources",
      link: "/resources",
      path: "/resources",
      requiresAuth: true,
    },
  ]
    .filter((item) => !(isRewardsPage && item.path === '/rewards'))
    .map((item) => ({
      ...item,
      isActive: location.pathname === item.path,
    }));

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo onClick={() => smoothNavigate('/')} />
          <NavItems
            items={navItems.map((item) => ({
              ...item,
              onClick: () => handleProtectedNavigation(item.path, item.requiresAuth),
            }))}
          />
          <div className="flex items-center gap-4">
            {isDesktop && showCoinCounter && <NavbarCoinCounter />}
            {showAuthButtons && (
              <>
                {isAuthenticated ? (
                  <NavbarButton
                    variant="secondary"
                    style={{ color: '#2056AE' }}
                    onClick={() => {
                      logout();
                      smoothNavigate('/');
                    }}
                  >
                    Logout
                  </NavbarButton>
                ) : (
                  <NavbarButton
                    variant="secondary"
                    style={{ color: '#2056AE' }}
                    onClick={() => setIsLoginModalOpen(true)}
                  >
                    Login
                  </NavbarButton>
                )}
                <NavbarButton variant="primary" onClick={() => smoothNavigate('/get-started')}>
                  Get Started
                </NavbarButton>
              </>
            )}
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo onClick={() => smoothNavigate('/')} />
            <div className="flex items-center gap-3">
              {!isDesktop && showCoinCounter && <NavbarCoinCounter className="scale-90" />}
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </div>
          </MobileNavHeader>
          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  handleProtectedNavigation(item.path, item.requiresAuth);
                }}
                className="relative text-neutral-600 dark:text-neutral-300 text-base md:text-lg"
                style={{ color: item.isActive ? '#2056AE' : '#2056AE', fontWeight: item.isActive ? 700 : 500 }}
                aria-current={item.isActive ? "page" : undefined}
              >
                <span className="block">{item.name}</span>
                {item.isActive && (
                  <span
                    className="absolute left-0 -bottom-1 h-0.5 w-10 rounded-full"
                    style={{ backgroundColor: '#2056AE' }}
                  />
                )}
              </a>
            ))}
            {showAuthButtons && (
              <div className="flex w-full flex-col gap-4">
                {isAuthenticated ? (
                  <NavbarButton
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      logout();
                      smoothNavigate('/');
                    }}
                    variant="secondary"
                    className="w-full"
                    style={{ color: '#2056AE' }}
                  >
                    Logout
                  </NavbarButton>
                ) : (
                  <NavbarButton
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsLoginModalOpen(true);
                    }}
                    variant="secondary"
                    className="w-full"
                    style={{ color: '#2056AE' }}
                  >
                    Login
                  </NavbarButton>
                )}
                <NavbarButton
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('/get-started');
                  }}
                  variant="primary"
                  className="w-full"
                >
                  Get Started
                </NavbarButton>
              </div>
            )}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={handleCloseModal}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}



