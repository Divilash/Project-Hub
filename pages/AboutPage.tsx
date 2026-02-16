
import React from 'react';
import { Target, Heart, Award, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-white">
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-8">Bridging the Academic Gap</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Student Project Hub was founded with a single mission: to empower students with 
            the practical skills they need to transition from "learning" to "building."
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We envision a world where every student has access to high-quality project ideas 
                and professional mentorship, regardless of their background or current skill level.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Academic projects shouldn't just be about meeting a deadline. They should be the 
                foundation of a strong portfolio and a springboard into a successful career in technology.
              </p>
            </div>
            <div className="bg-blue-100 h-80 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
              <img src="https://picsum.photos/seed/vision/800/600" className="w-full h-full object-cover" alt="Vision" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Goal-Oriented</h3>
              <p className="text-gray-500 text-sm">We focus on measurable outcomes and functional software.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Student-First</h3>
              <p className="text-gray-500 text-sm">Every service is designed specifically for a student's budget and learning pace.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Excellence</h3>
              <p className="text-gray-500 text-sm">We maintain high standards for code quality and architectural design.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Ethical</h3>
              <p className="text-gray-500 text-sm">We strictly follow academic integrity guidelines while promoting growth.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Our Philosophy on Academic Integrity</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            We believe that learning to code is like learning to play an instrument. You can't just 
            watch someone else do it—you have to practice. Our mentors are like instructors; 
            they'll guide your hands, explain the scales, and help you find your rhythm, 
            but you're the one playing the music.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
