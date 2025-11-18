import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Plane, Calendar, AlertTriangle, Building2, DoorOpen, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold text-slate-900" data-testid="admin-dashboard-title">Airport Management</h1>
              <p className="text-sm text-slate-600 mt-1">Admin Dashboard</p>
            </div>
            <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium" data-testid="public-view-link">
              View Public Board →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Plane className="h-6 w-6" />}
            title="Total Flights"
            value={stats?.total_flights || 0}
            color="bg-blue-100 text-blue-600"
            testId="stat-total-flights"
          />
          <StatCard
            icon={<Calendar className="h-6 w-6" />}
            title="Departures Today"
            value={stats?.departures_today || 0}
            color="bg-green-100 text-green-600"
            testId="stat-departures"
          />
          <StatCard
            icon={<Calendar className="h-6 w-6" />}
            title="Arrivals Today"
            value={stats?.arrivals_today || 0}
            color="bg-purple-100 text-purple-600"
            testId="stat-arrivals"
          />
          <StatCard
            icon={<AlertTriangle className="h-6 w-6" />}
            title="Delayed Flights"
            value={stats?.delayed_flights || 0}
            color="bg-red-100 text-red-600"
            testId="stat-delayed"
          />
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={<DoorOpen className="h-6 w-6" />}
            title="Active Gates"
            value={`${stats?.active_gates || 0} / ${stats?.total_gates || 0}`}
            color="bg-orange-100 text-orange-600"
            testId="stat-gates"
          />
          <StatCard
            icon={<Building2 className="h-6 w-6" />}
            title="Airlines"
            value={stats?.total_airlines || 0}
            color="bg-cyan-100 text-cyan-600"
            testId="stat-airlines"
          />
          <StatCard
            icon={<Users className="h-6 w-6" />}
            title="Flight Status"
            value="Overview"
            color="bg-indigo-100 text-indigo-600"
            testId="stat-status"
          />
        </div>

        {/* Status Breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-heading">Flight Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <StatusItem label="Scheduled" count={stats?.status_breakdown?.scheduled || 0} color="bg-blue-100 text-blue-700" />
              <StatusItem label="Boarding" count={stats?.status_breakdown?.boarding || 0} color="bg-yellow-100 text-yellow-700" />
              <StatusItem label="Departed" count={stats?.status_breakdown?.departed || 0} color="bg-sky-100 text-sky-700" />
              <StatusItem label="Arrived" count={stats?.status_breakdown?.arrived || 0} color="bg-green-100 text-green-700" />
              <StatusItem label="Delayed" count={stats?.status_breakdown?.delayed || 0} color="bg-red-100 text-red-700" />
              <StatusItem label="Cancelled" count={stats?.status_breakdown?.cancelled || 0} color="bg-gray-100 text-gray-700" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/flights" data-testid="manage-flights-link">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Plane className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">Manage Flights</h3>
                    <p className="text-sm text-slate-600">Add, edit, or remove flights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/airlines" data-testid="manage-airlines-link">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <Building2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">Manage Airlines</h3>
                    <p className="text-sm text-slate-600">View and add airlines</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/gates" data-testid="manage-gates-link">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-purple-200">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-xl">
                    <DoorOpen className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">Manage Gates</h3>
                    <p className="text-sm text-slate-600">Gate assignments and status</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color, testId }) => (
  <Card className="stat-card">
    <CardContent className="pt-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600 mb-2">{title}</p>
          <p className="text-3xl font-bold text-slate-900" data-testid={testId}>{value}</p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>
);

const StatusItem = ({ label, count, color }) => (
  <div className={`p-4 rounded-lg ${color}`}>
    <p className="text-2xl font-bold">{count}</p>
    <p className="text-xs font-medium mt-1">{label}</p>
  </div>
);

export default AdminDashboard;