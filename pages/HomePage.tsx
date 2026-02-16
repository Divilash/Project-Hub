
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, BookOpen, Search, Target, 
  Lightbulb, ShieldCheck, Rocket, Code,
  Cpu, Database, Smartphone, Globe, Shield,
  ChevronRight
} from 'lucide-react';
import { PROJECT_IDEAS } from '../constants';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wider uppercase mb-4">
              Build Your Future, Today
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
              Project Ideas, Guidance & <span className="text-blue-600">Mentorship</span> for Students
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Stop searching for generic ideas. Get curated projects, technical roadmaps, and 
              professional guidance to build a portfolio that stands out.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/ideas"
                className="flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl group"
              >
                Explore Project Ideas
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/request"
                className="flex items-center justify-center bg-white text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                Request Guidance
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How ProjHub Works</h2>
            <p className="text-gray-600">We bridge the gap between academic theory and industry reality.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Discover</h3>
              <p className="text-gray-600">Browse a wide range of project ideas across different domains and difficulties.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Choose & Learn</h3>
              <p className="text-gray-600">Select a project that fits your skills. View roadmaps, features, and tech stacks.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Build & Succeed</h3>
              <p className="text-gray-600">Build the project yourself or request professional mentorship to help you finish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Explore Categories</h2>
              <p className="text-gray-600">Diverse domains to fuel your learning journey.</p>
            </div>
            <Link to="/ideas" className="mt-4 md:mt-0 text-blue-600 font-semibold flex items-center hover:underline">
              View All Ideas <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              { icon: Globe, name: 'Web Dev' },
              { icon: Cpu, name: 'AI / ML' },
              { icon: Shield, name: 'Cybersecurity' },
              { icon: Smartphone, name: 'Mobile' },
              { icon: Database, name: 'Data Science' },
              { icon: Code, name: 'Blockchain' },
            ].map((cat, idx) => (
              <div key={idx} className="bg-gray-50 hover:bg-white hover:shadow-md transition-all p-6 rounded-2xl text-center border border-transparent hover:border-gray-200 cursor-pointer">
                <cat.icon className="mx-auto mb-3 text-gray-700" size={32} />
                <span className="font-semibold text-gray-800 text-sm">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-gray-900 text-white rounded-3xl mx-4 lg:mx-8 mb-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose ProjHub?</h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mr-4 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Ethical Guidance</h4>
                    <p className="text-gray-400">We don't sell projects for cheating. We provide the mentorship you need to understand and build them.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mr-4 shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Practical Skill Building</h4>
                    <p className="text-gray-400">Our projects are designed to mirror real-world industry problems, adding massive value to your resume.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mr-4 shrink-0">
                    <Lightbulb size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Mentorship from Pros</h4>
                    <p className="text-gray-400">Connect with senior developers who have been in your shoes and can guide you past roadblocks.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src="/Image.png"
                alt="Student mentorship and learning" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-2xl hidden md:block">
                <p className="text-2xl font-bold">100+</p>
                <p className="text-sm opacity-80">Project Ideas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Ready to build something amazing?</h2>
          <p className="text-gray-600 mb-10 text-lg">
            Join hundreds of students who are turning their academic requirements into career-defining projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link
                to="/ideas"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
              >
                Browse Projects
              </Link>
              <Link
                to="/request"
                className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all"
              >
                Request Help Now
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
