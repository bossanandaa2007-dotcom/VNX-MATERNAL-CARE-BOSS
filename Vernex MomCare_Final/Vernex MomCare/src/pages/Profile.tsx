import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { mockPatients } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Mail, Phone, Heart, Shield, Edit2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isDoctor = user?.role === 'doctor';

  // Mock patient
  const patientData = mockPatients[0];

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">
            {isDoctor ? 'Manage your doctor profile' : 'View your pregnancy profile'}
          </p>
        </div>

        {/* Profile Card */}
        <Card className="overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20" />
          <CardContent className="relative pt-0">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-background bg-primary/10">
                <User className="h-10 w-10 text-primary" />
              </div>
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">{user?.name}</h2>
                  <Badge variant="secondary" className="capitalize">
                    {user?.role}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-xl"
                onClick={() => navigate('/profile/edit')}
              >
                <Edit2 className="h-4 w-4" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Info Sections */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Full Name</Label>
                <Input value={user?.name || ''} readOnly className="bg-muted/50 rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Email Address</Label>
                <Input value={user?.email || ''} readOnly className="bg-muted/50 rounded-xl" />
              </div>

              {!isDoctor && (
                <>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Age</Label>
                    <Input value={patientData.age} readOnly className="bg-muted/50 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Phone Number</Label>
                    <Input value={patientData.contactPhone} readOnly className="bg-muted/50 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Husband&apos;s Name</Label>
                    <Input
                      value={patientData.husbandName || 'Demo Husband'}
                      readOnly
                      className="bg-muted/50 rounded-xl"
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Pregnancy Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                {isDoctor ? (
                  <>
                    <Shield className="h-5 w-5 text-primary" />
                    Professional Information
                  </>
                ) : (
                  <>
                    <Heart className="h-5 w-5 text-primary" />
                    Pregnancy Details
                  </>
                )}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {!isDoctor && (
                <>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Pregnancy Start Date</Label>
                    <Input
                      value={patientData.pregnancyStartDate.toLocaleDateString()}
                      readOnly
                      className="bg-muted/50 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Expected Due Date</Label>
                    <Input
                      value={patientData.expectedDueDate?.toLocaleDateString() || '—'}
                      readOnly
                      className="bg-muted/50 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Current Week</Label>
                    <Input
                      value={`Week ${patientData.gestationalWeek} of 40`}
                      readOnly
                      className="bg-muted/50 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Assigned Doctor</Label>
                    <Input
                      value="Dr. Sarah Mitchell"
                      readOnly
                      className="bg-muted/50 rounded-xl"
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-accent/30 p-4">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-accent/30 p-4">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium">{patientData.contactPhone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
