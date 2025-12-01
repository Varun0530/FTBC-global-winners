import { format } from 'date-fns';
import type { RewardActivity } from '../types';
import { formatActivityLabel } from '../utils/rewardsCalculator';

interface ActivityHistoryProps {
  activities: RewardActivity[];
}

export function ActivityHistory({ activities }: ActivityHistoryProps) {
  if (activities.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D8E5FF] bg-white/80 p-8 text-center">
        <p className="text-lg font-semibold text-[#1F398F]">No activities yet</p>
        <p className="text-sm text-[#60759F]">
          Complete your first activity to start building your rewards timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E4ECFF] bg-white shadow-[0_25px_60px_rgba(16,24,40,0.08)]">
      <table className="w-full min-w-[480px] border-collapse text-left">
        <thead className="bg-[#F4F8FF] text-sm uppercase tracking-wide text-[#60759F]">
          <tr>
            <th className="px-6 py-4 font-semibold">Date</th>
            <th className="px-6 py-4 font-semibold">Activity</th>
            <th className="px-6 py-4 font-semibold">Points</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 font-semibold">Note</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id} className="border-t border-[#E4ECFF] text-sm text-[#1F398F]">
              <td className="px-6 py-4">
                {format(new Date(activity.completedAt), 'dd MMM yyyy, HH:mm')}
              </td>
              <td className="px-6 py-4 font-semibold">{formatActivityLabel(activity.type)}</td>
              <td className="px-6 py-4 font-bold text-[#1F398F]">{activity.points}</td>
              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                    activity.status === 'awarded' || activity.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-[#E4ECFF] text-[#1F398F]'
                  }`}
                >
                  {activity.status}
                </span>
              </td>
              <td className="px-6 py-4 text-[#60759F]">{activity.note ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

