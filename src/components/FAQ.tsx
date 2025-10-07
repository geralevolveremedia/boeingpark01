import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How do I drop off my car?',
      answer:
        'Simply drive to our main entrance where our valet team will greet you. After a quick vehicle inspection and key handoff, you will receive a receipt. Our shuttle will then take you directly to your terminal. The entire process takes less than 5 minutes.',
    },
    {
      question: 'How often does the shuttle run?',
      answer:
        'Our complimentary shuttle service runs every 15 minutes to all airport terminals, 24 hours a day. During peak hours (5 AM - 10 AM and 4 PM - 8 PM), we increase frequency to every 10 minutes. Travel time to terminals is approximately 8-12 minutes.',
    },
    {
      question: 'What if my flight is delayed or I return early?',
      answer:
        'No problem! Your parking reservation is flexible. If you return early, you will only be charged for the actual days parked. For delays, simply text us your new arrival time and we will adjust your pickup accordingly at no extra charge for the same day.',
    },
    {
      question: 'Is my car insured while parked?',
      answer:
        'Yes, absolutely. Every vehicle parked at BoeingPark is covered by our comprehensive insurance policy with no deductible. This coverage is included in your parking rate at no additional cost. We also conduct pre and post-parking inspections for your peace of mind.',
    },
    {
      question: 'Can I cancel or modify my reservation?',
      answer:
        'Yes, you can cancel or modify your reservation up to 24 hours before your start date for a full refund. Cancellations made within 24 hours of arrival are subject to a one-day parking fee. You can manage your booking using your confirmation email.',
    },
    {
      question: 'What happens when I return from my trip?',
      answer:
        'When your flight lands, simply text or call the number on your receipt with your location. We will bring your car to the designated pickup area within 10-15 minutes. Your keys and vehicle will be ready, and you can be on your way quickly.',
    },
    {
      question: 'Do you offer long-term parking discounts?',
      answer:
        'Yes! We offer automatic volume discounts: 10% off for 3-6 days, 15% off for 7-13 days, and 20% off for 14+ days. These discounts are automatically applied at checkout. We also offer monthly parking memberships with additional savings.',
    },
    {
      question: 'Is the facility secure?',
      answer:
        'Security is our top priority. Our facility features 24/7 CCTV monitoring, security patrols every 30 minutes, gated access with electronic key cards, motion sensors, and well-lit areas throughout. We have never had a vehicle theft or major damage incident in our history.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, Mastercard, American Express, Discover), debit cards, and digital payment methods including Apple Pay and Google Pay. Payment is processed securely at the time of booking. We do not accept cash.',
    },
    {
      question: 'Can I access my car during my trip?',
      answer:
        'Yes, if you need to access your vehicle during your parking period, simply call us at least 2 hours in advance. We will have your car ready at the lobby. There is no additional charge for this service, though it is subject to staff availability.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about parking at BoeingPark
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still Have Questions?
          </h3>
          <p className="text-gray-700 mb-6">
            Our customer service team is here to help 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:1-800-BOEING"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              Call: 1-800-BOEING
            </a>
            <a
              href="mailto:support@boeingpark.com"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors border border-blue-200 inline-flex items-center justify-center"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
