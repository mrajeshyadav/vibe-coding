import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, CreditCard, Download, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';

const MyBookings = () => {
  const navigate = useNavigate();
  const { user, getUserBookings } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all'); // all, upcoming, completed

  useEffect(() => {
    if (!user) {
      navigate('/signin');
      return;
    }
    
    const userBookings = getUserBookings();
    setBookings(userBookings);
  }, [user, navigate, getUserBookings]);

  if (!user) {
    return null;
  }

  const filterBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      if (filter === 'upcoming') return bookingDate >= now;
      if (filter === 'completed') return bookingDate < now;
      return true;
    });
  };

  const filteredBookings = filterBookings();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-lg font-semibold">My Bookings</h1>
                <p className="text-sm text-gray-500">{filteredBookings.length} booking(s)</p>
              </div>
            </div>
            <Button
              onClick={() => navigate('/profile')}
              variant="outline"
            >
              View Profile
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            onClick={() => setFilter('all')}
            variant={filter === 'all' ? 'default' : 'outline'}
            className={filter === 'all' ? 'bg-[#C22126] hover:bg-[#551615]' : ''}
          >
            All Bookings
          </Button>
          <Button
            onClick={() => setFilter('upcoming')}
            variant={filter === 'upcoming' ? 'default' : 'outline'}
            className={filter === 'upcoming' ? 'bg-[#C22126] hover:bg-[#551615]' : ''}
          >
            Upcoming
          </Button>
          <Button
            onClick={() => setFilter('completed')}
            variant={filter === 'completed' ? 'default' : 'outline'}
            className={filter === 'completed' ? 'bg-[#C22126] hover:bg-[#551615]' : ''}
          >
            Completed
          </Button>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Calendar className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
              <p className="text-gray-600 mb-6">
                {filter === 'all' 
                  ? "You haven't made any bookings yet"
                  : filter === 'upcoming'
                  ? "You don't have any upcoming trips"
                  : "You don't have any completed trips"}
              </p>
              <Button
                onClick={() => navigate('/')}
                className="bg-[#C22126] hover:bg-[#551615] text-white"
              >
                Book Your First Ticket
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking, index) => {
              const isPast = new Date(booking.date) < new Date();
              return (
                <Card key={index} className="hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Left Section - Trip Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold">{booking.from} → {booking.to}</h3>
                              <Badge className={isPast ? 'bg-gray-500' : 'bg-green-600'}>
                                {isPast ? 'Completed' : 'Upcoming'}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar className="h-4 w-4" />
                              <span>{format(new Date(booking.date), 'EEEE, dd MMM yyyy')}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Booking ID</div>
                            <div className="font-bold text-[#C22126]">{booking.bookingId}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-500 mb-1">Bus Operator</div>
                            <div className="font-semibold">{booking.bus.operator}</div>
                            <div className="text-xs text-gray-600">{booking.bus.busType}</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-500 mb-1">Journey Time</div>
                            <div className="font-semibold">{booking.bus.departure} - {booking.bus.arrival}</div>
                            <div className="text-xs text-gray-600">{booking.bus.duration}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-start gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                            <div>
                              <div className="font-medium">Boarding</div>
                              <div className="text-gray-600">{booking.boarding.name}</div>
                              <div className="text-gray-500 text-xs">{booking.boarding.time}</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-red-600 mt-0.5" />
                            <div>
                              <div className="font-medium">Dropping</div>
                              <div className="text-gray-600">{booking.dropping.name}</div>
                              <div className="text-gray-500 text-xs">{booking.dropping.time}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section - Passengers & Payment */}
                      <div className="lg:border-l lg:pl-6 lg:w-80">
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Users className="h-4 w-4 text-gray-600" />
                            <span className="font-semibold">Passengers</span>
                          </div>
                          <div className="space-y-2">
                            {booking.passengers.map((passenger, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm">
                                <span>{passenger.name}</span>
                                <Badge variant="outline">Seat {passenger.seatNumber}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t pt-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <CreditCard className="h-4 w-4" />
                              <span>Total Paid</span>
                            </div>
                            <span className="text-2xl font-bold text-[#C22126]">₹{booking.totalPrice}</span>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          <Button
                            onClick={() => {
                              localStorage.setItem('bookingSuccess', JSON.stringify(booking));
                              navigate('/booking-success');
                            }}
                            variant="outline"
                            className="w-full"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            View Ticket
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;