import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Plus,
  Search,
  User,
  Phone,
  Mail,
  Calendar,
  Stethoscope,
  Star
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const Patients: React.FC = () => {
  const { user } = useAuthStore();
  const isDoctor = user?.role === 'doctor';

  const patients = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      lastVisit: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 234-5678',
      lastVisit: '2024-01-10',
      status: 'active'
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 345-6789',
      lastVisit: '2024-01-08',
      status: 'inactive'
    }
  ];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Kuddus Ali',
      email: 'kuddus.ali@healthcare.com',
      phone: '+1 (555) 123-4567',
      specialization: 'Cardiology',
      rating: 4.8,
      experience: '15 years'
    },
    {
      id: 2,
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@healthcare.com',
      phone: '+1 (555) 234-5678',
      specialization: 'Dermatology',
      rating: 4.9,
      experience: '12 years'
    },
    {
      id: 3,
      name: 'Dr. Michael Brown',
      email: 'michael.brown@healthcare.com',
      phone: '+1 (555) 345-6789',
      specialization: 'General Medicine',
      rating: 4.7,
      experience: '18 years'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const displayData = isDoctor ? patients : doctors;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isDoctor ? 'Patients' : 'Doctors'}
          </h1>
          <p className="text-gray-600 mt-2">
            {isDoctor 
              ? 'Manage your patient records and information'
              : 'Find and connect with healthcare specialists'
            }
          </p>
        </div>
        {isDoctor && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Patient
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder={isDoctor ? "Search patients..." : "Search doctors..."}
            className="pl-10"
          />
        </div>
      </div>

      {/* Data Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayData.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    {isDoctor ? (
                      <User className="h-5 w-5 text-blue-600" />
                    ) : (
                      <Stethoscope className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    {isDoctor ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor((item as any).status)}`}>
                        {(item as any).status}
                      </span>
                    ) : (
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-gray-600">{(item as any).rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{item.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{item.phone}</span>
                </div>
                {isDoctor ? (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Last visit: {(item as any).lastVisit}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Stethoscope className="h-4 w-4" />
                    <span>{(item as any).specialization} • {(item as any).experience}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  {isDoctor ? 'View Details' : 'View Profile'}
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  {isDoctor ? 'Schedule' : 'Book Appointment'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>
              {isDoctor ? 'Patient Statistics' : 'Healthcare Network'}
            </CardTitle>
            <CardDescription>
              {isDoctor 
                ? 'Overview of your patient base'
                : 'Overview of available healthcare providers'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {isDoctor ? '2,847' : '156'}
                </div>
                <div className="text-sm text-gray-600">
                  {isDoctor ? 'Total Patients' : 'Total Doctors'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {isDoctor ? '156' : '23'}
                </div>
                <div className="text-sm text-gray-600">
                  {isDoctor ? 'Active This Month' : 'Available Today'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">
                  {isDoctor ? '23' : '45'}
                </div>
                <div className="text-sm text-gray-600">
                  {isDoctor ? 'New This Week' : 'Specializations'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Patients; 