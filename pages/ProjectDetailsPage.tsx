
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Target, Code, CheckCircle2, 
  Map, Lightbulb, Briefcase, ChevronRight,
  CircleDot
} from 'lucide-react';
import { PROJECT_IDEAS } from '../constants';

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECT_IDEAS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/ideas" className="text-blue-600 font-semibold">Back to Ideas</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-blue-600 mb-8 font-medium transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to list
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-10">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                 <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                  {project.difficulty}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock size={16} className="mr-1.5" />
                  {project.timeToComplete}
                </div>
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-6">{project.title}</h1>
              <p className="text-xl text-gray-600 leading-relaxed italic">"{project.shortDescription}"</p>
            </div>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Target size={24} className="mr-3 text-blue-600" />
                Problem Statement
              </h2>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <p className="text-gray-700 leading-relaxed">{project.problemStatement}</p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Lightbulb size={24} className="mr-3 text-blue-600" />
                Real-World Use Case
              </h2>
              <p className="text-gray-700 leading-relaxed">{project.useCase}</p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Code size={24} className="mr-3 text-blue-600" />
                Core Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                    <CheckCircle2 size={20} className="text-green-500 mr-3 mt-0.5 shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center">
                <Map size={24} className="mr-3 text-blue-600" />
                High-Level Roadmap
              </h2>
              <div className="relative pl-8 border-l-2 border-dashed border-blue-100 ml-5 space-y-12">
                {project.roadmap.map((step, idx) => (
                  <div key={idx} className="relative group">
                    {/* Circle Indicator */}
                    <div className="absolute -left-[43px] top-0 w-10 h-10 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center font-bold text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all z-10">
                      {idx + 1}
                    </div>
                    
                    {/* Step Content */}
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group-hover:border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-gray-800 flex items-center">
                          <CircleDot size={18} className="mr-2 text-blue-500 opacity-60" />
                          {step}
                        </h4>
                        <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Phase {idx + 1} focus: Setting up the core architectural foundations and implementing the fundamental logic for {step.toLowerCase()}.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold mb-6">Project Metadata</h3>
              
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <span key={tech} className="bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Resume Impact</p>
                  <div className="flex items-center text-gray-800">
                    <Briefcase size={20} className="mr-2 text-blue-500" />
                    <span className="font-semibold">{project.resumeValue}</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Learning Outcomes</p>
                  <ul className="space-y-2">
                    {project.learningOutcomes.map((outcome, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <CheckCircle2 size={14} className="mr-2 mt-1 text-blue-400 shrink-0" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t pt-8">
                <h4 className="font-bold mb-4">Need Guidance?</h4>
                <p className="text-sm text-gray-500 mb-6">
                  Build this project with a dedicated mentor who will walk you through the architecture, logic, and deployment.
                </p>
                <Link
                  to="/request"
                  className="w-full bg-blue-600 text-white block text-center py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Request Mentorship
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
