import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Calendar, Car, Phone, Mail, User, Plane, MessageSquare } from 'lucide-react';

interface ParkingOption {
  id: string;
  name: string;
  base_price_per_day: number;
}

interface AdditionalService {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface PricingRule {
  min_days: number;
  max_days: number | null;
  discount_percentage: number;
}

export default function BookingSystem() {
  const [parkingOptions, setParkingOptions] = useState<ParkingOption[]>([]);
  const [additionalServices, setAdditionalServices] = useState<AdditionalService[]>([]);
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  const [formData, setFormData] = useState({
    parkingOptionId: '',
    startDate: '',
    endDate: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    vehicleMake: '',
    vehicleModel: '',
    vehiclePlate: '',
    flightNumber: '',
    specialRequests: '',
    selectedServices: [] as string[],
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [optionsRes, servicesRes, rulesRes] = await Promise.all([
        supabase.from('parking_options').select('id, name, base_price_per_day').eq('is_available', true),
        supabase.from('additional_services').select('*').eq('is_available', true),
        supabase.from('pricing_rules').select('min_days, max_days, discount_percentage').eq('is_active', true),
      ]);

      if (optionsRes.data) setParkingOptions(optionsRes.data);
      if (servicesRes.data) setAdditionalServices(servicesRes.data);
      if (rulesRes.data) setPricingRules(rulesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const calculatePrice = () => {
    if (!formData.parkingOptionId || !formData.startDate || !formData.endDate) {
      return { basePrice: 0, discount: 0, servicesTotal: 0, finalPrice: 0, days: 0 };
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));

    const option = parkingOptions.find((o) => o.id === formData.parkingOptionId);
    if (!option) return { basePrice: 0, discount: 0, servicesTotal: 0, finalPrice: 0, days };

    const basePrice = option.base_price_per_day * days;

    const applicableRule = pricingRules.find(
      (rule) => days >= rule.min_days && (rule.max_days === null || days <= rule.max_days)
    );
    const discountPercentage = applicableRule ? applicableRule.discount_percentage : 0;
    const discount = basePrice * (discountPercentage / 100);

    const servicesTotal = formData.selectedServices.reduce((sum, serviceId) => {
      const service = additionalServices.find((s) => s.id === serviceId);
      return sum + (service?.price || 0);
    }, 0);

    const finalPrice = basePrice - discount + servicesTotal;

    return { basePrice, discount, servicesTotal, finalPrice, days };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const priceInfo = calculatePrice();

      const { data, error } = await supabase
        .from('bookings')
        .insert({
          customer_name: formData.customerName,
          customer_email: formData.customerEmail,
          customer_phone: formData.customerPhone,
          parking_option_id: formData.parkingOptionId,
          start_date: formData.startDate,
          end_date: formData.endDate,
          total_days: priceInfo.days,
          vehicle_make: formData.vehicleMake,
          vehicle_model: formData.vehicleModel,
          vehicle_plate: formData.vehiclePlate,
          flight_number: formData.flightNumber || null,
          additional_services: formData.selectedServices,
          total_price: priceInfo.finalPrice,
          status: 'confirmed',
          special_requests: formData.specialRequests || null,
        })
        .select('booking_reference')
        .single();

      if (error) throw error;

      setBookingReference(data.booking_reference);
      setSubmitted(true);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const priceInfo = calculatePrice();

  if (submitted) {
    return (
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <p className="text-sm text-gray-600 mb-2">Your Booking Reference</p>
              <p className="text-3xl font-bold text-blue-600">{bookingReference}</p>
            </div>
            <p className="text-gray-600 mb-8">
              A confirmation email has been sent to <strong>{formData.customerEmail}</strong> with all the details and directions.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  parkingOptionId: '',
                  startDate: '',
                  endDate: '',
                  customerName: '',
                  customerEmail: '',
                  customerPhone: '',
                  vehicleMake: '',
                  vehicleModel: '',
                  vehiclePlate: '',
                  flightNumber: '',
                  specialRequests: '',
                  selectedServices: [],
                });
              }}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Make Another Booking
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Reserve Your Spot</h2>
          <p className="text-xl text-gray-600">Secure parking in just a few minutes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Parking Type
                </label>
                <select
                  required
                  value={formData.parkingOptionId}
                  onChange={(e) => setFormData({ ...formData, parkingOptionId: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select parking type</option>
                  {parkingOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name} - ${option.base_price_per_day.toFixed(2)}/day
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    End Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <User className="inline w-4 h-4 mr-1" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Mail className="inline w-4 h-4 mr-1" />
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.customerEmail}
                        onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="inline w-4 h-4 mr-1" />
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.customerPhone}
                        onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Car className="inline w-4 h-4 mr-1" />
                      Make
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Toyota"
                      value={formData.vehicleMake}
                      onChange={(e) => setFormData({ ...formData, vehicleMake: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Model</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Camry"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">License Plate</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., ABC1234"
                      value={formData.vehiclePlate}
                      onChange={(e) => setFormData({ ...formData, vehiclePlate: e.target.value.toUpperCase() })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Plane className="inline w-4 h-4 mr-1" />
                    Flight Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., AA1234"
                    value={formData.flightNumber}
                    onChange={(e) => setFormData({ ...formData, flightNumber: e.target.value.toUpperCase() })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {additionalServices.length > 0 && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Services</h3>
                  <div className="space-y-3">
                    {additionalServices.map((service) => (
                      <label
                        key={service.id}
                        className="flex items-start p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={formData.selectedServices.includes(service.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({
                                ...formData,
                                selectedServices: [...formData.selectedServices, service.id],
                              });
                            } else {
                              setFormData({
                                ...formData,
                                selectedServices: formData.selectedServices.filter((id) => id !== service.id),
                              });
                            }
                          }}
                          className="mt-1 w-5 h-5 text-blue-600"
                        />
                        <div className="ml-3 flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-gray-900">{service.name}</p>
                              <p className="text-sm text-gray-600">{service.description}</p>
                            </div>
                            <span className="font-semibold text-blue-600">${service.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t pt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MessageSquare className="inline w-4 h-4 mr-1" />
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any special requests or instructions..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Price Summary</h3>
              <div className="space-y-4">
                {priceInfo.days > 0 && (
                  <>
                    <div className="flex justify-between text-gray-600">
                      <span>Parking ({priceInfo.days} days)</span>
                      <span>${priceInfo.basePrice.toFixed(2)}</span>
                    </div>
                    {priceInfo.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Volume Discount</span>
                        <span>-${priceInfo.discount.toFixed(2)}</span>
                      </div>
                    )}
                    {priceInfo.servicesTotal > 0 && (
                      <div className="flex justify-between text-gray-600">
                        <span>Additional Services</span>
                        <span>${priceInfo.servicesTotal.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-2xl font-bold text-gray-900">
                        <span>Total</span>
                        <span className="text-blue-600">${priceInfo.finalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
                {priceInfo.days === 0 && (
                  <p className="text-gray-500 text-sm text-center py-8">
                    Select dates and parking type to see pricing
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
