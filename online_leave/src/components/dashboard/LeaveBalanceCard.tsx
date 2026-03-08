import { cn } from '@/lib/utils';

interface LeaveBalanceCardProps {
  type: 'casual' | 'sick' | 'paid';
  balance: number;
  total: number;
  className?: string;
  style?: React.CSSProperties;
}

const typeConfig = {
  casual: {
    label: 'Casual Leave',
    bgClass: 'bg-primary/10',
    textClass: 'text-primary',
    progressClass: 'bg-primary',
  },
  sick: {
    label: 'Sick Leave',
    bgClass: 'bg-warning/10',
    textClass: 'text-warning',
    progressClass: 'bg-warning',
  },
  paid: {
    label: 'Paid Leave',
    bgClass: 'bg-success/10',
    textClass: 'text-success',
    progressClass: 'bg-success',
  },
};

export function LeaveBalanceCard({ type, balance, total, className, style }: LeaveBalanceCardProps) {
  const config = typeConfig[type];
  const percentage = (balance / total) * 100;

  return (
    <div
      className={cn(
        "bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300",
        className
      )}
      style={style}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-3 rounded-xl", config.bgClass)}>
          <span className={cn("font-bold text-2xl", config.textClass)}>{balance}</span>
        </div>
        <span className="text-muted-foreground text-sm">of {total} days</span>
      </div>
      
      <h3 className="font-semibold mb-3">{config.label}</h3>
      
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500", config.progressClass)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
