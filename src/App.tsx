/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Trophy, 
  Users, 
  Clock, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  Rocket, 
  Search,
  Youtube,
  Linkedin,
  ChevronRight,
  TrendingUp,
  LayoutDashboard,
  Target,
  FileText,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_CONTACTS, EMAIL_TEMPLATE, BrandContact } from './constants';

export default function App() {
  const [sentStatus, setSentStatus] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('guitar-outreach-sent');
    return saved ? JSON.parse(saved) : {};
  });
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<BrandContact>(BRAND_CONTACTS[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'brands' | 'template' | 'guide'>('overview');

  useEffect(() => {
    localStorage.setItem('guitar-outreach-sent', JSON.stringify(sentStatus));
  }, [sentStatus]);

  const toggleSent = (id: string) => {
    setSentStatus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopyFeedback(label);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const processedTemplate = useMemo(() => {
    return EMAIL_TEMPLATE.replace(/\[Brand Name\]/g, selectedBrand.name);
  }, [selectedBrand]);

  const stats = [
    { label: 'Total Views', value: '45M+', icon: Trophy, color: 'text-amber-500' },
    { label: 'Subscribers', value: '36K', icon: Users, color: 'text-slate-200' },
    { label: 'Watch Hours', value: '326K', icon: Clock, color: 'text-slate-200' },
    { label: 'Viral Velocity', value: '1,242 V/S', icon: TrendingUp, color: 'text-blue-400' },
  ];

  return (
    <div className="min-h-screen bg-[#08080a] text-slate-200 font-sans selection:bg-amber-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative flex min-h-screen max-w-[1600px] mx-auto border-x border-white/5">
        {/* Sidebar */}
        <aside className="w-64 border-r border-white/10 hidden md:flex flex-col p-6 sticky top-0 h-screen bg-white/[0.01] backdrop-blur-sm">
          <div className="flex flex-col mb-10 group">
            <h1 className="text-2xl font-black tracking-tighter text-white">
              GUITAR GIVEAWAY <span className="text-amber-500">PRO</span>
            </h1>
            <p className="text-slate-500 text-[10px] tracking-widest uppercase font-bold">Master Outreach</p>
          </div>

          <nav className="space-y-1.5">
            <SidebarLink 
              active={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')} 
              icon={LayoutDashboard} 
              label="Mission Control" 
            />
            <SidebarLink 
              active={activeTab === 'brands'} 
              onClick={() => setActiveTab('brands')} 
              icon={Target} 
              label="Brand Targets" 
            />
            <SidebarLink 
              active={activeTab === 'template'} 
              onClick={() => setActiveTab('template')} 
              icon={FileText} 
              label="Email Lab" 
            />
            <SidebarLink 
              active={activeTab === 'guide'} 
              onClick={() => setActiveTab('guide')} 
              icon={Rocket} 
              label="Rapid-Fire Protocol" 
            />
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-1">OPERATOR</p>
              <p className="text-sm font-medium truncate text-white">Darren Smith</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10">
          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12 relative z-10">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2 text-white">Command Center</h2>
              <p className="text-slate-400 flex items-center gap-2 text-sm uppercase tracking-wider font-medium">
                <Youtube className="w-4 h-4 text-red-500" />
                Channel Acquisition Node
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1 max-w-2xl">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-md group hover:border-white/20 transition-colors">
                  <div className="text-2xl font-bold mb-1 tracking-tight text-white group-hover:scale-105 transition-transform origin-left">
                    <span className={stat.color}>{stat.value}</span>
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </header>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <div className="space-y-8">
                  <section className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 text-black overflow-hidden relative group">
                    <div className="relative z-10">
                      <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Your Metrics are Elite.</h2>
                      <p className="text-black/80 text-lg font-medium leading-tight mb-8 max-w-md">
                        45 million impressions is a dream for most marketing departments. 
                        It is time to leverage your discovery engine.
                      </p>
                      <button 
                        onClick={() => setActiveTab('brands')}
                        className="bg-black text-white px-8 py-4 rounded-xl font-black uppercase text-sm tracking-widest flex items-center gap-2 hover:bg-slate-900 transition-all shadow-xl shadow-black/20"
                      >
                        Deploy Outreach <Rocket className="w-5 h-5" />
                      </button>
                    </div>
                    <Trophy className="absolute -bottom-8 -right-8 w-64 h-64 text-black/10 rotate-12 group-hover:rotate-6 transition-transform" />
                  </section>

                  <section className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                       Personalization protocol
                    </h3>
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center font-bold text-xs text-amber-500 border border-amber-500/20">01</div>
                        <p className="text-slate-300 leading-relaxed text-sm">
                          Find the <span className="text-white font-bold italic">"Artist Relations"</span> manager on LinkedIn for <span className="text-amber-500 underline decoration-amber-500/30 underline-offset-4 font-bold">{selectedBrand.name}</span>.
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center font-bold text-xs text-amber-500 border border-amber-500/20">02</div>
                        <p className="text-slate-300 leading-relaxed text-sm">
                          Personalized greetings result in a <span className="text-white font-bold underline">50% lift</span> in response rates. Skip the generic greetings.
                        </p>
                      </div>
                      <a 
                        href={`https://www.linkedin.com/search/results/people/?keywords=Artist%20Relations%20${selectedBrand.name}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest hover:text-amber-400 transition-colors"
                      >
                        Research Contacts <Linkedin className="w-4 h-4" />
                      </a>
                    </div>
                  </section>
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden flex flex-col backdrop-blur-md">
                  <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                       <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></span>
                       Target Acquisition List
                    </h3>
                    <span className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase font-bold">{Object.keys(sentStatus).length} / {BRAND_CONTACTS.length} DEPLOYED</span>
                  </div>
                  <div className="flex-1 overflow-y-auto max-h-[600px] p-2 space-y-1 custom-scrollbar">
                    {BRAND_CONTACTS.map((brand) => (
                      <button
                        key={brand.id}
                        onClick={() => {
                          setSelectedBrand(brand);
                          setActiveTab('brands');
                        }}
                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                          selectedBrand.id === brand.id 
                            ? 'bg-white/10 border-white/20' 
                            : 'hover:bg-white/5 border-transparent'
                        } border`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-1.5 h-1.5 rounded-full ${sentStatus[brand.id] ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-amber-500/50'}`} />
                          <div className="text-left">
                            <p className="font-bold text-white text-sm tracking-tight">{brand.name}</p>
                            <p className="text-[10px] text-slate-500 font-mono uppercase truncate max-w-[200px]">{brand.email}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-700" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'brands' && (
              <motion.div 
                key="brands"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white/5 text-[10px] uppercase font-black tracking-[0.2em] text-slate-500">
                          <th className="px-6 py-4">State</th>
                          <th className="px-6 py-4">Brand Entity</th>
                          <th className="px-6 py-4">Communication Line</th>
                          <th className="px-6 py-4">Subject Line</th>
                          <th className="px-6 py-4 text-right">Execute</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-sm">
                        {BRAND_CONTACTS.map((brand) => (
                          <tr 
                            key={brand.id} 
                            className={`group transition-colors ${selectedBrand.id === brand.id ? 'bg-amber-500/5' : 'hover:bg-white/5'}`}
                          >
                            <td className="px-6 py-4">
                              <button 
                                onClick={() => toggleSent(brand.id)}
                                className={`flex items-center gap-2 text-[10px] font-black tracking-widest px-3 py-1 rounded transition-all ${
                                  sentStatus[brand.id] 
                                    ? 'text-slate-500 line-through opacity-50' 
                                    : brand.id === 'prs' ? 'text-amber-400 animate-pulse' : 'text-green-400'
                                }`}
                              >
                                {!sentStatus[brand.id] && <span className="w-1.5 h-1.5 rounded-full bg-current"></span>}
                                {sentStatus[brand.id] ? 'DEPLOYED' : brand.id === 'prs' ? 'Reviewing' : 'Ready'}
                              </button>
                            </td>
                            <td className="px-6 py-4 font-bold text-white uppercase tracking-tight">{brand.name}</td>
                            <td className="px-6 py-4">
                               <button 
                                 onClick={() => copyToClipboard(brand.email, 'Email')}
                                 className="flex items-center gap-2 text-slate-400 hover:text-white italic transition-colors"
                               >
                                 <span className="truncate max-w-[180px]">{brand.email}</span>
                                 <Copy className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                               </button>
                            </td>
                            <td className="px-6 py-4">
                               <button 
                                 onClick={() => copyToClipboard(brand.subject, 'Subject')}
                                 className="flex items-center gap-2 text-slate-400 hover:text-white text-left transition-colors"
                               >
                                 <span className="truncate max-w-[250px]">{brand.subject}</span>
                                 <Copy className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                               </button>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button 
                                onClick={() => {
                                  setSelectedBrand(brand);
                                  setActiveTab('template');
                                }}
                                className="text-[10px] py-1 px-3 border border-white/20 rounded uppercase font-bold hover:bg-white/10 transition-colors"
                              >
                                Deploy
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'template' && (
              <motion.div 
                key="template"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="lg:col-span-2 bg-slate-900/50 border border-white/10 rounded-3xl flex flex-col h-[700px] backdrop-blur-xl">
                  <div className="p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                         <FileText className="text-black w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white uppercase tracking-wider text-sm">Deployment Template</h3>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Targeted: <span className="text-amber-500">{selectedBrand.name}</span></p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => copyToClipboard(selectedBrand.subject, 'Subject')}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all text-slate-400 hover:text-white"
                      >
                        Copy Subject
                      </button>
                      <button 
                        onClick={() => copyToClipboard(processedTemplate, 'Template')}
                        className="bg-white text-black hover:bg-slate-200 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg"
                      >
                        Copy Body <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 overflow-y-auto font-mono text-[11px] md:text-sm text-slate-400 whitespace-pre-wrap leading-relaxed custom-scrollbar italic">
                    <div className="mb-8 p-6 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-sm not-italic font-sans">
                      <span className="text-[10px] font-black text-slate-500 block mb-2 uppercase tracking-[0.2em] italic">TRANSMISSION HEADER</span>
                      <span className="text-amber-200/90 text-base font-bold tracking-tight">{selectedBrand.subject}</span>
                    </div>
                    {processedTemplate}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 flex items-center gap-2">
                      Active Target Payload
                    </h4>
                    <div className="space-y-2 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                      {BRAND_CONTACTS.map((brand) => (
                        <button
                          key={brand.id}
                          onClick={() => setSelectedBrand(brand)}
                          className={`w-full p-4 rounded-xl text-left border transition-all ${
                            selectedBrand.id === brand.id 
                            ? 'bg-amber-500/10 border-amber-500/30' 
                            : 'bg-white/5 border-transparent hover:bg-white/10'
                          }`}
                        >
                          <div className="font-bold text-sm text-white">{brand.name}</div>
                          <div className="text-[10px] text-slate-500 font-mono italic truncate">{brand.email}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-3xl p-6">
                    <h4 className="font-bold text-white mb-2 uppercase tracking-tight text-sm">Strategic Leverage</h4>
                    <p className="text-[11px] text-slate-400 mb-4 leading-relaxed italic">
                      Your "Discovery Engine" metrics are a secret weapon. Brands rarely see a views-per-subscriber ratio this high.
                    </p>
                    <button 
                      onClick={() => window.open('https://www.youtube.com/channel/UCPNxlY1ts7j9VOOzKFel13Q', '_blank')}
                      className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                    >
                      Audit Channel <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'guide' && (
              <motion.div 
                key="guide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto space-y-12 py-10"
              >
                <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 italic">
                    🚀 MISSION CRITICAL
                  </div>
                  <h2 className="text-5xl font-black tracking-tighter mb-6 uppercase text-white">10-Minute Rapid-Fire</h2>
                  <p className="text-lg text-slate-400 max-w-2xl mx-auto italic">
                    Execution is the only valid metric today. Do not over-analyze. 
                    Deployment velocity &gt; perfect preparation.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      step: '01',
                      title: 'The Staging',
                      desc: 'Partition your screen. Gmail/Outlook primary. Dashboard secondary.',
                      icon: LayoutDashboard
                    },
                    {
                      step: '02',
                      title: 'Target Search',
                      desc: 'Check LinkedIn for an Operator name. Change "Team" to "John" if found.',
                      icon: Search
                    },
                    {
                      step: '03',
                      title: 'Deployment',
                      desc: 'Copy-Paste-Send. 15 targets in 10 minutes. Hit the list hard.',
                      icon: Rocket
                    }
                  ].map((item, i) => (
                    <div key={i} className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 pt-12 group hover:border-amber-500/30 transition-all backdrop-blur-sm">
                      <div className="absolute -top-6 left-8 text-7xl font-black text-white/[0.03] group-hover:text-amber-500/10 transition-colors uppercase italic">{item.step}</div>
                      <item.icon className="w-10 h-10 text-amber-500 mb-6" />
                      <h4 className="text-xl font-black mb-3 uppercase tracking-tighter text-white">{item.title}</h4>
                      <p className="text-slate-400 leading-relaxed text-sm italic">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <footer className="relative z-10 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6] animate-pulse"></div>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] italic">
                      PRO-TIP: PERSONALIZED LINKEDIN OUTREACH IS 50% MORE EFFECTIVE.
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-700 font-mono uppercase tracking-widest">
                    DASHBOARD_UUID: GG-45M-PROTO
                  </div>
                </footer>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {copyFeedback && (
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-white text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 shadow-2xl z-50"
          >
            <Check className="w-5 h-5 text-green-600" />
            {copyFeedback} Data Secured
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarLink({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
        active 
          ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' 
          : 'text-slate-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-slate-600'}`} />
      {label}
    </button>
  );
}
