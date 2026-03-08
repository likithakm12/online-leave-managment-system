import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { mockUsers } from '@/lib/mockData';
import { Users, Mail, Building } from 'lucide-react';

export default function Team() {
  const { user } = useAuth();

  const teamMembers = mockUsers.filter(
    u => u.department === user?.department && u.id !== user?.id
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Team Members</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your team in {user?.department}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground capitalize">{member.role}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{member.department}</span>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-2 font-medium">Leave Balance</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 bg-primary/10 rounded-lg">
                    <p className="text-lg font-bold text-primary">{member.leaveBalance.casual}</p>
                    <p className="text-xs text-muted-foreground">Casual</p>
                  </div>
                  <div className="text-center p-2 bg-warning/10 rounded-lg">
                    <p className="text-lg font-bold text-warning">{member.leaveBalance.sick}</p>
                    <p className="text-xs text-muted-foreground">Sick</p>
                  </div>
                  <div className="text-center p-2 bg-success/10 rounded-lg">
                    <p className="text-lg font-bold text-success">{member.leaveBalance.paid}</p>
                    <p className="text-xs text-muted-foreground">Paid</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {teamMembers.length === 0 && (
          <div className="bg-card rounded-xl p-12 text-center shadow-card">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No team members</h3>
            <p className="text-muted-foreground">
              There are no other members in your department
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
