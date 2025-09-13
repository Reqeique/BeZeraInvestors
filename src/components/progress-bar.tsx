import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  goal: number;
}

export function ProgressBar({ current, goal }: ProgressBarProps) {
  const percentage = goal > 0 ? (current / goal) * 100 : 0;
  const formattedCurrent = current.toLocaleString('en-US');
  const formattedGoal = goal.toLocaleString('en-US');

  return (
    <div>
      <Progress value={percentage} className="h-2" />
      <div className="mt-2 flex justify-between items-center text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">
          {formattedCurrent} ETB
        </span>
        <span>Goal: {formattedGoal} ETB</span>
      </div>
    </div>
  );
}
