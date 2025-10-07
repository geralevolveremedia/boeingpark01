import { Calendar, Car, Bus, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      title: 'Book Online',
      description:
        'Reserve your parking spot in advance with our easy online booking system. Choose your dates, parking type, and any additional services.',
      details: ['Instant confirmation', 'Flexible cancellation', 'Best price guarantee'],
    },
    {
      icon: Car,
      title: 'Drop Off Your Car',
      description:
        'Drive to our secure facility and hand your keys to our professional valet team. We handle everything from there.',
      details: ['Express check-in', 'Vehicle inspection', 'Key drop-off'],
    },
    {
      icon: Bus,
      title: 'Free Shuttle to Terminal',
      description:
        'Hop on our complimentary shuttle service running every 15 minutes. Arrive at your terminal refreshed and on time.',
      details: ['15-minute frequency', 'All terminals served', 'Climate controlled'],
    },
    {
      icon: ArrowRight,
      title: 'Return & Collect',
      description:
        'Text us when you land, and we will have your car ready at the pickup area. Quick, efficient, and hassle-free.',
      details: ['Text notification', 'Car brought to you', 'Fast checkout'],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A seamless parking experience from start to finish. Four simple
            steps to worry-free travel.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow border border-gray-100 h-full">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-6">
                        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                          <IconComponent className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-lg shadow-md border-2 border-blue-600">
                          {index + 1}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 mb-6">{step.description}</p>

                      <div className="space-y-2 w-full">
                        {step.details.map((detail, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-center text-sm text-gray-600 bg-gray-50 rounded-lg py-2 px-4"
                          >
                            <svg
                              className="w-4 h-4 text-green-500 mr-2 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-8 h-8 text-blue-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Help? We're Here 24/7
            </h3>
            <p className="text-gray-700 mb-6">
              Our customer service team is available around the clock to assist
              with bookings, answer questions, or handle any special requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:1-800-BOEING"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Call: 1-800-BOEING
              </a>
              <a
                href="mailto:help@boeingpark.com"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors border border-blue-200"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
