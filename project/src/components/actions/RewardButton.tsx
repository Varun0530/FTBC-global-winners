import {
  forwardRef,
  MouseEvent,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { useCoins } from '@/features/coins/hooks/use-coins';

export interface RewardButtonProps extends ButtonProps {
  coinReward: number;
  coinCount?: number;
}

export const RewardButton = forwardRef<HTMLButtonElement, RewardButtonProps>(
  ({ coinReward, coinCount = 4, onClick, ...props }, ref) => {
    const localRef = useRef<HTMLButtonElement | null>(null);
    const { triggerFlight } = useCoins();

    useImperativeHandle(ref, () => localRef.current as HTMLButtonElement);

    const setRef = useCallback((node: HTMLButtonElement | null) => {
      localRef.current = node;
    }, []);

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (localRef.current && coinReward > 0) {
        const rect = localRef.current.getBoundingClientRect();
        triggerFlight({
          from: {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          },
          amount: coinReward,
          coinCount,
        });
      }
      onClick?.(event);
    };

    return <Button ref={setRef} onClick={handleClick} {...props} />;
  },
);

RewardButton.displayName = 'RewardButton';

