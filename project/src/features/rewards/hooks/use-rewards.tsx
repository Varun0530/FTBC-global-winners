import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  type ActivityType,
  type CompleteActivityArgs,
  type CompleteActivityResult,
  type RewardState,
} from '../types';
import { calculateTotalPoints } from '../utils/rewardsCalculator';

const STORAGE_KEY = 'ftbc_rewards_state';

const defaultState: RewardState = {
  totalPoints: 0,
  activities: [],
  completions: {
    quiz: false,
    training: false,
    conference: false,
    teambuilding: false,
  },
};

function loadState(): RewardState {
  if (typeof window === 'undefined') {
    return defaultState;
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return defaultState;
    }
    const parsed = JSON.parse(stored) as RewardState;
    return {
      ...defaultState,
      ...parsed,
      completions: { ...defaultState.completions, ...(parsed.completions ?? {}) },
    };
  } catch (error) {
    console.error('Failed to parse rewards state', error);
    return defaultState;
  }
}

type RewardsContextValue = {
  state: RewardState;
  completeActivity: (args: CompleteActivityArgs) => CompleteActivityResult;
  resetRewards: () => void;
  resetActivity: (type: ActivityType) => void;
};

const RewardsContext = createContext<RewardsContextValue | undefined>(undefined);

export function RewardsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RewardState>(() => loadState());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const completeActivity = useCallback(
    ({ type, points, note, attachments }: CompleteActivityArgs): CompleteActivityResult => {
      if (state.completions[type]) {
        return { success: false, message: 'Activity already completed.' };
      }

      const activity = {
        id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
        type,
        points,
        note,
        completedAt: new Date().toISOString(),
        status: 'awarded' as const,
        attachments,
      };

      const nextState: RewardState = {
        totalPoints: calculateTotalPoints([...state.activities, activity]),
        activities: [activity, ...state.activities],
        completions: { ...state.completions, [type]: true },
      };

      setState(nextState);

      return { success: true };
    },
    [state],
  );

  const resetRewards = useCallback(() => {
    setState(defaultState);
  }, []);

  const resetActivity = useCallback(
    (type: ActivityType) => {
      setState((prev) => ({
        ...prev,
        completions: {
          ...prev.completions,
          [type]: false,
        },
      }));
    },
    [],
  );

  const value = useMemo(
    () => ({
      state,
      completeActivity,
      resetActivity,
      resetRewards,
    }),
    [completeActivity, resetActivity, resetRewards, state],
  );

  return <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>;
}

export function useRewards() {
  const context = useContext(RewardsContext);
  if (!context) {
    throw new Error('useRewards must be used within RewardsProvider');
  }
  return context;
}

