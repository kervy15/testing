import React from 'react';
import { motion } from 'motion/react';
import { Program } from '../types';
import * as Icons from 'lucide-react';

interface Props {
  program: Program;
  key?: string | number;
}

export default function ProgramCard({ program }: Props) {
  // Dynamic icon selection
  const IconComponent = (Icons as any)[program.icon] || Icons.Book;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all group"
    >
      <div className="w-16 h-16 bg-[#0047AB]/5 rounded-2xl flex items-center justify-center mb-6 text-[#0047AB] group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
        <IconComponent size={32} />
      </div>
      
      <div className="mb-4">
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
          program.level === 'SHS' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
        }`}>
          {program.level}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-4 h-16 line-clamp-2">
        {program.title}
      </h3>
      
      <p className="text-gray-600 mb-6 line-clamp-3">
        {program.description}
      </p>

      <div className="space-y-3 pt-6 border-t border-gray-50">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Career Paths</p>
        <div className="flex flex-wrap gap-2">
          {program.careers.map((career) => (
            <span key={career} className="text-xs bg-gray-50 px-3 py-1.5 rounded-lg text-gray-700 font-medium">
              {career}
            </span>
          ))}
        </div>
      </div>

      <button className="mt-8 w-full py-4 rounded-xl border-2 border-[#0047AB] text-[#0047AB] font-bold hover:bg-[#0047AB] hover:text-white transition-colors flex items-center justify-center gap-2">
        View Career Roadmap
        <Icons.ChevronRight size={18} />
      </button>
    </motion.div>
  );
}
