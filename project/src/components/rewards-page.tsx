import { useMemo, useState } from 'react';
import { ClipboardList, GraduationCap, Users, Briefcase } from 'lucide-react';
import NavbarDemo from './navbar-demo';
import { useRewards } from '@/features/rewards/hooks/use-rewards';
import { useCoins } from '@/features/coins/hooks/use-coins';
import { RewardsDashboard } from '@/features/rewards/components/RewardsDashboard';
import { ActivityCard } from '@/features/rewards/components/ActivityCard';
import { ActivityHistory } from '@/features/rewards/components/ActivityHistory';
import { FileUploadField } from '@/features/rewards/components/FileUploadField';
import { calculateBreakdown } from '@/features/rewards/utils/rewardsCalculator';
import { validatePdf, validateImages } from '@/features/rewards/utils/fileValidator';
import { fileToStoredFile, filesToStoredFiles } from '@/features/rewards/utils/fileHelpers';
import type { ActivityType, StoredFile } from '@/features/rewards/types';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const coinRewards = {
  quiz: 60,
  training: 50,
  conference: 120,
  teambuilding: 200,
};

const activityCopy: Record<ActivityType, { title: string; description: string; points: number }> = {
  quiz: {
    title: 'Quiz Completion',
    description: 'Test your skills what you learned in trainings',
    points: 60,
  },
  training: {
    title: 'Training Completion',
    description: 'Complete the latest change leadership module.',
    points: 50,
  },
  conference: {
    title: 'Employee Feedback',
    description: 'Upload your PDF proof of conference participation.',
    points: 120,
  },
  teambuilding: {
    title: 'Weekly support session',
    description: 'Share 3-10 photos from your team experience.',
    points: 200,
  },
};

export default function RewardsPage() {
  const { state, completeActivity, resetActivity, resetRewards } = useRewards();
  const { triggerFlight } = useCoins();
  const [loading, setLoading] = useState<Partial<Record<ActivityType, boolean>>>({});
  const [conferenceFiles, setConferenceFiles] = useState<StoredFile[]>([]);
  const [conferenceError, setConferenceError] = useState<string | null>(null);
  const [teamFiles, setTeamFiles] = useState<StoredFile[]>([]);
  const [teamError, setTeamError] = useState<string | null>(null);

  const breakdown = useMemo(() => calculateBreakdown(state.activities), [state.activities]);

  const triggerCoinsFromButton = (buttonId: string, amount: number) => {
    const button = document.getElementById(buttonId);
    if (!button) return;
    const rect = button.getBoundingClientRect();
    triggerFlight({
      from: {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      },
      amount,
      coinCount: 4,
    });
  };

  const setActivityLoading = (type: ActivityType, value: boolean) => {
    setLoading((prev) => ({ ...prev, [type]: value }));
  };

  const handleSimpleCompletion = async (
    type: Extract<ActivityType, 'quiz' | 'training'>,
    note: string,
  ) => {
    if (state.completions[type]) {
      toast.error('Already completed this activity.');
      return;
    }

    setActivityLoading(type, true);
    await wait(600);
    const result = completeActivity({
      type,
      points: activityCopy[type].points,
      note,
    });
    setActivityLoading(type, false);

    if (result.success) {
      toast.success(`${activityCopy[type].title} completed!`);
    } else {
      toast.error(result.message ?? 'Something went wrong.');
    }
  };

  const handleConferenceFiles = async (files: File[]) => {
    if (!files[0]) return;
    const error = validatePdf(files[0]);
    if (error) {
      setConferenceError(error);
      setConferenceFiles([]);
      return;
    }
    setConferenceError(null);
    const stored = await fileToStoredFile(files[0]);
    setConferenceFiles([stored]);
  };

  const submitConference = async () => {
    if (conferenceFiles.length === 0) {
      setConferenceError('Upload your conference proof PDF first.');
      return;
    }

    setActivityLoading('conference', true);
    await wait(800);

    const result = completeActivity({
      type: 'conference',
      points: activityCopy.conference.points,
      note: 'Conference attendance verified',
      attachments: conferenceFiles,
    });

    setActivityLoading('conference', false);

    if (result.success) {
      toast.success('Conference submission approved.');
      triggerCoinsFromButton('conference-action', coinRewards.conference);
    } else {
      toast.error(result.message ?? 'Unable to submit conference proof.');
    }
  };

  const handleTeamFiles = async (files: File[]) => {
    if (!files.length) return;
    const error = validateImages(files);
    if (error) {
      setTeamError(error);
      setTeamFiles([]);
      return;
    }
    setTeamError(null);
    const stored = await filesToStoredFiles(files);
    setTeamFiles(stored);
  };

  const submitTeamBuilding = async () => {
    if (teamFiles.length < 3) {
      setTeamError('Please upload at least 3 images to showcase your activity.');
      return;
    }

    setActivityLoading('teambuilding', true);
    await wait(900);

    const result = completeActivity({
      type: 'teambuilding',
      points: activityCopy.teambuilding.points,
      note: 'Team building memories captured',
      attachments: teamFiles,
    });

    setActivityLoading('teambuilding', false);

    if (result.success) {
      toast.success('Team building experience logged.');
      triggerCoinsFromButton('teambuilding-action', coinRewards.teambuilding);
    } else {
      toast.error(result.message ?? 'Unable to submit team building proof.');
    }
  };

  const handleResetAll = () => {
    resetRewards();
    setConferenceFiles([]);
    setTeamFiles([]);
    toast.success('Rewards reset. Start fresh!');
  };

  const handleResetSingle = (type: ActivityType) => {
    resetActivity(type);
    toast.success(`${activityCopy[type].title} reset. You can complete it again.`);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FF]">
      <NavbarDemo showCoinCounter />
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-12">
        <div className="flex flex-wrap items-center justify-center gap-4 text-center">
          <div className="w-full mt-8">
            <h1 className="text-4xl font-extrabold text-[#1F398F]">
              Champion Rewards Center
            </h1>
            <p className="text-base text-orange-600">
              Complete activities, earn points, and watch coins fly into your wallet.
            </p>
          </div>
        </div>

        <RewardsDashboard totalPoints={state.totalPoints} breakdown={breakdown} />

        <section className="grid gap-6 lg:grid-cols-2">
          <ActivityCard
            title={activityCopy.quiz.title}
            description={activityCopy.quiz.description}
            points={activityCopy.quiz.points}
            icon={<ClipboardList className="h-6 w-6" />}
            actionLabel={state.completions.quiz ? 'Quiz completed' : 'Complete quiz'}
            coinReward={coinRewards.quiz}
            disabled={state.completions.quiz}
            statusMessage={state.completions.quiz ? 'Completed' : 'Available'}
            loading={Boolean(loading.quiz)}
            onAction={() => handleSimpleCompletion('quiz', 'Quiz completion verified')}
          >
            {state.completions.quiz && (
              <Button
                size="sm"
                className="mt-4 rounded-full bg-[#D8E5FF] text-[#1F398F] border-0 hover:bg-[#C4D4FF] shadow-sm"
                onClick={() => handleResetSingle('quiz')}
              >
                Take another quiz
              </Button>
            )}
          </ActivityCard>

          <ActivityCard
            title={activityCopy.training.title}
            description={activityCopy.training.description}
            points={activityCopy.training.points}
            icon={<GraduationCap className="h-6 w-6" />}
            actionLabel={state.completions.training ? 'Training completed' : 'Log training'}
            coinReward={coinRewards.training}
            disabled={state.completions.training}
            statusMessage={state.completions.training ? 'Completed' : 'Available'}
            loading={Boolean(loading.training)}
            onAction={() => handleSimpleCompletion('training', 'Training debrief submitted')}
          >
            {state.completions.training && (
              <Button
                size="sm"
                className="mt-4 rounded-full bg-[#D8E5FF] text-[#1F398F] border-0 hover:bg-[#C4D4FF] shadow-sm"
                onClick={() => handleResetSingle('training')}
              >
                Log another training
              </Button>
            )}
          </ActivityCard>

          <ActivityCard
            title={activityCopy.conference.title}
            description={activityCopy.conference.description}
            points={activityCopy.conference.points}
            icon={<Briefcase className="h-6 w-6" />}
            actionLabel={state.completions.conference ? 'Conference verified' : 'Submit conference proof'}
            disabled={state.completions.conference}
            statusMessage={state.completions.conference ? 'Completed' : 'Awaiting proof'}
            loading={Boolean(loading.conference)}
            enableCoinAnimation={false}
            actionProps={{ id: 'conference-action' }}
            onAction={submitConference}
          >
            {!state.completions.conference && (
              <FileUploadField
                id="conference-upload"
                label="Conference proof"
                description="Upload PDF confirmation"
                accept="application/pdf"
                onFilesSelected={handleConferenceFiles}
                error={conferenceError}
                files={conferenceFiles}
              />
            )}
            {state.completions.conference && (
              <Button
                size="sm"
                className="mt-4 rounded-full bg-[#D8E5FF] text-[#1F398F] border-0 hover:bg-[#C4D4FF] shadow-sm"
                onClick={() => handleResetSingle('conference')}
              >
                Submit another conference
              </Button>
            )}
          </ActivityCard>

          <ActivityCard
            title={activityCopy.teambuilding.title}
            description={activityCopy.teambuilding.description}
            points={activityCopy.teambuilding.points}
            icon={<Users className="h-6 w-6" />}
            actionLabel={state.completions.teambuilding ? 'Memories submitted' : 'Upload team proof'}
            disabled={state.completions.teambuilding}
            statusMessage={state.completions.teambuilding ? 'Completed' : 'Awaiting proof'}
            loading={Boolean(loading.teambuilding)}
            enableCoinAnimation={false}
            actionProps={{ id: 'teambuilding-action' }}
            onAction={submitTeamBuilding}
          >
            {!state.completions.teambuilding && (
              <FileUploadField
                id="teambuilding-upload"
                label="Team building photos"
                description="Upload 3-10 JPG/PNG images"
                accept="image/png,image/jpeg,image/jpg"
                multiple
                onFilesSelected={handleTeamFiles}
                error={teamError}
                files={teamFiles}
              />
            )}
            {state.completions.teambuilding && (
              <Button
                size="sm"
                className="mt-4 rounded-full bg-[#D8E5FF] text-[#1F398F] border-0 hover:bg-[#C4D4FF] shadow-sm"
                onClick={() => handleResetSingle('teambuilding')}
              >
                Share another event
              </Button>
            )}
          </ActivityCard>
        </section>

        <ActivityHistory activities={state.activities} />
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="rounded-full border-[#D8E5FF] text-[#1F398F]"
            onClick={handleResetAll}
          >
            Reset all
          </Button>
        </div>
      </main>
    </div>
  );
}

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

