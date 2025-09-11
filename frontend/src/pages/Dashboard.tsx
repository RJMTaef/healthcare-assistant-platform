import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  MessageSquare, 
  Plus,
  TrendingUp,
  TrendingDown,
  User,
  Stethoscope,
  HeartPulse,
  Activity,
  Zap,
  Star,
  Award,
  Bell,
  Brain
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const isDoctor = user?.role === 'doctor';
  const [animateStats, setAnimateStats] = useState(false);
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    // Trigger animations on mount
    const timer1 = setTimeout(() => setAnimateStats(true), 100);
    const timer2 = setTimeout(() => setAnimateCards(true), 300);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const [notifications] = useState([
    { id: 1, message: 'New appointment scheduled for tomorrow', time: '2 min ago', unread: true, type: 'appointment' },
    { id: 2, message: isDoctor ? 'Patient feedback received' : 'Appointment reminder', time: '1 hour ago', unread: true, type: 'feedback' },
    { id: 3, message: 'System maintenance completed', time: '3 hours ago', unread: false, type: 'system' }
  ]);

  const stats = isDoctor ? [
    {
      title: 'Total Appointments',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: <Calendar className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Active Patients',
      value: '2,847',
      change: '+8%',
      trend: 'up',
      icon: <Users className="h-6 w-6" />,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10'
    },
    {
      title: 'Pending Reviews',
      value: '23',
      change: '-5%',
      trend: 'down',
      icon: <MessageSquare className="h-6 w-6" />,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-500/10'
    },
    {
      title: 'Avg. Response Time',
      value: '2.4h',
      change: '-15%',
      trend: 'down',
      icon: <Clock className="h-6 w-6" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10'
    }
  ] : [
    {
      title: 'Upcoming Appointments',
      value: '3',
      change: '+1',
      trend: 'up',
      icon: <Calendar className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Completed Visits',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: <HeartPulse className="h-6 w-6" />,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10'
    },
    {
      title: 'Doctors Consulted',
      value: '5',
      change: '+1',
      trend: 'up',
      icon: <Stethoscope className="h-6 w-6" />,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-500/10'
    },
    {
      title: 'Health Score',
      value: '92%',
      change: '+3%',
      trend: 'up',
      icon: <Star className="h-6 w-6" />,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-500/10'
    }
  ];

  const recentAppointments = isDoctor ? [
    {
      id: 1,
      name: 'Sarah Johnson',
      time: 'Today, 2:30 PM',
      type: 'Follow-up',
      status: 'confirmed',
      avatar: 'SJ',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Michael Chen',
      time: 'Tomorrow, 10:00 AM',
      type: 'Consultation',
      status: 'pending',
      avatar: 'MC',
      priority: 'medium'
    },
    {
      id: 3,
      name: 'Emily Davis',
      time: 'Tomorrow, 3:15 PM',
      type: 'Check-up',
      status: 'confirmed',
      avatar: 'ED',
      priority: 'low'
    }
  ] : [
    {
      id: 1,
      name: 'Dr. Kuddus Ali',
      time: 'Today, 2:30 PM',
      type: 'Follow-up',
      status: 'confirmed',
      avatar: 'KA',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Dr. Sarah Wilson',
      time: 'Tomorrow, 10:00 AM',
      type: 'Consultation',
      status: 'pending',
      avatar: 'SW',
      priority: 'medium'
    },
    {
      id: 3,
      name: 'Dr. Michael Brown',
      time: 'Tomorrow, 3:15 PM',
      type: 'Check-up',
      status: 'confirmed',
      avatar: 'MB',
      priority: 'low'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-emerald-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 min-h-screen">
      {/* Welcome Section with 3D Effect */}
      <div className={`mb-8 transform transition-all duration-1000 ${animateCards ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl shadow-blue-500/10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                  Welcome back, {user?.firstName}! 👋
                </h1>
                <p className="text-gray-600 mt-3 text-lg">
                  {isDoctor 
                    ? 'Here\'s an overview of your medical practice today'
                    : 'Here\'s an overview of your health journey today'
                  }
                </p>
              </div>
              
              {/* Animated icon */}
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/25 animate-pulse">
                  <HeartPulse className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
                  <Star className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Grid with 3D Effects */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 transform transition-all duration-1000 delay-100 ${animateStats ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'}`}>
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group relative transform transition-all duration-500 hover:scale-105 hover:-translate-y-2"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* 3D Card Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-transparent rounded-2xl border border-white/20 backdrop-blur-sm"></div>
            
            <div className="relative p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`text-white ${stat.color.includes('yellow') ? 'text-gray-800' : ''}`}>
                    {stat.icon}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`w-3 h-3 rounded-full ${stat.trend === 'up' ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`}></div>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <div className="flex items-center gap-2">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500">from last month</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Enhanced Recent Appointments */}
        <div className={`lg:col-span-2 transform transition-all duration-1000 delay-200 ${animateCards ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <Card className="overflow-hidden border-0 shadow-2xl shadow-blue-500/10 bg-white/80 backdrop-blur-xl">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Recent Appointments</CardTitle>
                  <CardDescription className="text-blue-100">
                    {isDoctor 
                      ? 'Your upcoming and recent appointments'
                      : 'Your upcoming and recent visits'
                    }
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {isDoctor ? 'New Appointment' : 'Book Appointment'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentAppointments.map((appointment, index) => (
                  <div 
                    key={appointment.id} 
                    className={`p-6 border-b border-gray-100 last:border-b-0 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300 group ${
                      index === 0 ? 'bg-gradient-to-r from-blue-50/30 to-purple-50/30' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg group-hover:scale-110 transition-transform duration-300">
                            {appointment.avatar}
                          </div>
                          <div className={`absolute -top-1 -right-1 w-3 h-3 ${getPriorityColor(appointment.priority)} rounded-full border-2 border-white`}></div>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            {isDoctor ? appointment.name : appointment.name}
                          </p>
                          <p className="text-sm text-gray-500">{appointment.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Notifications */}
        <div className={`transform transition-all duration-1000 delay-300 ${animateCards ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <Card className="border-0 shadow-2xl shadow-purple-500/10 bg-white/80 backdrop-blur-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription className="text-purple-100">Recent activity and updates</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {notifications.map((notification, index) => (
                  <div 
                    key={notification.id} 
                    className={`p-4 border-b border-gray-100 last:border-b-0 hover:bg-gradient-to-r hover:from-purple-50/50 hover:to-pink-50/50 transition-all duration-300 ${
                      notification.unread ? 'bg-gradient-to-r from-purple-50/30 to-pink-50/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className={`text-sm ${notification.unread ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                      {notification.unread && (
                        <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full ml-2 animate-pulse"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-gray-100">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700 border border-purple-200/50"
                >
                  View All Notifications
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enhanced Quick Actions with 3D Effects */}
      <div className={`mt-8 transform transition-all duration-1000 delay-400 ${animateCards ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <Card className="border-0 shadow-2xl shadow-emerald-500/10 bg-white/80 backdrop-blur-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription className="text-emerald-100">Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                {
                  icon: <Calendar className="h-6 w-6" />,
                  label: isDoctor ? 'Schedule Appointment' : 'Book Appointment',
                  color: 'from-blue-500 to-blue-600'
                },
                {
                  icon: isDoctor ? <Users className="h-6 w-6" /> : <Stethoscope className="h-6 w-6" />,
                  label: isDoctor ? 'View Patients' : 'Find Doctors',
                  color: 'from-emerald-500 to-emerald-600'
                },
                {
                  icon: <MessageSquare className="h-6 w-6" />,
                  label: 'Send Message',
                  color: 'from-purple-500 to-purple-600'
                },
                {
                  icon: <User className="h-6 w-6" />,
                  label: 'My Profile',
                  color: 'from-orange-500 to-orange-600'
                },
                {
                  icon: <Brain className="h-6 w-6" />,
                  label: 'AI Assistant',
                  color: 'from-indigo-500 to-indigo-600'
                }
              ].map((action, index) => (
                action.label === 'AI Assistant' ? (
                  <Link key={index} to="/ai">
                    <Button
                      variant="outline"
                      className="h-24 flex-col bg-white/50 hover:bg-white/80 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group w-full"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center text-white mb-2 group-hover:scale-110 transition-transform duration-300`}>
                        {action.icon}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{action.label}</span>
                    </Button>
                  </Link>
                ) : (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-24 flex-col bg-white/50 hover:bg-white/80 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center text-white mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      {action.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{action.label}</span>
                  </Button>
                )
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard; 