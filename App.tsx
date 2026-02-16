
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, BookOpen, Briefcase, HelpCircle, 
  Info, Mail, Shield, Menu, X, ArrowRight, 
  ChevronRight, Filter, Search, Sparkles,
  Github, Twitter, Linkedin
} from 'lucide-react';

import HomePage from './pages/HomePage';
import ProjectIdeasPage from './pages/ProjectIdeasPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import ServicesPage from './pages/ServicesPage';
import RequestPage from './pages/RequestPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Ideas', path: '/ideas', icon: BookOpen },
    { name: 'Services', path: '/services', icon: Briefcase },
    { name: 'Request Help', path: '/request', icon: HelpCircle },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                ProjHub
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === item.path ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/request"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm"
            >
              Get Guidance
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 text-gray-600 hover:text-blue-600 block px-3 py-3 rounded-md text-base font-medium"
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </Link>
            ))}
            <Link
              to="/request"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-blue-600 text-white block px-3 py-3 rounded-md text-base font-semibold"
            >
              Get Guidance
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Sparkles className="text-blue-600" size={24} />
              <span className="text-xl font-bold">ProjHub</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering students to build world-class portfolios through ethical mentorship and practical project ideas.
            </p>
            <div className="flex space-x-4 mt-6">
              <Github size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Twitter size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Linkedin size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/ideas" className="hover:text-blue-600">Project Ideas</Link></li>
              <li><Link to="/services" className="hover:text-blue-600">Services</Link></li>
              <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Learning Roadmap</a></li>
              <li><a href="#" className="hover:text-blue-600">Best Practices</a></li>
              <li><a href="#" className="hover:text-blue-600">Tech Blogs</a></li>
              <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/legal/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-blue-600">Terms & Conditions</Link></li>
              <li><Link to="/legal/disclaimer" className="hover:text-blue-600">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">© 2024 Student Project Hub. All rights reserved.</p>
          <p className="text-xs text-gray-400 mt-4 md:mt-0 max-w-sm text-center md:text-right">
            Disclaimer: This platform provides educational guidance and development support. We do not promote academic dishonesty.
          </p>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ideas" element={<ProjectIdeasPage />} />
            <Route path="/project/:id" element={<ProjectDetailsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/request" element={<RequestPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal/:section" element={<LegalPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
