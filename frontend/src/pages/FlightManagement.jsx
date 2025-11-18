import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Plane, Plus, Edit, Trash2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const FlightManagement = () => {
  const [flights, setFlights] = useState([]);
  const [airlines, setAirlines] = useState([]);
  const [gates, setGates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingFlight, setEditingFlight] = useState(null);
  const [formData, setFormData] = useState({
    flight_number: '',
    airline: '',
    airline_code: '',
    origin: '',
    destination: '',
    scheduled_departure: '',
    scheduled_arrival: '',
    gate: '',
    terminal: '',
    aircraft_type: '',
    status: 'scheduled',
    passenger_count: 0,
    flight_type: 'departure'
  });

  useEffect(() => {
    fetchFlights();
    fetchAirlines();
    fetchGates();
  }, []);

  const fetchFlights = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/flights`);
      setFlights(response.data);
    } catch (error) {
      console.error('Error fetching flights:', error);
      toast.error('Failed to fetch flights');
    } finally {
      setLoading(false);
    }
  };

  const fetchAirlines = async () => {
    try {
      const response = await axios.get(`${API}/airlines`);
      setAirlines(response.data);
    } catch (error) {
      console.error('Error fetching airlines:', error);
    }
  };

  const fetchGates = async () => {
    try {
      const response = await axios.get(`${API}/gates`);
      setGates(response.data);
    } catch (error) {
      console.error('Error fetching gates:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFlight) {
        await axios.put(`${API}/flights/${editingFlight.id}`, formData);
        toast.success('Flight updated successfully');
      } else {
        await axios.post(`${API}/flights`, formData);
        toast.success('Flight created successfully');
      }
      fetchFlights();
      resetForm();
      setIsDialogOpen(false);
    } catch (error) {
      console.error('Error saving flight:', error);
      toast.error('Failed to save flight');
    }
  };

  const handleEdit = (flight) => {
    setEditingFlight(flight);
    setFormData({
      flight_number: flight.flight_number,
      airline: flight.airline,
      airline_code: flight.airline_code,
      origin: flight.origin,
      destination: flight.destination,
      scheduled_departure: flight.scheduled_departure,
      scheduled_arrival: flight.scheduled_arrival,
      gate: flight.gate || '',
      terminal: flight.terminal || '',
      aircraft_type: flight.aircraft_type,
      status: flight.status,
      passenger_count: flight.passenger_count,
      flight_type: flight.flight_type
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this flight?')) return;
    try {
      await axios.delete(`${API}/flights/${id}`);
      toast.success('Flight deleted successfully');
      fetchFlights();
    } catch (error) {
      console.error('Error deleting flight:', error);
      toast.error('Failed to delete flight');
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.patch(`${API}/flights/${id}/status`, { status: newStatus });
      toast.success('Status updated successfully');
      fetchFlights();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const resetForm = () => {
    setFormData({
      flight_number: '',
      airline: '',
      airline_code: '',
      origin: '',
      destination: '',
      scheduled_departure: '',
      scheduled_arrival: '',
      gate: '',
      terminal: '',
      aircraft_type: '',
      status: 'scheduled',
      passenger_count: 0,
      flight_type: 'departure'
    });
    setEditingFlight(null);
  };

  const formatTime = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/admin" data-testid="back-to-dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-heading font-bold text-slate-900" data-testid="page-title">Flight Management</h1>
                <p className="text-sm text-slate-600 mt-1">Manage all flights</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700" data-testid="add-flight-button">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Flight
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingFlight ? 'Edit Flight' : 'Add New Flight'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="flight_number">Flight Number</Label>
                      <Input id="flight_number" name="flight_number" value={formData.flight_number} onChange={handleInputChange} required data-testid="input-flight-number" />
                    </div>
                    <div>
                      <Label htmlFor="airline_code">Airline Code</Label>
                      <Input id="airline_code" name="airline_code" value={formData.airline_code} onChange={handleInputChange} required data-testid="input-airline-code" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="airline">Airline Name</Label>
                    <Input id="airline" name="airline" value={formData.airline} onChange={handleInputChange} required data-testid="input-airline-name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="origin">Origin</Label>
                      <Input id="origin" name="origin" value={formData.origin} onChange={handleInputChange} required data-testid="input-origin" />
                    </div>
                    <div>
                      <Label htmlFor="destination">Destination</Label>
                      <Input id="destination" name="destination" value={formData.destination} onChange={handleInputChange} required data-testid="input-destination" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="scheduled_departure">Scheduled Departure</Label>
                      <Input id="scheduled_departure" name="scheduled_departure" type="datetime-local" value={formData.scheduled_departure} onChange={handleInputChange} required data-testid="input-scheduled-departure" />
                    </div>
                    <div>
                      <Label htmlFor="scheduled_arrival">Scheduled Arrival</Label>
                      <Input id="scheduled_arrival" name="scheduled_arrival" type="datetime-local" value={formData.scheduled_arrival} onChange={handleInputChange} required data-testid="input-scheduled-arrival" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gate">Gate</Label>
                      <Input id="gate" name="gate" value={formData.gate} onChange={handleInputChange} data-testid="input-gate" />
                    </div>
                    <div>
                      <Label htmlFor="terminal">Terminal</Label>
                      <Input id="terminal" name="terminal" value={formData.terminal} onChange={handleInputChange} data-testid="input-terminal" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="aircraft_type">Aircraft Type</Label>
                      <Input id="aircraft_type" name="aircraft_type" value={formData.aircraft_type} onChange={handleInputChange} required data-testid="input-aircraft-type" />
                    </div>
                    <div>
                      <Label htmlFor="passenger_count">Passenger Count</Label>
                      <Input id="passenger_count" name="passenger_count" type="number" value={formData.passenger_count} onChange={handleInputChange} required data-testid="input-passenger-count" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="flight_type">Flight Type</Label>
                      <Select value={formData.flight_type} onValueChange={(value) => handleSelectChange('flight_type', value)}>
                        <SelectTrigger data-testid="select-flight-type">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="departure">Departure</SelectItem>
                          <SelectItem value="arrival">Arrival</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="status">Status</Label>
                      <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}>
                        <SelectTrigger data-testid="select-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="scheduled">Scheduled</SelectItem>
                          <SelectItem value="boarding">Boarding</SelectItem>
                          <SelectItem value="departed">Departed</SelectItem>
                          <SelectItem value="arrived">Arrived</SelectItem>
                          <SelectItem value="delayed">Delayed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700" data-testid="submit-flight-button">{editingFlight ? 'Update' : 'Create'}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Flight</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Route</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Gate</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200" data-testid="flights-table-body">
                  {flights.map((flight) => (
                    <tr key={flight.id} className="hover:bg-slate-50" data-testid={`flight-row-${flight.id}`}>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900">{flight.flight_number}</p>
                          <p className="text-sm text-slate-600">{flight.airline}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-900">{flight.origin} → {flight.destination}</p>
                        <p className="text-xs text-slate-600">{flight.flight_type}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {formatTime(flight.scheduled_departure)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {flight.gate || 'TBA'}
                      </td>
                      <td className="px-6 py-4">
                        <Select value={flight.status} onValueChange={(value) => handleStatusUpdate(flight.id, value)}>
                          <SelectTrigger className="w-32" data-testid={`status-select-${flight.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="scheduled">Scheduled</SelectItem>
                            <SelectItem value="boarding">Boarding</SelectItem>
                            <SelectItem value="departed">Departed</SelectItem>
                            <SelectItem value="arrived">Arrived</SelectItem>
                            <SelectItem value="delayed">Delayed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(flight)} data-testid={`edit-flight-${flight.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(flight.id)} data-testid={`delete-flight-${flight.id}`}>
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {flights.length === 0 && (
              <div className="text-center py-12">
                <Plane className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No flights found. Add your first flight!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightManagement;