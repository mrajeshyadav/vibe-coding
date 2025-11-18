import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { DoorOpen, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const GateManagement = () => {
  const [gates, setGates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    gate_number: '',
    terminal: '',
    status: 'available'
  });

  useEffect(() => {
    fetchGates();
  }, []);

  const fetchGates = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/gates`);
      setGates(response.data);
    } catch (error) {
      console.error('Error fetching gates:', error);
      toast.error('Failed to fetch gates');
    } finally {
      setLoading(false);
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
      await axios.post(`${API}/gates`, formData);
      toast.success('Gate created successfully');
      fetchGates();
      resetForm();
      setIsDialogOpen(false);
    } catch (error) {
      console.error('Error creating gate:', error);
      toast.error('Failed to create gate');
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.patch(`${API}/gates/${id}/status`, { status: newStatus });
      toast.success('Gate status updated');
      fetchGates();
    } catch (error) {
      console.error('Error updating gate status:', error);
      toast.error('Failed to update gate status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this gate?')) return;
    try {
      await axios.delete(`${API}/gates/${id}`);
      toast.success('Gate deleted successfully');
      fetchGates();
    } catch (error) {
      console.error('Error deleting gate:', error);
      toast.error('Failed to delete gate');
    }
  };

  const resetForm = () => {
    setFormData({ gate_number: '', terminal: '', status: 'available' });
  };

  const getGateStatusColor = (status) => {
    const colors = {
      available: 'gate-available',
      occupied: 'gate-occupied',
      maintenance: 'gate-maintenance'
    };
    return colors[status] || 'gate-available';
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
                <h1 className="text-3xl font-heading font-bold text-slate-900" data-testid="page-title">Gate Management</h1>
                <p className="text-sm text-slate-600 mt-1">Manage all gates</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700" data-testid="add-gate-button">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Gate
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Gate</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="gate_number">Gate Number</Label>
                    <Input id="gate_number" name="gate_number" value={formData.gate_number} onChange={handleInputChange} required placeholder="e.g., A1, B12, C3" data-testid="input-gate-number" />
                  </div>
                  <div>
                    <Label htmlFor="terminal">Terminal</Label>
                    <Input id="terminal" name="terminal" value={formData.terminal} onChange={handleInputChange} required placeholder="e.g., Terminal 1, Terminal A" data-testid="input-terminal" />
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}>
                      <SelectTrigger data-testid="select-status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="occupied">Occupied</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700" data-testid="submit-gate-button">Create</Button>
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
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-purple-600 border-r-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="gates-grid">
            {gates.map((gate) => (
              <div key={gate.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow" data-testid={`gate-card-${gate.id}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <DoorOpen className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl text-slate-900" data-testid={`gate-number-${gate.id}`}>{gate.gate_number}</h3>
                      <p className="text-sm text-slate-600">{gate.terminal}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(gate.id)} data-testid={`delete-gate-${gate.id}`}>
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-slate-600 mb-1 block">Status</Label>
                    <Select value={gate.status} onValueChange={(value) => handleStatusUpdate(gate.id, value)}>
                      <SelectTrigger data-testid={`status-select-${gate.id}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="occupied">Occupied</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="pt-2">
                    <span className={`status-badge ${getGateStatusColor(gate.status)}`} data-testid={`gate-status-${gate.id}`}>
                      {gate.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {gates.length === 0 && (
              <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-200">
                <DoorOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No gates found. Add your first gate!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GateManagement;