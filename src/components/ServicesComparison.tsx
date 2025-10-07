import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Check } from 'lucide-react';

interface ParkingOption {
  id: string;
  name: string;
  description: string;
  base_price_per_day: number;
  features: string[];
  capacity: number;
}

export default function ServicesComparison() {
  const [options, setOptions] = useState<ParkingOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParkingOptions();
  }, []);

  const fetchParkingOptions = async () => {
    try {
      const { data, error } = await supabase
        .from('parking_options')
        .select('*')
        .eq('is_available', true)
        .order('base_price_per_day');

      if (error) throw error;
      setOptions(data || []);
    } catch (error) {
      console.error('Error fetching parking options:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse text-gray-400">Loading parking options...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Parking Options & Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect parking solution for your needs. All options
            include our complimentary shuttle service and 24/7 security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map((option, index) => {
            const isPopular = index === 1;
            const isPremium = index === options.length - 1;

            return (
              <div
                key={option.id}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all ${
                  isPopular ? 'ring-2 ring-blue-500 transform scale-105' : ''
                } ${isPremium ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white' : ''}`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <h3
                    className={`text-2xl font-bold mb-2 ${isPremium ? 'text-white' : 'text-gray-900'}`}
                  >
                    {option.name}
                  </h3>
                  <p
                    className={`text-sm mb-6 ${isPremium ? 'text-gray-300' : 'text-gray-600'}`}
                  >
                    {option.description}
                  </p>

                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span
                        className={`text-5xl font-bold ${isPremium ? 'text-white' : 'text-gray-900'}`}
                      >
                        ${option.base_price_per_day.toFixed(2)}
                      </span>
                      <span
                        className={`ml-2 ${isPremium ? 'text-gray-400' : 'text-gray-600'}`}
                      >
                        /day
                      </span>
                    </div>
                    <p
                      className={`text-sm mt-2 ${isPremium ? 'text-gray-400' : 'text-gray-500'}`}
                    >
                      Volume discounts available
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {option.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <Check
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            isPremium ? 'text-green-400' : 'text-green-500'
                          }`}
                        />
                        <span
                          className={`ml-3 text-sm ${isPremium ? 'text-gray-300' : 'text-gray-600'}`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      isPremium
                        ? 'bg-white text-gray-900 hover:bg-gray-100'
                        : isPopular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    Select Plan
                  </button>

                  <p
                    className={`text-xs text-center mt-4 ${isPremium ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {option.capacity}+ spaces available
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Volume Discounts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">10%</div>
              <div className="text-gray-700 font-medium">3-6 Days</div>
              <div className="text-sm text-gray-600 mt-1">Short trips</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">15%</div>
              <div className="text-gray-700 font-medium">7-13 Days</div>
              <div className="text-sm text-gray-600 mt-1">Week-long stays</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">20%</div>
              <div className="text-gray-700 font-medium">14+ Days</div>
              <div className="text-sm text-gray-600 mt-1">Extended parking</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
