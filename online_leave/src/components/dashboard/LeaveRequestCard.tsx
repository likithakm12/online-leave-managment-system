import { LeaveRequest } from '@/lib/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User, MessageSquare, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeaveRequestCardProps {
  request: LeaveRequest;
  showActions?: boolean;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

const statusConfig = {
  pending: { variant: 'pending' as const, label: 'Pending' },
  approved: { variant: 'success' as const, label: 'Approved' },
  rejected: { variant: 'destructive' as const, label: 'Rejected' },
};

const leaveTypeConfig = {
  casual: { variant: 'casual' as const, label: 'Casual' },
  sick: { variant: 'sick' as const, label: 'Sick' },
  paid: { variant: 'paid' as const, label: 'Paid' },
};

export function LeaveRequestCard({
  request,
  showActions = false,
  onApprove,
  onReject,
  className,
  style,
}: LeaveRequestCardProps) {
  const statusInfo = statusConfig[request.status];
  const leaveTypeInfo = leaveTypeConfig[request.leaveType];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDuration = () => {
    const start = new Date(request.startDate);
    const end = new Date(request.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return `${days} day${days > 1 ? 's' : ''}`;
  };

  return (
    <div
      className={cn(
        "bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50",
        className
      )}
      style={style}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{request.employeeName}</h3>
            <p className="text-sm text-muted-foreground">{request.department}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant={leaveTypeInfo.variant}>{leaveTypeInfo.label}</Badge>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>
            {formatDate(request.startDate)} - {formatDate(request.endDate)}
          </span>
          <span className="text-muted-foreground">({getDuration()})</span>
        </div>

        <div className="flex items-start gap-2 text-sm">
          <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
          <p className="text-muted-foreground">{request.reason}</p>
        </div>

        {request.managerComment && (
          <div className="bg-muted/50 rounded-lg p-3 text-sm">
            <p className="font-medium mb-1">Manager's Comment:</p>
            <p className="text-muted-foreground">{request.managerComment}</p>
          </div>
        )}
      </div>

      {showActions && request.status === 'pending' && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-border">
          <Button
            variant="success"
            size="sm"
            className="flex-1"
            onClick={() => onApprove?.(request.id)}
          >
            <Check className="h-4 w-4 mr-1" />
            Approve
          </Button>
          <Button
            variant="destructive"
            size="sm"
            className="flex-1"
            onClick={() => onReject?.(request.id)}
          >
            <X className="h-4 w-4 mr-1" />
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}
