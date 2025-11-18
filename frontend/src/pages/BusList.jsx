import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Filter, Star, Wifi, Zap, Droplet, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { Badge } from '../components/ui/badge';
import { buses } from '../data/mockData';
import { format } from 'date-fns';

const BusList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const date = searchParams.get('date');

  const [filteredBuses, setFilteredBuses] = useState(buses);
  const [filters, setFilters] = useState({
    busTypes: [],
    amenities: [],
    priceRange: [0, 1000],
    departureTime: [],
    rating: 0
  });
  const [sortBy, setSortBy] = useState('price');
  const [expandedBus, setExpandedBus] = useState(null);

  useEffect(() => {
    applyFilters();
  }, [filters, sortBy]);

  const applyFilters = () => {
    let result = [...buses];

    // Bus type filter
    if (filters.busTypes.length > 0) {
      result = result.filter(bus => filters.busTypes.includes(bus.busType));
    }

    // Price filter
    result = result.filter(bus => bus.price >= filters.priceRange[0] && bus.price <= filters.priceRange[1]);

    // Rating filter
    if (filters.rating > 0) {
      result = result.filter(bus => bus.rating >= filters.rating);
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      result = result.filter(bus => 
        filters.amenities.every(amenity => bus.amenities.includes(amenity))
      );
    }

    // Departure time filter
    if (filters.departureTime.length > 0) {
      result = result.filter(bus => {
        const hour = parseInt(bus.departure.split(':')[0]);
        return filters.departureTime.some(timeSlot => {
          if (timeSlot === 'morning' && hour >= 6 && hour < 12) return true;
          if (timeSlot === 'afternoon' && hour >= 12 && hour < 18) return true;
          if (timeSlot === 'evening' && hour >= 18 && hour < 22) return true;
          if (timeSlot === 'night' && (hour >= 22 || hour < 6)) return true;
          return false;
        });
      });
    }

    // Sorting
    if (sortBy === 'price') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'departure') {
      result.sort((a, b) => a.departure.localeCompare(b.departure));
    } else if (sortBy === 'duration') {
      result.sort((a, b) => a.duration.localeCompare(b.duration));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredBuses(result);
  };

  const handleBusTypeFilter = (busType) => {
    setFilters(prev => ({
      ...prev,
      busTypes: prev.busTypes.includes(busType)
        ? prev.busTypes.filter(t => t !== busType)
        : [...prev.busTypes, busType]
    }));
  };

  const handleAmenityFilter = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleTimeFilter = (timeSlot) => {
    setFilters(prev => ({
      ...prev,
      departureTime: prev.departureTime.includes(timeSlot)
        ? prev.departureTime.filter(t => t !== timeSlot)
        : [...prev.departureTime, timeSlot]
    }));
  };

  const getAmenityIcon = (amenity) => {
    switch(amenity) {
      case 'WiFi': return <Wifi className="h-4 w-4" />;
      case 'Charging Port': return <Zap className="h-4 w-4" />;
      case 'Water Bottle': return <Droplet className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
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
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C22126]"
              >
                <option value="price">Price: Low to High</option>
                <option value="departure">Departure Time</option>
                <option value="duration">Duration</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Filters Sidebar */}
          <div className="col-span-12 lg:col-span-3">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Filter className="h-5 w-5 text-[#C22126]" />
                  <h2 className="text-lg font-semibold">Filters</h2>
                </div>

                {/* Bus Type */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Bus Type</h3>
                  <div className="space-y-2">
                    {['AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'AC Semi Sleeper'].map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={filters.busTypes.includes(type)}
                          onCheckedChange={() => handleBusTypeFilter(type)}
                        />
                        <span className="text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Departure Time */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Departure Time</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Morning (6AM-12PM)', value: 'morning' },
                      { label: 'Afternoon (12PM-6PM)', value: 'afternoon' },
                      { label: 'Evening (6PM-10PM)', value: 'evening' },
                      { label: 'Night (10PM-6AM)', value: 'night' }
                    ].map(time => (
                      <label key={time.value} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={filters.departureTime.includes(time.value)}
                          onCheckedChange={() => handleTimeFilter(time.value)}
                        />
                        <span className="text-sm">{time.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Price Range</h3>
                  <Slider
                    min={0}
                    max={1000}
                    step={50}
                    value={filters.priceRange}
                    onValueChange={(value) => setFilters({ ...filters, priceRange: value })}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{filters.priceRange[0]}</span>
                    <span>₹{filters.priceRange[1]}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Amenities</h3>
                  <div className="space-y-2">
                    {['WiFi', 'Charging Port', 'Water Bottle', 'Blanket'].map(amenity => (
                      <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={filters.amenities.includes(amenity)}
                          onCheckedChange={() => handleAmenityFilter(amenity)}
                        />
                        <span className="text-sm">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h3 className="font-semibold mb-3">Rating</h3>
                  <div className="space-y-2">
                    {[4.5, 4.0, 3.5, 3.0].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={filters.rating === rating}
                          onCheckedChange={() => setFilters({ ...filters, rating: filters.rating === rating ? 0 : rating })}
                        />
                        <span className="text-sm">{rating}+ Stars</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-6"
                  onClick={() => setFilters({
                    busTypes: [],
                    amenities: [],
                    priceRange: [0, 1000],
                    departureTime: [],
                    rating: 0
                  })}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Bus List */}
          <div className="col-span-12 lg:col-span-9">
            <div className="mb-4 text-gray-600">
              {filteredBuses.length} buses found
            </div>

            <div className="space-y-4">
              {filteredBuses.map(bus => (
                <Card key={bus.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Bus Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-lg">{bus.operator}</h3>
                            <div className="text-sm text-gray-600">{bus.busType}</div>
                            {bus.busAge === 'Brand New' && (
                              <Badge className="mt-1 bg-green-100 text-green-700">Brand New</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{bus.rating}</span>
                            <span className="text-sm text-gray-500">({bus.reviews})</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <div className="text-2xl font-bold">{bus.departure}</div>
                            <div className="text-sm text-gray-500">Departure</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-500 mb-1">{bus.duration}</div>
                            <div className="border-t border-gray-300 relative">
                              <Clock className="h-4 w-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-gray-400" />
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{bus.arrival}</div>
                            <div className="text-sm text-gray-500">Arrival</div>
                          </div>
                        </div>

                        {/* Amenities */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {bus.amenities.slice(0, 4).map((amenity, idx) => (
                            <div key={idx} className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
                              {getAmenityIcon(amenity)}
                              <span>{amenity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Expandable Details */}
                        {expandedBus === bus.id && (
                          <div className="mt-4 pt-4 border-t">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <h4 className="font-semibold mb-2">Boarding Points</h4>
                                {bus.boardingPoints.map(point => (
                                  <div key={point.id} className="text-gray-600 mb-1">
                                    {point.name} - {point.time}
                                  </div>
                                ))}
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Dropping Points</h4>
                                {bus.droppingPoints.map(point => (
                                  <div key={point.id} className="text-gray-600 mb-1">
                                    {point.name} - {point.time}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="mt-3 text-sm text-gray-600">
                              <strong>Cancellation:</strong> {bus.cancellationPolicy}
                            </div>
                          </div>
                        )}

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedBus(expandedBus === bus.id ? null : bus.id)}
                          className="mt-2 text-[#C22126] hover:text-[#551615]"
                        >
                          {expandedBus === bus.id ? (
                            <><ChevronUp className="h-4 w-4 mr-1" /> Show Less</>
                          ) : (
                            <><ChevronDown className="h-4 w-4 mr-1" /> Show More</>
                          )}
                        </Button>
                      </div>

                      {/* Price and CTA */}
                      <div className="lg:border-l lg:pl-6 flex flex-col justify-between items-end">
                        <div className="text-right mb-4">
                          <div className="text-3xl font-bold text-[#C22126]">₹{bus.price}</div>
                          <div className="text-sm text-gray-500">{bus.seatsAvailable} seats left</div>
                        </div>
                        <Button
                          onClick={() => navigate(`/seat-selection/${bus.id}?from=${from}&to=${to}&date=${date}`)}
                          className="w-full lg:w-auto bg-[#C22126] hover:bg-[#551615] text-white px-8"
                        >
                          Select Seats
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredBuses.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="text-gray-400 mb-4">
                      <Filter className="h-16 w-16 mx-auto" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No buses found</h3>
                    <p className="text-gray-600">Try adjusting your filters to see more results</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusList;