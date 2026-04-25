import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523050335102-c3244b40f12c?auto=format&fit=crop&q=80&w=2000"
          alt="STI Campus Life"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
              </span>
              Enrollment for Academic Year 2026 is Now Open
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Be <span className="text-[#FFD700]">Future-Ready</span> with Real-Life Education.
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
              Join STI College Muñoz-EDSA and gain the skills, values, and industry experience needed to lead in a technology-driven world.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={() => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-[#FFD700] text-[#0047AB] px-10 py-5 rounded-xl font-black text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,215,0,0.3)] flex items-center justify-center gap-2 group"
              >
                Enroll Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => document.getElementById('tour')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-5 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Play size={16} fill="white" />
                </div>
                Start Virtual Tour
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6">
              {[
                { label: 'Employment Rate', value: '92%' },
                { label: 'Industry Partners', value: '250+' },
                { label: 'Years of Excellence', value: '30+' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000"
                alt="Student Success"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur shadow-xl rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
                    alt="Student"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-[#0047AB]">Maria Santos</h4>
                    <p className="text-xs text-gray-500">BS Information Technology, Class of 2025</p>
                  </div>
                </div>
                <p className="text-gray-700 italic text-sm">
                  "The industry-centric training at STI Muñoz didn't just give me knowledge, it gave me the confidence to excel in my internship."
                </p>
              </div>
            </div>
            
            {/* Floating UI Elements */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
              <CheckCircle className="text-green-500" size={32} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
