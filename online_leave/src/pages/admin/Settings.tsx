import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Settings as SettingsIcon, Save, Calendar, Bell, Shield } from 'lucide-react';

export default function Settings() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: 'Settings Saved',
      description: 'Your leave policy settings have been updated.',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure leave policies and system settings
          </p>
        </div>

        {/* Leave Policy Settings */}
        <section className="bg-card rounded-xl p-6 shadow-card animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Leave Policy</h2>
              <p className="text-sm text-muted-foreground">Configure leave allowances per year</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="casualLeave">Casual Leave (days)</Label>
              <Input id="casualLeave" type="number" defaultValue="12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sickLeave">Sick Leave (days)</Label>
              <Input id="sickLeave" type="number" defaultValue="10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paidLeave">Paid Leave (days)</Label>
              <Input id="paidLeave" type="number" defaultValue="20" />
            </div>
          </div>
        </section>

        {/* Carry Forward Settings */}
        <section className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <SettingsIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Carry Forward Rules</h2>
              <p className="text-sm text-muted-foreground">Configure leave carry forward policies</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Allow Carry Forward</p>
                <p className="text-sm text-muted-foreground">Allow unused leaves to be carried to next year</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Maximum Carry Forward Days</p>
                <p className="text-sm text-muted-foreground">Limit the number of days that can be carried forward</p>
              </div>
              <Input type="number" defaultValue="5" className="w-24" />
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Notifications</h2>
              <p className="text-sm text-muted-foreground">Configure email notifications</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Send email when leave status changes</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Manager Notifications</p>
                <p className="text-sm text-muted-foreground">Notify managers of new leave requests</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Low Balance Alerts</p>
                <p className="text-sm text-muted-foreground">Alert employees when leave balance is low</p>
              </div>
              <Switch />
            </div>
          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-card rounded-xl p-6 shadow-card animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Security</h2>
              <p className="text-sm text-muted-foreground">Access control settings</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Session Timeout</p>
                <p className="text-sm text-muted-foreground">Auto logout after inactivity (minutes)</p>
              </div>
              <Input type="number" defaultValue="30" className="w-24" />
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button variant="hero" size="lg" onClick={handleSave}>
            <Save className="h-5 w-5" />
            Save Settings
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
