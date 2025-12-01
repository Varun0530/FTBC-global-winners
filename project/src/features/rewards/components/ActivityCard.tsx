import { ReactNode } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button, type ButtonProps } from '@/components/ui/button';
import { RewardButton } from '@/components/actions/RewardButton';
import { cn } from '@/lib/utils';

export interface ActivityCardProps {
  title: string;
  description: string;
  points: number;
  icon: ReactNode;
  actionLabel: string;
  coinReward?: number;
  onAction?: () => void;
  disabled?: boolean;
  statusMessage?: string;
  children?: ReactNode;
  variant?: 'default' | 'accent';
  loading?: boolean;
  enableCoinAnimation?: boolean;
  actionProps?: ButtonProps;
}

export function ActivityCard({
  title,
  description,
  points,
  icon,
  actionLabel,
  coinReward = 0,
  onAction,
  disabled = false,
  statusMessage,
  children,
  variant = 'default',
  loading = false,
  enableCoinAnimation = true,
  actionProps,
}: ActivityCardProps) {
  return (
    <Card
      className={cn(
        'h-full border border-[#EFF3FB] bg-white shadow-[0_20px_60px_rgba(17,24,39,0.08)]',
        variant === 'accent' && 'bg-[#F4F8FF] border-[#D8E5FF]',
      )}
    >
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3 text-[#2056AE]">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-inner">
              {icon}
            </div>
            <div>
              <CardTitle className="text-xl text-[#2056AE]">{title}</CardTitle>
              <CardDescription className="text-base text-[#60759F]">{description}</CardDescription>
            </div>
          </div>
          {statusMessage && (
            <span
              className={cn(
                'rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap',
                statusMessage === 'Completed' || statusMessage === 'Awarded'
                  ? 'bg-green-100 text-green-700'
                  : statusMessage === 'Awaiting proof'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-[#E4ECFF] text-[#1F398F]',
              )}
            >
              {statusMessage}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-extrabold text-[#1F398F]">{points} pts</span>
        </div>
      </CardHeader>

      {children && <CardContent className="pt-0">{children}</CardContent>}

      <CardFooter className="flex flex-col gap-3 pt-2">
        {enableCoinAnimation ? (
          <RewardButton
            coinReward={coinReward}
            disabled={disabled || loading}
            onClick={onAction}
            className={cn(
              'w-full rounded-2xl bg-[#2056AE] py-4 text-base font-semibold text-white transition hover:bg-[#163b80]',
              disabled && 'opacity-70 hover:bg-[#2056AE]',
            )}
            {...actionProps}
          >
            {loading ? 'Processing...' : actionLabel}
          </RewardButton>
        ) : (
          <Button
            disabled={disabled || loading}
            onClick={onAction}
            className={cn(
              'w-full rounded-2xl bg-[#2056AE] py-4 text-base font-semibold text-white transition hover:bg-[#163b80]',
              disabled && 'opacity-70 hover:bg-[#2056AE]',
            )}
            {...actionProps}
          >
            {loading ? 'Processing...' : actionLabel}
          </Button>
        )}
        {!enableCoinAnimation && (
          <p className="text-center text-sm text-[#60759F]">
            Coins will be added after your submission is approved.
          </p>
        )}
      </CardFooter>
    </Card>
  );
}

