import { memo, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import WorldMap from "@/components/ui/world-map";
import { motion } from "motion/react";
import NavbarDemo from "./navbar-demo";
import { LoginModal } from './login-modal';
import { useAuth } from '@/contexts/auth-context';

function WorldMapDemo() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  // Memoize the text characters to prevent re-splitting on every render
  const titleChars = useMemo(() => "TetraPak Champions".split(""), []);

  const requireAuth = (path: string) => {
    if (!isAuthenticated) {
      setPendingNavigation(path);
      setIsLoginModalOpen(true);
      return false;
    }
    return true;
  };

  const handleNavigation = (path: string) => {
    if (requireAuth(path)) {
      navigate(path);
    }
  };

  const handleLoginSuccess = (email: string) => {
    login(email);
    setIsLoginModalOpen(false);
    if (pendingNavigation) {
      navigate(pendingNavigation);
      setPendingNavigation(null);
    }
  };

  const handleCloseModal = () => {
    setIsLoginModalOpen(false);
    setPendingNavigation(null);
  };

  return (
    <div className="w-full" style={{ backgroundColor: '#FFFFFF' }}>
      <NavbarDemo showAuthButtons={true} />
      <div className="max-w-7xl mx-auto text-center pt-20 pb-12">
        <p className="font-bold text-3xl md:text-6xl lg:text-7xl" style={{ color: '#2056AE' }}>
          {titleChars.map((char, idx) => (
            <motion.span
              key={idx}
              className={char === " " ? "inline-block w-3" : "inline-block"}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.02, ease: "easeOut" }}
              style={{ willChange: 'transform, opacity' }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </p>
        <p className="text-lg md:text-2xl lg:text-3xl font-bold max-w-3xl mx-auto pt-6 pb-4" style={{ color: '#D35B36' }}>
          connecting change across the globe
        </p>
      </div>
      <div className="max-w-7xl mx-auto pb-20 -mt-8">
        <WorldMap
        onDotClick={(dotData) => {
          // Check which region the dot belongs to
          const lat = dotData?.lat;
          const lng = dotData?.lng;

          const isAmerica =
            lat !== undefined &&
            lng !== undefined &&
            (
              // Los Angeles
              (Math.abs(lat - 34.0522) < 1 && Math.abs(lng - -118.2437) < 1) ||
              // Brasília
              (Math.abs(lat - -15.7942) < 1 && Math.abs(lng - -47.8822) < 1) ||
              // Anchorage
              (Math.abs(lat - 61.2181) < 1 && Math.abs(lng - -149.9003) < 1)
            );

          const isEMEA =
            lat !== undefined &&
            lng !== undefined &&
            ((Math.abs(lat - -1.2921) < 1 && Math.abs(lng - 36.8219) < 1) ||
              (Math.abs(lat - 51.1657) < 2 && Math.abs(lng - 10.4515) < 2));

          const isGreaterChina =
            lat !== undefined &&
            lng !== undefined &&
            Math.abs(lat - 43.1332) < 1 &&
            Math.abs(lng - 131.9113) < 1;

          if (isAmerica) {
            handleNavigation('/america-leaderboard');
          } else if (isEMEA) {
            handleNavigation('/emea-leaderboard');
          } else if (isGreaterChina) {
            handleNavigation('/greater-china-leaderboard');
          } else {
            handleNavigation('/leaderboard');
          }
        }}
        dots={[
          {
            start: {
              lat: 61.2181,
              lng: -149.9003,
              label: "Anchorage, Alaska",
              url: "#",
              clickable: true,
            },
            end: {
              lat: 34.0522,
              lng: -118.2437,
              label: "Los Angeles, California",
              url: "#",
              clickable: true,
            },
          },
          {
            start: { lat: 61.2181, lng: -149.9003, label: "Anchorage, Alaska", url: "#", clickable: true },
            end: { lat: -15.7942, lng: -47.8822, label: "Brasília, Brazil", url: "#", clickable: true },
          },
          {
            start: { lat: -15.7942, lng: -47.8822, label: "Brasília, Brazil", url: "#", clickable: true },
            end: { lat: 38.7223, lng: -9.1393, label: "Lisbon, Portugal", url: "#", clickable: false },
          },
          {
            start: { lat: 51.1657, lng: 10.4515, label: "Central Europe", url: "#", clickable: true },
            end: { lat: 28.6139, lng: 77.2090, label: "New Delhi, India", url: "#", clickable: true },
          },
          {
            start: { lat: 28.6139, lng: 77.2090, label: "New Delhi, India", url: "#", clickable: true },
            end: { lat: 43.1332, lng: 131.9113, label: "Vladivostok, Russia", url: "#", clickable: true },
          },
          {
            start: { lat: 28.6139, lng: 77.2090, label: "New Delhi, India", url: "#", clickable: true },
            end: { lat: -1.2921, lng: 36.8219, label: "Nairobi, Kenya", url: "#", clickable: true },
          },
        ]}
        />
      </div>
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={handleCloseModal}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default memo(WorldMapDemo);
