export type ActivityType = 'quiz' | 'training' | 'conference' | 'teambuilding';

export type RewardStatus = 'pending' | 'awarded';

export interface StoredFile {
  id: string;
  name: string;
  type: string;
  size: number;
  dataUrl: string;
}

export interface RewardActivity {
  id: string;
  type: ActivityType;
  points: number;
  note?: string;
  completedAt: string;
  status: RewardStatus;
  attachments?: StoredFile[];
}

export interface RewardState {
  totalPoints: number;
  activities: RewardActivity[];
  completions: Record<ActivityType, boolean>;
}

export interface CompleteActivityArgs {
  type: ActivityType;
  points: number;
  note?: string;
  attachments?: StoredFile[];
}

export interface CompleteActivityResult {
  success: boolean;
  message?: string;
}

