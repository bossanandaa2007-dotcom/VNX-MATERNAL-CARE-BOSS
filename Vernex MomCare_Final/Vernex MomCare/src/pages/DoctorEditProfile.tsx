import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Shield,
  Hospital,
  MapPin,
  ArrowLeft,
  Save,
} from 'lucide-react';

/* ---------------- MOCK INITIAL DATA ---------------- */
const initialDoctorProfile = {
  name: 'Dr. Sarah Mitchell',
  email: 'sarah.mitchell@vnxcare.com',
  phone: '+91 98765 43210',
  specialization: 'Obstetrics & Gynecology',
  qualification: 'MBBS, MD (OBG)',
  experience: '12 Years',
  hospital: 'VNX Women Care Hospital',
  location: 'Chennai, India',
};

export default function DoctorEditProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialDoctorProfile);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // 🔒 Frontend-only for now
    console.log('Updated Doctor Profile:', form);
    navigate('/doctor/profile');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl space-y-6">

        {/* Back */}
        <Button
          variant="ghost"
          className="gap-2"
          onClick={() => navigate('/doctor/profile')}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Profile
        </Button>

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Edit Doctor Profile</h1>
          <p className="text-muted-foreground">
            Update your professional information
          </p>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">

            <Field
              icon={User}
              label="Full Name"
              value={form.name}
              onChange={(v) => handleChange('name', v)}
            />

            <Field
              icon={Mail}
              label="Email"
              value={form.email}
              onChange={(v) => handleChange('email', v)}
            />

            <Field
              icon={Phone}
              label="Phone Number"
              value={form.phone}
              onChange={(v) => handleChange('phone', v)}
            />

            <Field
              icon={Shield}
              label="Specialization"
              value={form.specialization}
              onChange={(v) => handleChange('specialization', v)}
            />

            <Field
              label="Qualification"
              value={form.qualification}
              onChange={(v) => handleChange('qualification', v)}
            />

            <Field
              label="Experience"
              value={form.experience}
              onChange={(v) => handleChange('experience', v)}
            />

            <Field
              icon={Hospital}
              label="Hospital / Clinic"
              value={form.hospital}
              onChange={(v) => handleChange('hospital', v)}
            />

            <Field
              icon={MapPin}
              label="Location"
              value={form.location}
              onChange={(v) => handleChange('location', v)}
            />

          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/doctor/profile')}
          >
            Cancel
          </Button>
          <Button className="gap-2" onClick={handleSave}>
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>

      </div>
    </DashboardLayout>
  );
}

/* ---------------- SMALL FIELD COMPONENT ---------------- */

function Field({
  label,
  value,
  onChange,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  icon?: any;
}) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        )}
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`rounded-xl ${Icon ? 'pl-9' : ''}`}
        />
      </div>
    </div>
  );
}
