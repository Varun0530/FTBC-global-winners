import type { ActivityType, RewardActivity } from '../types';

const TOTAL_POINTS_MAP: Record<ActivityType, number> = {
  quiz: 60,
  training: 30,
  conference: 120,
  teambuilding: 250,
};

export const TOTAL_AVAILABLE_POINTS = 1000;

export function calculateTotalPoints(activities: RewardActivity[]): number {
  return activities.reduce((sum, activity) => sum + activity.points, 0);
}

export function calculateBreakdown(activities: RewardActivity[]): Record<ActivityType, number> {
  return activities.reduce(
    (acc, activity) => {
      acc[activity.type] += activity.points;
      return acc;
    },
    { quiz: 0, training: 0, conference: 0, teambuilding: 0 },
  );
}

const LABELS: Record<ActivityType, string> = {
  quiz: 'Quiz Completion',
  training: 'Training Session',
  conference: 'Conference Attendance',
  teambuilding: 'Team Building Experience',
};

export function formatActivityLabel(type: ActivityType) {
  return LABELS[type] ?? type;
}

export function getActivityMaxPoints(type: ActivityType) {
  return TOTAL_POINTS_MAP[type];
}

