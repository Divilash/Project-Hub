
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Bug, Layout, Code, CheckCircle2, 
  ArrowRight, ShieldAlert, Sparkles 
} from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: { [key: string]: any } = {
  Users, Bug, Layout, Code
};

const ServicesPage = () => {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Professional Guidance for Ambitious Students</h1>
          <p className="text-lg text-gray-600">
            We provide the technical expertise and personalized support you need to build impressive projects 
            and truly understand the code you write.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div key={service.id} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-lg">{service.description}</p>
                
                <div className="space-y-3 mb-8">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-500 mr-3" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-200">
                  <span className="text-blue-600 font-bold mb-4 sm:mb-0">
                    Est. {service.priceRange}
                  </span>
                  <Link 
                    to="/request" 
                    className="flex items-center text-gray-900 font-bold hover:text-blue-600 transition-colors"
                  >
                    Inquire Details <ArrowRight size={20} className="ml-2" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ethical Commitment Box */}
        <div className="bg-blue-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 w-24 h-24 bg-blue-800 rounded-full flex items-center justify-center">
              <ShieldAlert size={48} className="text-blue-300" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Ethical Commitment</h2>
              <p className="text-blue-100 text-lg leading-relaxed max-w-4xl">
                ProjHub is an educational platform, not an academic shortcut. We provide guidance, architectural support, 
                and collaborative development to help you learn. We strictly do not support academic dishonesty 
                or "pay-for-grades" services. Our goal is to make you a better developer.
              </p>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-blue-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20"></div>
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-6">Need a custom plan?</h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            If you have a unique project or need specific help that isn't listed here, reach out to us and we'll create a tailored mentorship path for you.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
