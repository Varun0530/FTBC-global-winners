import { TOTAL_AVAILABLE_POINTS } from '../utils/rewardsCalculator';
import type { ActivityType } from '../types';

interface RewardsDashboardProps {
  totalPoints: number;
  breakdown: Record<ActivityType, number>;
}

const activityOrder: ActivityType[] = ['quiz', 'training', 'conference', 'teambuilding'];

const labels: Record<ActivityType, string> = {
  quiz: 'Quiz',
  training: 'Training',
  conference: 'Conference',
  teambuilding: 'Team Building',
};

export function RewardsDashboard({ totalPoints, breakdown }: RewardsDashboardProps) {
  const progress = Math.min((totalPoints / TOTAL_AVAILABLE_POINTS) * 100, 100);

  return (
    <section className="rounded-3xl border border-[#E4ECFF] bg-gradient-to-br from-white to-[#F4F8FF] p-8 shadow-[0_30px_80px_rgba(72,105,170,0.15)]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#60759F]">Total points</p>
          <p className="text-5xl font-extrabold text-[#1F398F]">{totalPoints}</p>
        </div>
        <div className="w-full flex-1 min-w-[240px]">
          <div className="h-4 w-full overflow-hidden rounded-full bg-white shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#69CFF6] to-[#2056AE] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-base text-[#60759F]">Keep going! Each activity unlocks more rewards.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {activityOrder.map((type) => (
          <article
            key={type}
            className="rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-center shadow"
          >
            <p className="text-sm font-semibold text-[#60759F]">{labels[type]}</p>
            <p className="text-2xl font-extrabold text-[#1F398F]">{breakdown[type]} pts</p>
          </article>
        ))}
      </div>
    </section>
  );
}

