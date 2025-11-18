import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plane, Clock, MapPin } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PublicFlightBoard = () => {
  const [flights, setFlights] = useState([]);
  const [activeTab, setActiveTab] = useState('arrivals');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFlights(activeTab);
    const interval = setInterval(() => {
      fetchFlights(activeTab);
    }, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [activeTab]);

  const fetchFlights = async (type) => {
    try {
      setLoading(true);
      const flightType = type === 'arrivals' ? 'arrival' : 'departure';
      const response = await axios.get(`${API}/public/flights?flight_type=${flightType}`);
      setFlights(response.data);
    } catch (error) {
      console.error('Error fetching flights:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'status-scheduled',
      boarding: 'status-boarding',
      departed: 'status-departed',
      arrived: 'status-arrived',
      delayed: 'status-delayed',
      cancelled: 'status-cancelled'
    };
    return colors[status] || 'status-scheduled';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-3 rounded-xl">
                <Plane className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-heading font-bold text-slate-900" data-testid="page-title">Airport Flight Board</h1>
                <p className="text-sm text-slate-600 mt-1">Real-time flight information</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <Clock className="h-4 w-4" />
              <span>{new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8" data-testid="flight-type-tabs">
            <TabsTrigger value="arrivals" data-testid="arrivals-tab">Arrivals</TabsTrigger>
            <TabsTrigger value="departures" data-testid="departures-tab">Departures</TabsTrigger>
          </TabsList>

          <TabsContent value="arrivals" data-testid="arrivals-content">
            <FlightList flights={flights} type="arrival" loading={loading} formatTime={formatTime} getStatusColor={getStatusColor} />
          </TabsContent>

          <TabsContent value="departures" data-testid="departures-content">
            <FlightList flights={flights} type="departure" loading={loading} formatTime={formatTime} getStatusColor={getStatusColor} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const FlightList = ({ flights, type, loading, formatTime, getStatusColor }) => {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
        <p className="mt-4 text-slate-600">Loading flights...</p>
      </div>
    );
  }

  if (flights.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
        <Plane className="h-16 w-16 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-600 text-lg">No flights scheduled</p>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-testid="flight-list">
      {flights.map((flight) => (
        <div key={flight.id} className="bg-white rounded-xl border border-slate-200 p-6 flight-card" data-testid={`flight-card-${flight.id}`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Flight Number & Airline */}
            <div className="md:col-span-3">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Plane className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xl font-heading font-bold text-slate-900" data-testid={`flight-number-${flight.id}`}>{flight.flight_number}</p>
                  <p className="text-sm text-slate-600">{flight.airline}</p>
                </div>
              </div>
            </div>

            {/* Route */}
            <div className="md:col-span-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-500">{type === 'arrival' ? 'From' : 'To'}</p>
                  <p className="font-semibold text-slate-900" data-testid={`flight-location-${flight.id}`}>
                    {type === 'arrival' ? flight.origin : flight.destination}
                  </p>
                </div>
              </div>
            </div>

            {/* Time */}
            <div className="md:col-span-2">
              <p className="text-sm text-slate-500">{type === 'arrival' ? 'Arrival' : 'Departure'}</p>
              <p className="text-lg font-bold text-slate-900" data-testid={`flight-time-${flight.id}`}>
                {formatTime(type === 'arrival' ? flight.scheduled_arrival : flight.scheduled_departure)}
              </p>
            </div>

            {/* Gate */}
            <div className="md:col-span-2">
              <p className="text-sm text-slate-500">Gate</p>
              <p className="text-lg font-bold text-slate-900" data-testid={`flight-gate-${flight.id}`}>
                {flight.gate || 'TBA'}
              </p>
            </div>

            {/* Status */}
            <div className="md:col-span-2">
              <span className={`status-badge ${getStatusColor(flight.status)}`} data-testid={`flight-status-${flight.id}`}>
                {flight.status}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PublicFlightBoard;