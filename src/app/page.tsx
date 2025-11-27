'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Copy, 
  Check, 
  Lightbulb, 
  Plane, 
  Train, 
  Bus, 
  ArrowRight,
  LucideIcon
} from 'lucide-react';

// --- Brand Constants ---
const COLORS = {
  blue: '#2E3A59',
  red: '#FF3B5C',
  yellow: '#FFB81C',
  light: '#F5F7FA',
};

// --- Helper Components ---
const BrandBadge = () => (
  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2E3A59]/5 border border-[#2E3A59]/10 text-[#2E3A59] text-sm font-semibold mb-6 backdrop-blur-sm">
    <span className="w-2 h-2 rounded-full bg-[#FF3B5C]"></span>
    <span>XandY Learning</span>
    <span className="w-2 h-2 rounded-full bg-[#FFB81C]"></span>
  </div>
);

interface TransportCardProps {
  icon: LucideIcon;
  title: string;
  route: string;
  time: string;
  link: string;
  colorClass: string;
  iconBgClass: string;
}

const TransportCard = ({ icon: Icon, title, route, time, link, colorClass, iconBgClass }: TransportCardProps) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl border-2 border-transparent hover:border-[#2E3A59]/10 transition-all duration-300 relative overflow-hidden flex flex-col"
  >
    <div className={`w-14 h-14 ${iconBgClass} ${colorClass} rounded-full flex items-center justify-center mb-4 transition-colors group-hover:bg-opacity-100 group-hover:text-white`}>
      <div className="group-hover:text-white transition-colors z-10">
         <Icon size={24} />
      </div>
    </div>
    
    {/* Explicit hover fix for icon bg */}
    <div className={`absolute top-6 left-6 w-14 h-14 rounded-full ${colorClass.replace('text-', 'bg-')} opacity-0 group-hover:opacity-100 transition-opacity z-0`}></div>

    <h4 className="font-bold text-lg text-[#2E3A59] mb-1 z-10">{title}</h4>
    <p className="text-slate-500 text-sm mb-4 font-medium z-10">{route}</p>
    
    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50 w-full z-10">
      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">{time}</span>
      <span className="text-[#FF3B5C] text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
        GO <ArrowRight size={16} />
      </span>
    </div>
  </a>
);

export default function Home() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    const address = "Calicut Trade Centre, Mini Bypass Rd, near Sarovaram Bio Park, Eranhippalam, Kozhikode, Kerala 673020";
    try {
      await navigator.clipboard.writeText(address);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (err) {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans text-[#2E3A59]">
      {/* Hero Section */}
      <div className="relative bg-white text-[#2E3A59] overflow-hidden pb-32">
        {/* Background Shapes */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#FF3B5C] opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 -left-20 w-60 h-60 bg-[#FFB81C] opacity-20 rounded-full blur-3xl"></div>

        <div className="relative container mx-auto px-4 pt-12 md:pt-16 text-center z-10">
          <BrandBadge />
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-[fadeIn_0.8s_ease-out]">
            Oppam Family Meet
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed animate-[fadeIn_0.8s_ease-out_0.2s_both]">
            Connect with fellow aspirants and educators at the Calicut Trade Centre.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 -mt-24 relative z-20 pb-12">
        
        {/* Venue Details Card */}
        <div className="bg-white/98 backdrop-blur rounded-3xl p-6 md:p-10 mb-8 shadow-[0_4px_20px_rgba(46,58,89,0.05)] border border-[#2E3A59]/5 animate-[fadeIn_0.8s_ease-out_0.3s_both]">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            
            {/* Address Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-[#FF3B5C]/10 text-[#FF3B5C] rounded-full">
                  <MapPin size={24} fill="currentColor" />
                </div>
                <h2 className="text-2xl font-bold text-[#2E3A59]">Calicut Trade Centre</h2>
              </div>
              <p className="text-slate-600 text-lg ml-14 mb-8 leading-relaxed font-medium">
                Mini Bypass Rd, near Sarovaram Bio Park,<br />
                Eranhippalam, Kozhikode, Kerala 673020
              </p>
              
              <div className="flex flex-wrap gap-3 ml-0 md:ml-14">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Calicut+Trade+Centre+Kozhikode" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FF3B5C] hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-red-200"
                >
                  <Navigation size={20} className="font-bold" />
                  OPEN MAPS
                </a>
                
                <button 
                  onClick={handleCopy}
                  className={`inline-flex items-center gap-2 border-2 px-8 py-3 rounded-full font-bold transition-all ${
                    copyStatus === 'copied' 
                      ? 'bg-emerald-500 text-white border-emerald-500' 
                      : 'bg-white border-slate-100 hover:border-[#2E3A59]/20 text-[#2E3A59]'
                  }`}
                >
                  {copyStatus === 'copied' ? <Check size={20} /> : <Copy size={20} />}
                  <span>{copyStatus === 'copied' ? 'COPIED!' : 'COPY ADDRESS'}</span>
                </button>
              </div>
            </div>

            {/* Pro Tip Box */}
            <div className="w-full lg:w-1/3 bg-[#FFB81C]/10 border border-[#FFB81C]/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#FFB81C]/20 rounded-full blur-xl"></div>
              
              <div className="flex gap-4 relative z-10">
                <Lightbulb size={32} className="text-[#FFB81C] shrink-0 drop-shadow-sm" />
                <div>
                  <h3 className="font-bold text-[#2E3A59] mb-2">Uber / Auto Tip</h3>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium">
                    Direct the driver to <span className="font-bold bg-white/80 px-2 py-0.5 rounded text-[#2E3A59] shadow-sm">&quot;Sarovaram Bio Park&quot;</span> or &quot;Calicut Trade Centre on Mini Bypass Road.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Route Selection Grid */}
        <div className="flex items-center gap-3 mb-6 animate-[fadeIn_0.8s_ease-out_0.4s_both]">
          <div className="h-8 w-1.5 bg-[#FFB81C] rounded-full"></div>
          <h3 className="text-xl font-bold text-[#2E3A59]">Select Your Starting Point</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 animate-[fadeIn_0.8s_ease-out_0.5s_both]">
          
          <TransportCard 
            title="Calicut Airport" 
            route="Via NH 966 & NH 66" 
            time="~50 mins" 
            icon={Plane} 
            colorClass="text-[#2E3A59]" 
            iconBgClass="bg-blue-50"
            link="https://www.google.com/maps/dir/?api=1&origin=Calicut+International+Airport&destination=Calicut+Trade+Centre+Kozhikode"
          />
          <TransportCard 
            title="Railway Station" 
            route="Via Kannur Rd" 
            time="~17 mins" 
            icon={Train} 
            colorClass="text-emerald-600" 
            iconBgClass="bg-emerald-50"
            link="https://www.google.com/maps/dir/?api=1&origin=Kozhikode+Railway+Station&destination=Calicut+Trade+Centre+Kozhikode"
          />
          <TransportCard 
            title="Mofussil Bus Stand" 
            route="Via Mini Bypass Rd" 
            time="~16 mins" 
            icon={Bus} 
            colorClass="text-orange-600" 
            iconBgClass="bg-orange-50"
            link="https://www.google.com/maps/dir/?api=1&origin=Kozhikode+New+Bus+Stand&destination=Calicut+Trade+Centre+Kozhikode"
          />
          <TransportCard 
            title="KSRTC Bus Stand" 
            route="Via Mini Bypass Rd" 
            time="~14 mins" 
            icon={Bus} 
            colorClass="text-rose-600" 
            iconBgClass="bg-rose-50"
            link="https://www.google.com/maps/dir/?api=1&origin=KSRTC+Bus+Terminal+Kozhikode&destination=Calicut+Trade+Centre+Kozhikode"
          />
        </div>

        {/* Embedded Map */}
        <div className="bg-white p-3 rounded-3xl shadow-lg border border-slate-100 animate-[fadeIn_0.8s_ease-out_0.6s_both]">
          <div className="w-full h-80 md:h-96 bg-slate-100 rounded-2xl overflow-hidden relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.825126136709!2d75.7925763148053!3d11.274163991984627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6596e1124ac85%3A0x6b4067981541093!2sCalicut%20Trade%20Centre!5e0!3m2!1sen!2sin!4v1677654321098!5m2!1sen!2sin" 
              className="w-full h-full border-0"
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Calicut Trade Centre Map"
            >
            </iframe>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#2E3A59] text-slate-300 py-12 text-center">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-[#FFB81C] rounded-full transform -translate-x-1"></div>
              <div className="absolute inset-0 bg-[#FF3B5C] rounded-full transform translate-x-1 mix-blend-multiply"></div>
            </div>
            <span className="text-white font-bold text-lg tracking-wide">XandY LEARNING</span>
          </div>
          <p className="text-sm mb-6 font-medium opacity-80">Safe travels to all families joining us!</p>
          <div className="text-xs text-slate-500">
            &copy; Oppam Family Meet Guide
          </div>
        </div>
      </footer>
    </div>
  );
}
