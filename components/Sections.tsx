import React from 'react';
import { Search, MapPin, Clock, Briefcase, CheckCircle, ArrowRight } from 'lucide-react';
import { Job, JobCategory } from '../types';
import { HERO_TEXT } from '../constants';

export const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-med-blue-900 py-20 lg:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/medical2/1920/1080"
          alt="Pflegepersonal im Gespräch"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-med-blue-900 via-med-blue-900/90 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {HERO_TEXT.title}
          </h1>
          <p className="text-lg md:text-xl text-med-blue-50 mb-8 leading-relaxed">
            {HERO_TEXT.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#/jobs"
              className="inline-flex justify-center items-center bg-med-teal-600 hover:bg-med-teal-500 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              {HERO_TEXT.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="#/arbeitgeber"
              className="inline-flex justify-center items-center bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-semibold py-4 px-8 rounded-lg transition-all"
            >
              Für Arbeitgeber
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-6 group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 
            ${job.category === JobCategory.NURSING ? 'bg-blue-100 text-blue-800' : 
              job.category === JobCategory.ELDERLY_CARE ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
            {job.category}
          </span>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-med-teal-600 transition-colors">
            {job.title}
          </h3>
          <p className="text-med-blue-800 font-medium mt-1">{job.employer}</p>
        </div>
        {job.isFeatured && (
          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-bold uppercase tracking-wide">
            Top Job
          </span>
        )}
      </div>
      
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          {job.location}
        </div>
        <div className="flex items-center">
          <Briefcase className="h-4 w-4 mr-1" />
          {job.type}
        </div>
        {job.salaryRange && (
          <div className="flex items-center font-medium text-gray-700">
             💶 {job.salaryRange}
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm mb-6 line-clamp-2">
        {job.description}
      </p>

      <button className="w-full mt-auto bg-gray-50 hover:bg-med-teal-50 text-med-teal-700 font-semibold py-2 px-4 rounded-lg border border-gray-200 hover:border-med-teal-200 transition-all flex justify-center items-center">
        Details ansehen
      </button>
    </div>
  );
};

export const SearchBar: React.FC = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg -mt-10 relative z-20 max-w-4xl mx-auto border border-gray-100">
      <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Beruf, Titel oder Firma"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-med-teal-500 focus:border-transparent"
          />
        </div>
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Stadt oder PLZ"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-med-teal-500 focus:border-transparent"
          />
        </div>
        <button className="bg-med-teal-600 hover:bg-med-teal-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
          Suchen
        </button>
      </form>
    </div>
  );
};

export const ContentBlock: React.FC<{ title: string, content: string, reverse?: boolean, imageSeed: number }> = ({ title, content, reverse, imageSeed }) => {
  // Simple markdown-like parser for the demo content
  const renderContent = (text: string) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) return <h3 key={idx} className="text-2xl font-bold text-med-blue-900 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      if (line.startsWith('#### ')) return <h4 key={idx} className="text-xl font-semibold text-med-teal-700 mt-5 mb-2">{line.replace('#### ', '')}</h4>;
      if (line.startsWith('* ')) return <li key={idx} className="ml-4 list-disc text-gray-700 mb-1 pl-2">{line.replace('* ', '')}</li>;
      if (line.startsWith('1. ')) return <li key={idx} className="ml-4 list-decimal text-gray-700 mb-1 pl-2">{line.replace('1. ', '')}</li>;
      if (line.trim() === '') return <br key={idx} />;
      
      // Bold handling
      const parts = line.split('**');
      if (parts.length > 1) {
        return (
          <p key={idx} className="text-gray-700 leading-relaxed mb-4">
            {parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-gray-900">{part}</strong> : part)}
          </p>
        );
      }
      return <p key={idx} className="text-gray-700 leading-relaxed mb-4">{line}</p>;
    });
  };

  return (
    <div className="py-16">
      <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
        <div className="lg:w-1/2">
          <div className="prose prose-lg text-gray-700 max-w-none">
             {renderContent(content)}
          </div>
        </div>
        <div className="lg:w-1/2 w-full">
           <img 
             src={`https://picsum.photos/seed/${imageSeed}/800/600`} 
             alt="Gesundheitswesen Illustration" 
             className="rounded-2xl shadow-xl w-full object-cover h-[400px]"
           />
        </div>
      </div>
    </div>
  );
};