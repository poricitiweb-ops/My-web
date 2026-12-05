import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { 
  ScanLine,
  ChevronRight,
  QrCode,
  ShieldCheck,
  Share2,
  Award,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';

export default function Home() {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50/50 via-white to-gray-50 text-emerald-950 font-sans selection:bg-emerald-500 selection:text-white relative overflow-hidden">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 w-full flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-900/10 font-bold border border-emerald-800">
            <ScanLine size={24} />
          </div>
          <div className="flex items-center">
            <span className="text-2xl font-black tracking-tighter text-emerald-950 font-bengali">পরিচিতি</span>
          </div>
        </div>
        <div className="flex items-center gap-6 sm:gap-8">
          <LanguageSwitcher />
          <Link to="/login" className="text-sm font-bold text-gray-600 hover:text-emerald-950 transition-colors uppercase tracking-wider">{t.nav.login}</Link>
          <Link to="/signup" className="hidden sm:flex items-center gap-2 text-sm font-black bg-emerald-950 text-white px-6 py-3 rounded-xl hover:bg-black transition-all shadow-lg shadow-emerald-950/20 tracking-wider uppercase">
            {t.home.getStarted}
            <ChevronRight size={16} />
          </Link>
        </div>
      </nav>

      <main className="flex-grow relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 sm:pb-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left: Text Content */}
            <div className="text-center lg:text-left space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-emerald-100 rounded-full border border-emerald-200"
              >
                <Sparkles size={16} className="text-emerald-700 animate-spin" />
                <span className="text-xs font-black text-emerald-900 uppercase tracking-widest font-bengali">বাংলাদেশের ১ নম্বর ডিজিটাল ভিজিটিং কার্ড</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.15] text-emerald-950 font-bengali"
              >
                আপনার প্রফেশনাল পরিচয় এখন <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800">ডিজিটাল ও স্মার্ট</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-bengali font-medium"
              >
                মাত্র ১ মিনিটে তৈরি করুন আপনার নিজস্ব আধুনিক QR কোড যুক্ত ডিজিটাল ভিজিটিং কার্ড। সোশ্যাল মিডিয়া লিঙ্ক, ফোন নম্বর ও লোকেশন শেয়ার করুন এক ক্লিকেই!
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-4"
              >
                <Link to="/signup" className="group flex items-center gap-3 px-8 py-5 bg-emerald-950 text-white rounded-2xl font-black hover:bg-black transition-all shadow-xl shadow-emerald-950/20 uppercase tracking-widest text-xs font-bengali">
                  <span>{t.home.getStarted}</span> 
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/login" className="px-8 py-5 border-2 border-emerald-200 text-emerald-950 rounded-2xl font-black hover:bg-emerald-50 transition-all uppercase tracking-widest text-xs font-bengali">
                  {t.home.viewDemo}
                </Link>
              </motion.div>

              {/* Stats / Trust */}
              <div className="pt-8 border-t border-gray-200 grid grid-cols-3 gap-6 text-center lg:text-left">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-emerald-950">১০০%</h4>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider font-bengali mt-1">ফ্রি ও নিরাপদ</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-emerald-950">১ মিনিট</h4>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider font-bengali mt-1">তৈরি করার সময়</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-emerald-950">২৪/৭</h4>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider font-bengali mt-1">সক্রিয় সাপোর্ট</p>
                </div>
              </div>
            </div>

            {/* Right: Image Content (Digital Business Card Mockup) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-10 bg-gradient-to-tr from-emerald-200/50 to-teal-200/50 rounded-[3rem] blur-3xl opacity-75 pointer-events-none"></div>
              
              <div className="relative group">
                <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border-4 border-emerald-100 p-3">
                  <img 
                    src="/src/assets/images/bangladeshi_digital_business_card_mockup_1796479691350.jpg" 
                    alt="Bangladeshi Digital Business Card Mockup" 
                    className="w-full h-auto aspect-[4/5] object-cover rounded-[2.5rem] transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop";
                    }}
                  />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 w-36 h-36 sm:w-44 sm:h-44 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center border-8 border-white shadow-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                  <span className="text-white text-xs sm:text-sm font-black uppercase tracking-wider text-center leading-tight font-bengali">
                    ডিজিটাল বাংলাদেশ<br />স্মার্ট পরিচয়
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Feature Section */}
        <section className="bg-white py-24 sm:py-32 border-t border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 space-y-20">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-emerald-700 font-sans">Advanced Features</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-bengali text-emerald-950">কেন ব্যবহার করবেন পরিচিতি কার্ড?</h2>
              <p className="text-gray-500 text-sm sm:text-base font-bengali">কাগজে প্রিন্ট করার ঝামেলা ছাড়াই যেকোনো মুহূর্তে আপডেট করুন আপনার প্রফেশনাল তথ্য।</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <QrCode size={28} className="text-emerald-700" />,
                  title: "স্মার্ট কিউআর কোড",
                  desc: "স্ক্যান করলেই আপনার সমস্ত সোশ্যাল মিডিয়া প্রোফাইল ও যোগাযোগের তথ্য চলে যাবে যেকোনো স্মার্টফোনে।"
                },
                {
                  icon: <Share2 size={28} className="text-teal-700" />,
                  title: "সহজ শেয়ারিং সিস্টেম",
                  desc: "মেসেঞ্জার, ফেসবুক বা ওয়াটসঅ্যাপে এক ক্লিকেই আপনার কার্ডের লিংক শেয়ার করুন বন্ধুদের সাথে।"
                },
                {
                  icon: <ShieldCheck size={28} className="text-emerald-800" />,
                  title: "সম্পূর্ণ নিরাপদ ও সুরক্ষিত",
                  desc: "আপনার গোপনীয়তা ও ডাটা সুরক্ষায় ফায়ারবেস সিকিউরিটি দিয়ে সুরক্ষিত রয়েছে সম্পূর্ণ প্ল্যাটফর্ম।"
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-50/80 p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 hover:border-emerald-300 transition-all group hover:-translate-y-2 space-y-6 shadow-sm"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center border border-emerald-200 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="space-y-3 font-bengali">
                    <h3 className="text-xl font-bold text-emerald-950 tracking-tight">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Quote / CTA */}
        <section className="max-w-7xl mx-auto px-6 py-32 text-center relative">
          <div className="absolute inset-0 bg-emerald-100/50 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="max-w-3xl mx-auto space-y-10 relative z-10">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-700 border border-emerald-200">
              <Award size={36} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-emerald-950 leading-tight font-bengali">
              আপনার প্রফেশনাল পরিচয় এখন আরও আকর্ষণীয় ও আধুনিক।
            </h2>
            <div className="pt-4">
              <Link to="/signup" className="inline-flex items-center gap-2 bg-emerald-950 hover:bg-black text-white font-black px-10 py-5 rounded-2xl transition-all shadow-xl shadow-emerald-950/20 uppercase tracking-widest text-xs font-bengali">
                <span>বিনামূল্যে কার্ড তৈরি করুন</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}


