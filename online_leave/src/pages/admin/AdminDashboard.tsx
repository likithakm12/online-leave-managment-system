import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { mockUsers, mockLeaveRequests, departments } from '@/lib/mockData';
import { Users, FileText, CheckCircle, Clock, Building, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const totalEmployees = mockUsers.filter(u => u.role === 'employee').length;
  const totalManagers = mockUsers.filter(u => u.role === 'manager').length;
  const pendingRequests = mockLeaveRequests.filter(r => r.status === 'pending').length;
  const approvedRequests = mockLeaveRequests.filter(r => r.status === 'approved').length;

  const departmentStats = departments.map(dept => ({
    name: dept,
    employees: mockUsers.filter(u => u.department === dept).length,
    pendingLeaves: mockLeaveRequests.filter(r => r.department === dept && r.status === 'pending').length,
  })).filter(d => d.employees > 0);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            System overview and management
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Employees"
            value={totalEmployees}
            subtitle="Active users"
            icon={Users}
            className="animate-slide-up"
          />
          <StatsCard
            title="Managers"
            value={totalManagers}
            subtitle="Team leads"
            icon={TrendingUp}
            className="animate-slide-up"
          />
          <StatsCard
            title="Pending Requests"
            value={pendingRequests}
            subtitle="Awaiting approval"
            icon={Clock}
            className="animate-slide-up"
          />
          <StatsCard
            title="Approved Leaves"
            value={approvedRequests}
            subtitle="This month"
            icon={CheckCircle}
            className="animate-slide-up"
          />
        </div>

        {/* Department Overview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Department Overview</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentStats.map((dept, index) => (
              <div
                key={dept.name}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{dept.name}</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold">{dept.employees}</p>
                    <p className="text-sm text-muted-foreground">Employees</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-warning">{dept.pendingLeaves}</p>
                    <p className="text-sm text-muted-foreground">Pending</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link to="/admin/employees">
              <div className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer border border-transparent hover:border-primary/20">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Manage Employees</h3>
                <p className="text-sm text-muted-foreground">Add, edit, or remove employees</p>
              </div>
            </Link>

            <Link to="/admin/requests">
              <div className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer border border-transparent hover:border-primary/20">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">View All Requests</h3>
                <p className="text-sm text-muted-foreground">Monitor all leave requests</p>
              </div>
            </Link>

            <Link to="/admin/settings">
              <div className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer border border-transparent hover:border-primary/20">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Leave Policies</h3>
                <p className="text-sm text-muted-foreground">Configure leave settings</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="bg-card rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-semibold">Employee</th>
                    <th className="text-left p-4 font-semibold hidden sm:table-cell">Department</th>
                    <th className="text-left p-4 font-semibold">Type</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                    <th className="text-left p-4 font-semibold hidden md:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {mockLeaveRequests.slice(0, 5).map((request) => (
                    <tr key={request.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold text-sm">
                              {request.employeeName.charAt(0)}
                            </span>
                          </div>
                          <span className="font-medium">{request.employeeName}</span>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground hidden sm:table-cell">{request.department}</td>
                      <td className="p-4 capitalize">{request.leaveType}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          request.status === 'approved' ? 'bg-success/15 text-success' :
                          request.status === 'rejected' ? 'bg-destructive/15 text-destructive' :
                          'bg-warning/15 text-warning'
                        }`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </td>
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
