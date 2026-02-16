
import React from 'react';
import { useParams } from 'react-router-dom';
import { Shield, FileText, AlertCircle } from 'lucide-react';

const LegalPage = () => {
  const { section } = useParams();

  const renderContent = () => {
    switch(section) {
      case 'disclaimer':
        return (
          <div className="prose max-w-none">
            <div className="flex items-center mb-8 text-orange-600">
              <AlertCircle size={40} className="mr-4" />
              <h1 className="text-4xl font-extrabold m-0 text-gray-900 uppercase">Disclaimer</h1>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-8 rounded-r-2xl mb-12">
              <p className="text-xl font-bold text-orange-800 m-0">
                “This platform provides educational guidance and development support. Students are responsible for understanding and presenting their work. We do not promote academic dishonesty.”
              </p>
            </div>
            <section className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Student Project Hub (ProjHub) is an educational service designed to assist students in developing 
                their technical skills through project-based learning.
              </p>
              <h3 className="text-xl font-bold text-gray-900">1. Educational Intent</h3>
              <p>
                All project ideas, roadmaps, and code provided are intended for learning and demonstration purposes only. 
                They are not intended to be submitted as a student's original work where prohibited by institutional policy.
              </p>
              <h3 className="text-xl font-bold text-gray-900">2. No Guarantee of Grades</h3>
              <p>
                We provide tools and mentorship to improve your understanding. We make no guarantees regarding academic 
                grades, project approval, or institutional acceptance.
              </p>
              <h3 className="text-xl font-bold text-gray-900">3. Student Responsibility</h3>
              <p>
                The student is solely responsible for verifying that the use of our services complies with their 
                institution's code of conduct. We encourage all students to fully understand any code they work on 
                with our mentors.
              </p>
            </section>
          </div>
        );
      case 'privacy':
        return (
          <div className="prose max-w-none">
            <div className="flex items-center mb-8 text-blue-600">
              <Shield size={40} className="mr-4" />
              <h1 className="text-4xl font-extrabold m-0 text-gray-900">Privacy Policy</h1>
            </div>
            <section className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>Your privacy is important to us. This policy explains how we collect and use your data.</p>
              <h3 className="text-xl font-bold text-gray-900">Data Collection</h3>
              <p>We collect your name, email, and college information only when you submit a request for guidance.</p>
              <h3 className="text-xl font-bold text-gray-900">Data Usage</h3>
              <p>Your data is used solely to provide the services requested. We do not sell or share your information with 3rd-party advertisers.</p>
              <h3 className="text-xl font-bold text-gray-900">Security</h3>
              <p>We implement industry-standard security measures to protect your personal information.</p>
            </section>
          </div>
        );
      case 'terms':
        return (
          <div className="prose max-w-none">
            <div className="flex items-center mb-8 text-green-600">
              <FileText size={40} className="mr-4" />
              <h1 className="text-4xl font-extrabold m-0 text-gray-900">Terms & Conditions</h1>
            </div>
            <section className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>By using Student Project Hub, you agree to the following terms.</p>
              <h3 className="text-xl font-bold text-gray-900">Use of Service</h3>
              <p>You agree to use our services ethically and in accordance with your university's policies.</p>
              <h3 className="text-xl font-bold text-gray-900">Payments</h3>
              <p>Payments for mentorship sessions are non-refundable once the session has occurred.</p>
              <h3 className="text-xl font-bold text-gray-900">Intellectual Property</h3>
              <p>Code provided as part of a custom build is yours to use for educational purposes, but we retain the right to the underlying instructional methodology.</p>
            </section>
          </div>
        );
      default:
        return <div>Section not found.</div>;
    }
  };

  return (
    <div className="bg-white py-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default LegalPage;
