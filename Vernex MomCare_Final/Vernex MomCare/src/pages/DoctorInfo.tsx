import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Stethoscope,
  Phone,
  Mail,
  Clock,
  Hospital,
} from 'lucide-react';

export default function DoctorInfo() {
  // Mock doctor data (UI-only for now)
   const navigate = useNavigate();
  const doctor = {
    name: 'Dr. Sarah Mitchell',
    specialization: 'Obstetrics & Gynecology',
    experience: '12+ years experience',
    hospital: 'VNX Medical Center',
    phone: '+91 98765 43210',
    email: 'dr.sarah@vnxhealth.com',
    availability: [
      'Mon – Fri: 10:00 AM – 4:00 PM',
      'Saturday: 10:00 AM – 1:00 PM',
    ],
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Doctor Information</h1>
          <p className="text-muted-foreground">
            View details of your assigned doctor
          </p>
        </div>

        {/* Doctor Profile Card */}
        <Card>
          <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10">
              <User className="h-12 w-12 text-primary" />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold">{doctor.name}</h2>
                <Badge variant="secondary">Assigned Doctor</Badge>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Stethoscope className="h-4 w-4" />
                {doctor.specialization}
              </div>

              <p className="text-sm text-muted-foreground">
                {doctor.experience}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Info Sections */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Phone className="h-5 w-5 text-primary" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{doctor.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{doctor.email}</span>
              </div>
            </CardContent>
          </Card>

          {/* Hospital & Availability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Hospital className="h-5 w-5 text-primary" />
                Hospital & Availability
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Hospital className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{doctor.hospital}</span>
              </div>

              <div className="space-y-2">
                {doctor.availability.map((slot, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Clock className="h-4 w-4" />
                    {slot}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <Card>
          <CardContent className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button className="flex-1" onClick={() => {
    window.location.href = 'tel:+919876543210';
  }}>
              Call Doctor
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => navigate('/chat')}>
              Message Doctor
            </Button>
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}
