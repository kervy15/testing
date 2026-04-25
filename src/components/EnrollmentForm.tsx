import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, User, Mail, GraduationCap, ArrowRight, Loader2 } from 'lucide-react';

export default function EnrollmentForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
    level: '',
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <section id="enroll" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0047AB]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD700]/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0047AB] mb-6">
              Start Your <span className="text-[#997C00]">Journey</span> Today.
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Ready to take the first step toward a bright future? Fill out the form and our admissions advisor will reach out to you within 24 hours.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Personalized Guidance', desc: 'Get a one-on-one session with our academic advisors.' },
                { title: 'Fast Processing', desc: 'Streamlined online application and document submission.' },
                { title: 'Scholarship Opportunities', desc: 'Learn about our various financial aid and merit programs.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 bg-[#0047AB]/10 rounded-xl flex items-center justify-center text-[#0047AB] shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 border border-gray-100 relative">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 size={56} />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4">Application Received!</h3>
                  <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                    We've sent a confirmation email to {formData.email}. An advisor will call you shortly.
                  </p>
                  <button 
                    onClick={() => { setIsSuccess(false); setStep(1); }}
                    className="text-[#0047AB] font-bold underline"
                  >
                    Send another application
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Progress Header */}
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex gap-2">
                      {[1, 2, 3].map((s) => (
                        <div
                          key={s}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            s === step ? 'w-10 bg-[#0047AB]' : 'w-2 bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step {step} of 3</span>
                  </div>

                  {step === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Who are you?</h3>
                      <div className="space-y-4">
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            required
                            type="text"
                            placeholder="Full Name"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#0047AB] transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            required
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#0047AB] transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!formData.name || !formData.email}
                        className="w-full bg-[#0047AB] text-white py-5 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        Continue <ArrowRight size={20} />
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose your path</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {['Senior High', 'College'].map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => { setFormData({ ...formData, level: l }); handleNext(); }}
                            className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                              formData.level === l ? 'border-[#0047AB] bg-[#0047AB]/5' : 'border-gray-100 hover:border-[#0047AB]'
                            }`}
                          >
                            <GraduationCap className={formData.level === l ? 'text-[#0047AB]' : 'text-gray-400'} size={32} />
                            <span className="font-bold">{l}</span>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleBack}
                        className="w-full text-gray-400 font-bold"
                      >
                        Go Back
                      </button>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Final Step</h3>
                      <select
                        required
                        className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-[#0047AB] transition-all mb-6"
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      >
                        <option value="">Select Interested Program</option>
                        <option value="ict">ICT - Mobile App Dev</option>
                        <option value="stem">STEM</option>
                        <option value="cs">BS Computer Science</option>
                        <option value="hm">BS Hospitality Management</option>
                        <option value="other">Other Programs</option>
                      </select>
                      
                      <button
                        type="submit"
                        disabled={isSubmitting || !formData.program}
                        className="w-full bg-[#FFD700] text-[#0047AB] py-5 rounded-2xl font-black text-xl shadow-xl flex items-center justify-center gap-2 hover:scale-105 transition-all"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin" /> Submitting...
                          </>
                        ) : (
                          <>
                            Submit Application <Send size={24} />
                          </>
                        )}
                      </button>

                      <p className="text-center text-xs text-gray-400 px-6 leading-relaxed">
                        By submitting, you agree to our Terms of Service and Privacy Policy regarding your enrollment data.
                      </p>
                    </motion.div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
