import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LeaveRequestCard } from '@/components/dashboard/LeaveRequestCard';
import { mockLeaveRequests } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function LeaveRequests() {
  const { toast } = useToast();
  const [requests, setRequests] = useState(mockLeaveRequests);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredRequests = requests.filter((request) => {
    return statusFilter === 'all' || request.status === statusFilter;
  });

  const handleApprove = (id: string) => {
    setRequests(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, status: 'approved' as const, managerComment: 'Approved by manager' }
          : r
      )
    );
    toast({
      title: 'Leave Approved',
      description: 'The leave request has been approved.',
    });
  };

  const handleReject = (id: string) => {
    setRequests(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, status: 'rejected' as const, managerComment: 'Request denied by manager' }
          : r
      )
    );
    toast({
      title: 'Leave Rejected',
      description: 'The leave request has been rejected.',
      variant: 'destructive',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Leave Requests</h1>
          <p className="text-muted-foreground mt-1">
            Review and manage all leave requests from your team
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Requests List */}
        {filteredRequests.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredRequests.map((request, index) => (
              <LeaveRequestCard
                key={request.id}
                request={request}
                showActions={request.status === 'pending'}
                onApprove={handleApprove}
                onReject={handleReject}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl p-12 text-center shadow-card">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No requests found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
