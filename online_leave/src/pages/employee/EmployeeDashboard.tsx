import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LeaveBalanceCard } from '@/components/dashboard/LeaveBalanceCard';
import { LeaveRequestCard } from '@/components/dashboard/LeaveRequestCard';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockLeaveRequests } from '@/lib/mockData';
import { Calendar, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [requests] = useState(
    mockLeaveRequests.filter(r => r.employeeId === user?.id)
  );

  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const approvedCount = requests.filter(r => r.status === 'approved').length;
  const rejectedCount = requests.filter(r => r.status === 'rejected').length;

  const recentRequests = requests.slice(0, 3);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's an overview of your leave status
            </p>
          </div>
          <Link to="/employee/apply">
            <Button variant="hero" size="lg">
              <Plus className="h-5 w-5" />
              Apply for Leave
            </Button>
          </Link>
        </div>

        {/* Leave Balance Cards */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Leave Balance</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <LeaveBalanceCard
              type="casual"
              balance={user?.leaveBalance.casual || 0}
              total={12}
              className="animate-slide-up"
              style={{ animationDelay: '0ms' } as React.CSSProperties}
            />
            <LeaveBalanceCard
              type="sick"
              balance={user?.leaveBalance.sick || 0}
              total={10}
              className="animate-slide-up"
              style={{ animationDelay: '100ms' } as React.CSSProperties}
            />
            <LeaveBalanceCard
              type="paid"
              balance={user?.leaveBalance.paid || 0}
              total={20}
              className="animate-slide-up"
              style={{ animationDelay: '200ms' } as React.CSSProperties}
            />
          </div>
        </section>

        {/* Stats */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Request Summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatsCard
              title="Pending Requests"
              value={pendingCount}
              icon={Clock}
              className="animate-slide-up"
            />
            <StatsCard
              title="Approved"
              value={approvedCount}
              icon={CheckCircle}
              className="animate-slide-up"
            />
            <StatsCard
              title="Rejected"
              value={rejectedCount}
              icon={XCircle}
              className="animate-slide-up"
            />
          </div>
        </section>

        {/* Recent Requests */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Requests</h2>
            <Link to="/employee/history">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
          
          {recentRequests.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recentRequests.map((request, index) => (
                <LeaveRequestCard
                  key={request.id}
                  request={request}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
                />
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-xl p-8 text-center shadow-card">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No leave requests yet</h3>
              <p className="text-muted-foreground mb-4">
                Start by applying for your first leave
              </p>
              <Link to="/employee/apply">
                <Button variant="default">Apply for Leave</Button>
              </Link>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
