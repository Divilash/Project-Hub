
import React, { useState } from 'react';
import { Mail, MessageSquare, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: "Is this service legal for my university project?",
    answer: "Yes. We provide educational mentorship, guidance, and development support. We do not promote academic dishonesty. Our goal is to help you understand your project so you can explain and defend it yourself."
  },
  {
    question: "How do I get started with a mentor?",
    answer: "Simply browse our ideas or submit a request via our 'Request Help' form. Our team will review your needs and match you with a suitable technical expert within 24 hours."
  },
  {
    question: "Do you provide the full source code?",
    answer: "Depending on the service tier, we either provide a foundational codebase to get you started, or we build parts of the system collaboratively with you so you understand every line."
  },
  {
    question: "What if I'm on a very tight budget?",
    answer: "We offer 'Mini' project ideas for free and have low-cost debugging sessions. We strive to keep our services accessible to students worldwide."
  }
];

const ContactPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info & Form */}
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Get in Touch</h1>
            <p className="text-lg text-gray-600 mb-10">
              Have questions about our mentorship or a specific project idea? Our team is here to help.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email Us</h4>
                  <p className="text-gray-600">support@studentprojecthub.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Live Chat</h4>
                  <p className="text-gray-600">Available Mon-Fri, 9am - 6pm EST</p>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <textarea 
                rows={4} 
                placeholder="How can we help you?" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              ></textarea>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>

          {/* FAQ Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, idx) => (
                <div 
                  key={idx} 
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-200 transition-colors"
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="font-bold text-gray-900">{item.question}</span>
                    {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-gray-600 border-t border-gray-100 pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 bg-gray-50 rounded-3xl border border-gray-100">
              <h4 className="font-bold mb-2">Can't find what you're looking for?</h4>
              <p className="text-gray-500 text-sm">
                If your question isn't answered here, don't hesitate to reach out to our team via the contact form. We're happy to chat!
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
