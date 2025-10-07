import { Shield, Award, Users, Clock } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description:
        'Your vehicle security is our top priority. We employ 24/7 CCTV surveillance, security patrols, and state-of-the-art access control systems.',
    },
    {
      icon: Award,
      title: 'Premium Service',
      description:
        'We set the standard for airport parking excellence with professional staff, immaculate facilities, and attention to every detail.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description:
        'Every decision we make is centered around your convenience and peace of mind. Your satisfaction drives everything we do.',
    },
    {
      icon: Clock,
      title: 'Always Available',
      description:
        'Open 24/7/365 with staff ready to assist. Whether your flight is at dawn or midnight, we are here for you.',
    },
  ];

  const features = [
    { label: 'Comprehensive Insurance', value: 'Full coverage on all vehicles' },
    { label: 'Licensed & Bonded', value: 'Fully certified operation' },
    { label: 'Gated Facility', value: 'Secure access control' },
    { label: 'Climate Monitoring', value: 'Temperature-controlled covered areas' },
    { label: 'Key Security', value: 'Encrypted key storage system' },
    { label: 'Vehicle Inspection', value: 'Pre & post-parking documentation' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About BoeingPark</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for premium airport parking since 2010
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="BoeingPark Facility"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Premium Parking, Exceptional Service
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Since opening our doors in 2010, BoeingPark has been the premier
              choice for travelers seeking reliable, secure, and convenient
              airport parking. We have served over 15,000 satisfied customers
              and parked more than 50,000 vehicles safely.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our state-of-the-art facility combines cutting-edge security
              technology with old-fashioned hospitality. Every member of our
              team is trained to provide exceptional service and ensure your
              vehicle receives the care it deserves.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Whether you are traveling for business or pleasure, for a weekend
              or a month, BoeingPark offers the perfect parking solution with
              transparent pricing and no hidden fees.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-8 text-center">
              Security & Safety Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mt-1">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{feature.label}</h4>
                    <p className="text-blue-100">{feature.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
