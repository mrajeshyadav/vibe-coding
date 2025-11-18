import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, User, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { buses, generateSeats } from '../data/mockData';
import { format } from 'date-fns';

const SeatSelection = () => {
  const navigate = useNavigate();
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const date = searchParams.get('date');

  const bus = buses.find(b => b.id === busId);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedBoarding, setSelectedBoarding] = useState('');
  const [selectedDropping, setSelectedDropping] = useState('');

  useEffect(() => {
    if (bus) {
      setSeats(generateSeats(bus.busType));
      setSelectedBoarding(bus.boardingPoints[0]?.id || '');
      setSelectedDropping(bus.droppingPoints[0]?.id || '');
    }
  }, [bus]);

  if (!bus) {
    return <div>Bus not found</div>;
  }

  const handleSeatClick = (seat) => {
    if (seat.status === 'booked') return;

    if (selectedSeats.find(s => s.id === seat.id)) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const getSeatClassName = (seat) => {
    const baseClasses = 'w-12 h-12 rounded border-2 flex items-center justify-center text-xs font-semibold cursor-pointer transition-all duration-200';
    
    if (seat.status === 'booked') {
      return `${baseClasses} bg-gray-300 border-gray-400 text-gray-600 cursor-not-allowed`;
    }
    
    if (selectedSeats.find(s => s.id === seat.id)) {
      return `${baseClasses} bg-[#C22126] border-[#C22126] text-white scale-105`;
    }
    
    if (seat.isLadies) {
      return `${baseClasses} bg-pink-50 border-pink-300 text-pink-700 hover:bg-pink-100`;
    }
    
    return `${baseClasses} bg-white border-gray-300 hover:border-[#C22126] hover:bg-red-50`;
  };

  const isSeater = bus.busType.includes('Seater');

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    if (!selectedBoarding || !selectedDropping) return;

    const bookingData = {
      bus,
      seats: selectedSeats,
      boarding: bus.boardingPoints.find(p => p.id === selectedBoarding),
      dropping: bus.droppingPoints.find(p => p.id === selectedDropping),
      from,
      to,
      date,
      totalPrice
    };

    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <span>{from}</span>
                  <span className="text-gray-400">→</span>
                  <span>{to}</span>
                </div>
                <div className="text-sm text-gray-500">{format(new Date(date), 'EEE, dd MMM yyyy')}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Seat Layout */}
          <div className="col-span-12 lg:col-span-8">
            <Card>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-2">{bus.operator}</h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{bus.busType}</span>
                    <span>•</span>
                    <span>{bus.departure} - {bus.arrival}</span>
                    <span>•</span>
                    <span>{bus.duration}</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded"></div>
                    <span className="text-sm">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#C22126] border-2 border-[#C22126] rounded"></div>
                    <span className="text-sm">Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-300 border-2 border-gray-400 rounded"></div>
                    <span className="text-sm">Booked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-pink-50 border-2 border-pink-300 rounded"></div>
                    <span className="text-sm">Ladies Seat</span>
                  </div>
                </div>

                {/* Seat Map */}
                <div className="relative">
                  {/* Driver */}
                  <div className="flex justify-end mb-8">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <User className="h-8 w-8 text-gray-600" />
                    </div>
                  </div>

                  {isSeater ? (
                    // Seater Layout
                    <div className="grid grid-cols-5 gap-4">
                      {['A', 'B', '', 'C', 'D'].map((col, colIdx) => (
                        <div key={colIdx} className="space-y-4">
                          {col === '' ? (
                            <div className="w-12"></div>
                          ) : (
                            seats
                              .filter(seat => seat.number.startsWith(col))
                              .map(seat => (
                                <div
                                  key={seat.id}
                                  className={getSeatClassName(seat)}
                                  onClick={() => handleSeatClick(seat)}
                                >
                                  {seat.number}
                                </div>
                              ))
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    // Sleeper Layout
                    <div>
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold mb-3 text-gray-700">Lower Berth</h3>
                        <div className="grid grid-cols-10 gap-3">
                          {seats
                            .filter(seat => seat.type === 'lower')
                            .map(seat => (
                              <div
                                key={seat.id}
                                className={getSeatClassName(seat)}
                                onClick={() => handleSeatClick(seat)}
                              >
                                {seat.number}
                              </div>
                            ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold mb-3 text-gray-700">Upper Berth</h3>
                        <div className="grid grid-cols-10 gap-3">
                          {seats
                            .filter(seat => seat.type === 'upper')
                            .map(seat => (
                              <div
                                key={seat.id}
                                className={getSeatClassName(seat)}
                                onClick={() => handleSeatClick(seat)}
                              >
                                {seat.number}
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Boarding & Dropping Points */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">Boarding Point</h3>
                  <div className="space-y-2">
                    {bus.boardingPoints.map(point => (
                      <label key={point.id} className="flex items-start gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                        <input
                          type="radio"
                          name="boarding"
                          value={point.id}
                          checked={selectedBoarding === point.id}
                          onChange={(e) => setSelectedBoarding(e.target.value)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{point.name}</div>
                          <div className="text-xs text-gray-500">{point.time}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">Dropping Point</h3>
                  <div className="space-y-2">
                    {bus.droppingPoints.map(point => (
                      <label key={point.id} className="flex items-start gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                        <input
                          type="radio"
                          name="dropping"
                          value={point.id}
                          checked={selectedDropping === point.id}
                          onChange={(e) => setSelectedDropping(e.target.value)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{point.name}</div>
                          <div className="text-xs text-gray-500">{point.time}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="col-span-12 lg:col-span-4">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Booking Summary</h3>

                <div className="mb-4 pb-4 border-b">
                  <div className="text-sm text-gray-600 mb-1">Selected Seats</div>
                  {selectedSeats.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedSeats.map(seat => (
                        <Badge key={seat.id} className="bg-[#C22126]">{seat.number}</Badge>
                      ))}
                    </div>
                  ) : (
                    <div className="text-gray-400 text-sm">No seats selected</div>
                  )}
                </div>

                {selectedSeats.length > 0 && (
                  <div className="space-y-3 mb-4 pb-4 border-b">
                    {selectedSeats.map(seat => (
                      <div key={seat.id} className="flex justify-between text-sm">
                        <span>{seat.number} ({seat.type})</span>
                        <span className="font-semibold">₹{seat.price}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-[#C22126]">₹{totalPrice}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {selectedSeats.length} seat(s) selected
                  </div>
                </div>

                <Button
                  onClick={handleProceed}
                  disabled={selectedSeats.length === 0}
                  className="w-full bg-[#C22126] hover:bg-[#551615] text-white disabled:opacity-50"
                >
                  Proceed to Book
                </Button>

                <div className="mt-4 p-3 bg-green-50 rounded-lg text-sm">
                  <div className="font-semibold text-green-800 mb-1">Abhi Assured</div>
                  <div className="text-green-700 text-xs">Get up to 150% refund in case of service issues</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;