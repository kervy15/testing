import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProgramCard from './components/ProgramCard';
import VirtualTour from './components/VirtualTour';
import EnrollmentForm from './components/EnrollmentForm';
import { PROGRAMS, FACILITIES, TESTIMONIALS } from './constants';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, ArrowUpRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#FFD700] selection:text-[#0047AB]">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Floating Mobile CTA */}
        <div className="fixed bottom-6 right-6 md:hidden z-40">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#FFD700] text-[#0047AB] p-4 rounded-full shadow-[0_4px_20px_rgba(255,215,0,0.4)] flex items-center gap-2 font-bold"
          >
            <ArrowUpRight size={24} />
            Apply
          </motion.button>
        </div>

        {/* Vision & Mission */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-[3rem] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?auto=format&fit=crop&q=80&w=1000" 
                    alt="Campus"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl max-w-xs hidden lg:block border border-gray-100">
                  <p className="text-[#0047AB] font-black text-4xl mb-2">30+</p>
                  <p className="font-bold text-gray-900 mb-1">Years of Legacy</p>
                  <p className="text-sm text-gray-500">Molding future-ready individuals since 1995.</p>
                </div>
              </motion.div>

              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-black text-[#0047AB] mb-4 uppercase tracking-tighter">Our Vision</h2>
                  <p className="text-xl text-gray-600 leading-relaxed italic">
                    "To be the leader in innovative and relevant education that nurtures individuals to become competent and responsible members of society."
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl font-black text-[#0047AB] mb-4 uppercase tracking-tighter">Our Mission</h2>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    We are dedicated to providing knowledge through academic excellence and practical skills development in a technology-driven environment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Programs Section */}
        <section id="programs" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <span className="text-sm font-bold text-[#0047AB] uppercase tracking-[0.2em] block mb-4">Academic Excellence</span>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-none">
                  Expertly Crafted <span className="text-[#997C00]">Programs.</span>
                </h2>
              </div>
              <p className="text-gray-500 max-w-sm">
                Choose from our diverse range of industry-aligned courses designed for real-world competitiveness.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROGRAMS.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
              
              {/* Call to action card */}
              <div className="bg-[#0047AB] rounded-3xl p-8 flex flex-col justify-center text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform"></div>
                <h3 className="text-3xl font-black mb-4">Not sure what to choose?</h3>
                <p className="text-blue-100 mb-8 leading-relaxed">
                  Take our career assessment quiz or talk to an advisor to find the perfect match for your goals.
                </p>
                <button className="bg-[#FFD700] text-[#0047AB] px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors">
                  Get Career Advice <ArrowUpRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <VirtualTour />

        {/* Student Life Section */}
        <section id="life" className="py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">More than just <span className="text-[#0047AB]">studies.</span></h2>
                <p className="text-gray-600 max-w-xl mx-auto">Explore the vibrant campus culture, from esports and talent competitions to community engagement.</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
                <div className="col-span-2 row-span-2 rounded-[2rem] overflow-hidden group relative">
                   <img src="https://images.unsplash.com/photo-1540575448564-7049c44569f1?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Event" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent flex items-end p-8">
                      <p className="text-white font-bold text-2xl text-shadow">Annual Talent Competition</p>
                   </div>
                </div>
                <div className="rounded-[2rem] overflow-hidden group relative">
                   <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Music" />
                </div>
                <div className="rounded-[2rem] overflow-hidden group relative">
                   <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Gaming" />
                </div>
                <div className="col-span-2 rounded-[2rem] overflow-hidden group relative">
                   <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Community" />
                </div>
             </div>
          </div>
        </section>

        {/* Facilities Preview */}
        <section id="facilities" className="py-24">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                 <h2 className="text-4xl font-black text-gray-900">Modern Facilities</h2>
                 <button className="text-[#0047AB] font-bold flex items-center gap-2 hover:underline">
                    View Gallery <ArrowUpRight size={20} />
                 </button>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                 {FACILITIES.map((facility) => (
                    <motion.div 
                      key={facility.id}
                      whileHover={{ scale: 1.02 }}
                      className="group cursor-pointer"
                    >
                       <div className="aspect-video rounded-[2.5rem] overflow-hidden mb-6 shadow-xl">
                          <img src={facility.image} alt={facility.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                       </div>
                       <h3 className="text-2xl font-bold text-gray-900 mb-2">{facility.name}</h3>
                       <p className="text-gray-500 leading-relaxed">{facility.description}</p>
                    </motion.div>
                 ))}
              </div>
           </div>
        </section>

        <EnrollmentForm />

        {/* Testimonials */}
        <section className="py-24 bg-[#0047AB] overflow-hidden relative">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                 <h2 className="text-4xl md:text-5xl font-black text-white">Trust from <span className="text-[#FFD700]">Students.</span></h2>
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                 {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 text-white relative">
                       <div className="flex gap-4 items-center mb-6">
                          <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#FFD700]" />
                          <div>
                             <h4 className="font-bold text-xl">{t.name}</h4>
                             <p className="text-[#FFD700] text-sm">{t.program}</p>
                          </div>
                       </div>
                       <p className="text-lg italic leading-relaxed opacity-90">"{t.text}"</p>
                       <div className="absolute top-10 right-10 text-white/10">
                          <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V4C14.017 2.89543 14.9124 2 16.017 2H19.017C21.2261 2 23.017 3.79086 23.017 6V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H3.017C1.91243 8 1.017 7.10457 1.017 6V4C1.017 2.89543 1.91243 2 3.017 2H6.017C8.22614 2 10.017 3.79086 10.017 6V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z"/></svg>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-[#0047AB] rounded-xl flex items-center justify-center font-black text-2xl">STI</div>
                 <div>
                    <h4 className="font-bold">STI College</h4>
                    <p className="text-[10px] text-gray-400">MUÑOZ-EDSA</p>
                 </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                Providing standard-setting education and industry-focused training to produce globally competitive graduates.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                  <button key={idx} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#FFD700] hover:text-[#0047AB] transition-all">
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>

            <div>
               <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#FFD700]">Campuses</h4>
               <ul className="space-y-4 text-gray-400 text-sm">
                  <li className="hover:text-white cursor-pointer transition-colors">STI College Muñoz-EDSA</li>
                  <li className="hover:text-white cursor-pointer transition-colors">STI College Global City</li>
                  <li className="hover:text-white cursor-pointer transition-colors">STI West Negros University</li>
                  <li className="hover:text-white cursor-pointer transition-colors">View All Campuses</li>
               </ul>
            </div>

            <div>
               <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#FFD700]">Quick Links</h4>
               <ul className="space-y-4 text-gray-400 text-sm">
                  <li className="hover:text-white cursor-pointer transition-colors">Online Enrollment</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Academic Calendar</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Careers and Jobs</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
               </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#FFD700]">Contact Info</h4>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex gap-3">
                  <MapPin className="text-[#FFD700] shrink-0" size={18} />
                  <p>EDSA corner Congressional Ave, Muñoz, Quezon City, Philippines</p>
                </div>
                <div className="flex gap-3">
                  <Phone className="text-[#FFD700] shrink-0" size={18} />
                  <p>+63 (2) 8920 8645</p>
                </div>
                <div className="flex gap-3">
                  <Mail className="text-[#FFD700] shrink-0" size={18} />
                  <p>admissions@munoz.sti.edu.ph</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-xs">
            <p>© 2026 STI College Muñoz-EDSA. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
