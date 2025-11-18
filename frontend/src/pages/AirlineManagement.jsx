import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Building2, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AirlineManagement = () => {
  const [airlines, setAirlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    country: ''
  });

  useEffect(() => {
    fetchAirlines();
  }, []);

  const fetchAirlines = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/airlines`);
      setAirlines(response.data);
    } catch (error) {
      console.error('Error fetching airlines:', error);
      toast.error('Failed to fetch airlines');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/airlines`, formData);
      toast.success('Airline created successfully');
      fetchAirlines();
      resetForm();
      setIsDialogOpen(false);
    } catch (error) {
      console.error('Error creating airline:', error);
      toast.error('Failed to create airline');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this airline?')) return;
    try {
      await axios.delete(`${API}/airlines/${id}`);
      toast.success('Airline deleted successfully');
      fetchAirlines();
    } catch (error) {
      console.error('Error deleting airline:', error);
      toast.error('Failed to delete airline');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', code: '', country: '' });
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
                <h1 className="text-3xl font-heading font-bold text-slate-900" data-testid="page-title">Airline Management</h1>
                <p className="text-sm text-slate-600 mt-1">Manage all airlines</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700" data-testid="add-airline-button">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Airline
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Airline</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Airline Name</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required data-testid="input-airline-name" />
                  </div>
                  <div>
                    <Label htmlFor="code">Airline Code</Label>
                    <Input id="code" name="code" value={formData.code} onChange={handleInputChange} required placeholder="e.g., AA, BA, DL" data-testid="input-airline-code" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" name="country" value={formData.country} onChange={handleInputChange} required data-testid="input-airline-country" />
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-green-600 hover:bg-green-700" data-testid="submit-airline-button">Create</Button>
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
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-green-600 border-r-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="airlines-grid">
            {airlines.map((airline) => (
              <div key={airline.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow" data-testid={`airline-card-${airline.id}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Building2 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-slate-900" data-testid={`airline-name-${airline.id}`}>{airline.name}</h3>
                      <p className="text-sm text-slate-600">{airline.code}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(airline.id)} data-testid={`delete-airline-${airline.id}`}>
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600">
                    <span className="font-medium">Country:</span> {airline.country}
                  </p>
                </div>
              </div>
            ))}
            {airlines.length === 0 && (
              <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-200">
                <Building2 className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No airlines found. Add your first airline!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AirlineManagement;