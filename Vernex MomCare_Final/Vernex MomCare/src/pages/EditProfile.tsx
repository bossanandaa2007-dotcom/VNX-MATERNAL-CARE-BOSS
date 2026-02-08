import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { mockPatients } from '@/data/mockData';
import { useState } from 'react';

export default function EditProfile() {
  const navigate = useNavigate();
  const patient = mockPatients[0];

  const [form, setForm] = useState({
    fullName: patient.name,
    email: patient.email,
    age: patient.age,
    phone: patient.contactPhone,
    husbandName: patient.husbandName,
    pregnancyStartDate: patient.pregnancyStartDate.toISOString().slice(0, 10),
    expectedDueDate: patient.expectedDueDate?.toISOString().slice(0, 10),
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold">Edit Profile</h1>

        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} />
            </div>

            <div>
              <Label>Email</Label>
              <Input value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
            </div>

            <div>
              <Label>Age</Label>
              <Input value={form.age} onChange={(e) => handleChange('age', e.target.value)} />
            </div>

            <div>
              <Label>Phone</Label>
              <Input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>

            <div>
              <Label>Husband&apos;s Name</Label>
              <Input
                value={form.husbandName}
                onChange={(e) => handleChange('husbandName', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pregnancy Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Pregnancy Start Date</Label>
              <Input
                type="date"
                value={form.pregnancyStartDate}
                onChange={(e) => handleChange('pregnancyStartDate', e.target.value)}
              />
            </div>

            <div>
              <Label>Expected Due Date</Label>
              <Input
                type="date"
                value={form.expectedDueDate}
                onChange={(e) => handleChange('expectedDueDate', e.target.value)}
              />
            </div>

            <div>
              <Label>Assigned Doctor</Label>
              <Input value="Dr. Sarah Mitchell" disabled />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button onClick={() => navigate('/profile')}>Save Changes</Button>
          <Button variant="outline" onClick={() => navigate('/profile')}>
            Cancel
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
