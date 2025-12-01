import { useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { Coins } from 'lucide-react';
import { useCoins } from '@/features/coins/hooks/use-coins';
import { cn } from '@/lib/utils';

interface NavbarCoinCounterProps {
  className?: string;
}

export function NavbarCoinCounter({ className }: NavbarCoinCounterProps) {
  const { total, registerTarget } = useCoins();
  const ref = useRef<HTMLDivElement | null>(null);
  const spring = useSpring(total, { stiffness: 120, damping: 20 });
  const displayValue = useTransform(spring, (value) => Math.round(value).toString());

  useEffect(() => {
    spring.set(total);
  }, [spring, total]);

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return;

    const updateTarget = () => {
      if (!ref.current) return;
      const isVisible = !!ref.current.offsetParent;
      if (isVisible) {
        registerTarget(ref.current);
      }
    };

    updateTarget();
    window.addEventListener('resize', updateTarget);
    window.addEventListener('scroll', updateTarget, true);

    return () => {
      registerTarget(null);
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('scroll', updateTarget, true);
    };
  }, [registerTarget]);

  return (
    <motion.div
      ref={ref}
      className={cn(
        'flex items-center gap-2 rounded-full border border-[#E4ECFF] bg-white/90 px-4 py-2 shadow',
        className,
      )}
      whileHover={{ scale: 1.02 }}
    >
      <Coins className="h-4 w-4 text-[#D8891E]" aria-hidden="true" />
      <motion.span className="text-sm font-semibold text-[#1F398F]">
        {displayValue}
      </motion.span>
    </motion.div>
  );
}

