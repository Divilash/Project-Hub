
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Filter, Search, Clock, Briefcase, 
  ChevronRight, Layout, Code, Cpu 
} from 'lucide-react';
import { PROJECT_IDEAS } from '../constants';
import { Difficulty, Domain } from '../types';

const ProjectIdeasPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  const filteredProjects = useMemo(() => {
    return PROJECT_IDEAS.filter((project) => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           project.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDifficulty = selectedDifficulty === 'All' || project.difficulty === selectedDifficulty;
      
      // Since techStack is an array, we check if any item includes domain or if the description mentions it
      const matchesDomain = selectedDomain === 'All' || 
                           project.techStack.some(t => t.toLowerCase().includes(selectedDomain.toLowerCase())) ||
                           project.fullDescription.toLowerCase().includes(selectedDomain.toLowerCase());
      
      return matchesSearch && matchesDifficulty && matchesDomain;
    });
  }, [searchTerm, selectedDifficulty, selectedDomain]);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Project Ideas Library</h1>
          <p className="text-gray-600 max-w-2xl">
            Choose from a wide variety of projects across various tech stacks. Each project is designed to help you gain specific skills.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search projects by name or technology..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white cursor-pointer"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="All">All Difficulties</option>
                {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white cursor-pointer"
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
              >
                <option value="All">All Domains</option>
                <option value="Web">Web Dev</option>
                <option value="AI">AI/ML</option>
                <option value="Mobile">Mobile Dev</option>
                <option value="Security">Cybersecurity</option>
                <option value="DevOps">Cloud/DevOps</option>
                <option value="IoT">IoT/Embedded</option>
                <option value="Data">Data Science</option>
                <option value="Blockchain">Blockchain</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link 
                key={project.id} 
                to={`/project/${project.id}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col h-full"
              >
                <div className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      project.difficulty === Difficulty.Mini ? 'bg-green-100 text-green-700' :
                      project.difficulty === Difficulty.Intermediate ? 'bg-blue-100 text-blue-700' :
                      project.difficulty === Difficulty.Advanced ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {project.difficulty}
                    </span>
                    <div className="flex items-center text-gray-400 text-xs">
                      <Clock size={14} className="mr-1" />
                      {project.timeToComplete}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3">{project.shortDescription}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map(tech => (
                      <span key={tech} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between group-hover:bg-blue-50 transition-colors">
                  <div className="flex items-center text-xs text-gray-500">
                    <Briefcase size={14} className="mr-1 text-blue-500" />
                    <span>Resume Value: High</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No projects found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedDifficulty('All'); setSelectedDomain('All'); }}
              className="mt-6 text-blue-600 font-bold"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectIdeasPage;
