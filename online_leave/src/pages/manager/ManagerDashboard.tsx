import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { LeaveRequestCard } from '@/components/dashboard/LeaveRequestCard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockLeaveRequests, mockUsers } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { Users, Clock, CheckCircle, XCircle, Calendar } from 'lucide-react';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [requests, setRequests] = useState(mockLeaveRequests);

  const teamMembers = mockUsers.filter(u => u.department === user?.department && u.role === 'employee');
  const pendingRequests = requests.filter(r => r.status === 'pending');
  const approvedCount = requests.filter(r => r.status === 'approved').length;
  const rejectedCount = requests.filter(r => r.status === 'rejected').length;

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
          <h1 className="text-2xl lg:text-3xl font-bold">
            Manager Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Review and manage your team's leave requests
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Team Members"
            value={teamMembers.length}
            subtitle={user?.department}
            icon={Users}
            className="animate-slide-up"
          />
          <StatsCard
            title="Pending Requests"
            value={pendingRequests.length}
            subtitle="Awaiting review"
            icon={Clock}
            className="animate-slide-up"
          />
          <StatsCard
            title="Approved"
            value={approvedCount}
            subtitle="This month"
            icon={CheckCircle}
            className="animate-slide-up"
          />
          <StatsCard
            title="Rejected"
            value={rejectedCount}
            subtitle="This month"
            icon={XCircle}
            className="animate-slide-up"
          />
        </div>

        {/* Pending Requests */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Pending Requests</h2>
            <Link to="/manager/requests">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>

          {pendingRequests.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingRequests.slice(0, 4).map((request, index) => (
                <LeaveRequestCard
                  key={request.id}
                  request={request}
                  showActions
                  onApprove={handleApprove}
                  onReject={handleReject}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
                />
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-xl p-8 text-center shadow-card">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No pending requests</h3>
              <p className="text-muted-foreground">
                All leave requests have been reviewed
              </p>
            </div>
          )}
        </section>

        {/* Team Overview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Team Members</h2>
            <Link to="/manager/team">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>

          <div className="bg-card rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold">Name</th>
                    <th className="text-left p-4 font-semibold hidden sm:table-cell">Email</th>
                    <th className="text-center p-4 font-semibold">Casual</th>
                    <th className="text-center p-4 font-semibold">Sick</th>
                    <th className="text-center p-4 font-semibold">Paid</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map((member) => (
                    <tr key={member.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold text-sm">
                              {member.name.charAt(0)}
                            </span>
                          </div>
                          <span className="font-medium">{member.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground hidden sm:table-cell">{member.email}</td>
                      <td className="p-4 text-center">{member.leaveBalance.casual}</td>
                      <td className="p-4 text-center">{member.leaveBalance.sick}</td>
                      <td className="p-4 text-center">{member.leaveBalance.paid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
