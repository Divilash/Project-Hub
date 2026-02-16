
import React, { useState } from 'react';
import { 
  Send, User, Mail, School, 
  HelpCircle, Calendar, IndianRupee, 
  FileText, CheckCircle
} from 'lucide-react';

const RequestPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    projectType: 'Web Development',
    deadline: '',
    budgetRange: '₹2,500 - ₹10,000 (Standard Mentorship)',
    helpType: 'Mentorship',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create FormData object for Web3Forms
      const formDataObj = new FormData();
      formDataObj.append('access_key', '0033c13d-76a8-4b1e-9493-7cb356dd19d6'); // You'll need to replace this
      formDataObj.append('subject', `New Project Request from ${formData.name}`);
      formDataObj.append('from_name', 'ProjHub - Student Project Platform');
      formDataObj.append('name', formData.name);
      formDataObj.append('email', formData.email);
      formDataObj.append('college', formData.college);
      formDataObj.append('project_type', formData.projectType);
      formDataObj.append('deadline', formData.deadline);
      formDataObj.append('budget', formData.budgetRange);
      formDataObj.append('help_type', formData.helpType);
      formDataObj.append('description', formData.description);
      formDataObj.append('to_email', 'sriramdivilash@gmail.com');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataObj
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        alert('Failed to send request. Please try again or email us directly.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send request. Please try again or email us directly at sriramdivilash@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Request Received!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Thanks for reaching out, {formData.name}! Our team will review your request and get back to you within 24 hours via email.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Request Project Help</h1>
          <p className="text-lg text-gray-600">
            Tell us about your project or the help you need. We'll match you with a professional mentor.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Personal Info */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <User size={16} className="mr-2 text-blue-500" /> Full Name
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <Mail size={16} className="mr-2 text-blue-500" /> Email Address
                    </label>
                    <input 
                      required
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <School size={16} className="mr-2 text-blue-500" /> College / University
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Tech University"
                      value={formData.college}
                      onChange={(e) => setFormData({...formData, college: e.target.value})}
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <HelpCircle size={16} className="mr-2 text-blue-500" /> Project Domain
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      value={formData.projectType}
                      onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                    >
                      <option>Web Development</option>
                      <option>AI / Machine Learning</option>
                      <option>Cybersecurity</option>
                      <option>Mobile App (Android/iOS)</option>
                      <option>Blockchain</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <Calendar size={16} className="mr-2 text-blue-500" /> Targeted Deadline
                    </label>
                    <input 
                      required
                      type="date" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      value={formData.deadline}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <IndianRupee size={16} className="mr-2 text-blue-500" /> Budget Range
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({...formData, budgetRange: e.target.value})}
                    >
                      <option>₹500 - ₹2,500 (Basic Guidance / Debugging)</option>
                      <option>₹2,500 - ₹10,000 (Standard Mentorship)</option>
                      <option>₹10,000 - ₹25,000 (Full Project Implementation)</option>
                      <option>Above ₹25,000 (Custom Enterprise / Advanced Dev)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Help Type & Description */}
              <div className="space-y-6">
                 <div>
                    <label className="block text-sm font-bold text-gray-700 mb-4">Type of Help Needed</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['Guidance', 'Mentorship', 'Custom Development'].map((type) => (
                        <label 
                          key={type} 
                          className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.helpType === type 
                            ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold' 
                            : 'border-gray-100 hover:border-gray-200 text-gray-600'
                          }`}
                        >
                          <input 
                            type="radio" 
                            className="hidden" 
                            name="helpType"
                            checked={formData.helpType === type}
                            onChange={() => setFormData({...formData, helpType: type as any})}
                          />
                          {type}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                      <FileText size={16} className="mr-2 text-blue-500" /> Detailed Description
                    </label>
                    <textarea 
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      placeholder="Describe your project, features, and exactly what part you are struggling with..."
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    ></textarea>
                  </div>
              </div>

              <div className="pt-6">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Submit Request'}
                  {!loading && <Send size={20} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>
                <p className="text-center text-gray-400 text-xs mt-4">
                  By submitting, you agree to our terms. We will never share your email with 3rd parties.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestPage;
