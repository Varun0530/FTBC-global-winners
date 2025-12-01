import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { CoinFlightOptions, CoinsContextValue } from '../types';

const STORAGE_KEY = 'ftbc_coin_total';
const COIN_ANIMATION_DURATION = 1100;

const CoinsContext = createContext<CoinsContextValue | undefined>(undefined);

function loadTotal() {
  if (typeof window === 'undefined') {
    return 0;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored ? Number(stored) || 0 : 0;
}

export function CoinsProvider({ children }: { children: ReactNode }) {
  const [total, setTotal] = useState(() => loadTotal());
  const targetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(total));
    }
  }, [total]);

  const registerTarget = useCallback((element: HTMLElement | null) => {
    targetRef.current = element;
  }, []);

  const spawnCoin = useCallback((from: { x: number; y: number }, to: { x: number; y: number }, delay: number) => {
    if (typeof document === 'undefined') return;

    const coin = document.createElement('div');
    coin.className = 'ftbc-coin';
    coin.style.left = `${from.x - 10}px`;
    coin.style.top = `${from.y - 10}px`;
    document.body.appendChild(coin);

    const deltaX = to.x - from.x;
    const deltaY = to.y - from.y;
    const controlX = deltaX * 0.2 + (Math.random() * 60 - 30);
    const controlY = -80 - Math.random() * 40;

    const keyframes = [
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
      {
        transform: `translate3d(${controlX}px, ${controlY}px, 0) scale(0.9)`,
        opacity: 0.9,
      },
      {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.3)`,
        opacity: 0,
      },
    ];

    const animation = coin.animate(keyframes, {
      duration: COIN_ANIMATION_DURATION,
      delay,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      fill: 'forwards',
    });

    animation.onfinish = () => {
      coin.remove();
    };
  }, []);

  const triggerFlight = useCallback(
    ({ from, amount, coinCount = 4 }: CoinFlightOptions) => {
      const target = targetRef.current;
      if (!target) {
        setTotal((prev) => prev + amount);
        return;
      }

      const targetRect = target.getBoundingClientRect();
      const to = {
        x: targetRect.left + targetRect.width / 2,
        y: targetRect.top + targetRect.height / 2,
      };

      for (let i = 0; i < coinCount; i += 1) {
        const delay = i * 120;
        spawnCoin(from, to, delay);
      }

      setTimeout(() => {
        setTotal((prev) => prev + amount);
      }, COIN_ANIMATION_DURATION);
    },
    [spawnCoin],
  );

  const value = useMemo(
    () => ({
      total,
      registerTarget,
      triggerFlight,
    }),
    [registerTarget, total, triggerFlight],
  );

  return <CoinsContext.Provider value={value}>{children}</CoinsContext.Provider>;
}

export function useCoins() {
  const context = useContext(CoinsContext);
  if (!context) {
    throw new Error('useCoins must be used within a CoinsProvider');
  }
  return context;
}

