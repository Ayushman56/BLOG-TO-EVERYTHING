
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, Sparkles, Wand2, Copy, Check, Download, 
  Trash2, FileText, Settings, History, Info, Clock, 
  AlignLeft, Twitter, Linkedin, Youtube, Instagram, Mail,
  Maximize2, Waves, Wind, Layers
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { transformBlogContent } from '../geminiService';
import { TransformationOptions, TransformationResult, HistoryItem } from '../types';
import { PLATFORMS, INITIAL_BLOG_POST } from '../constants';

interface DashboardProps {
  onBack: () => void;
}

const TiltPanel = ({ children, className, noTilt = false }: { children: React.ReactNode; className?: string; noTilt?: boolean }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || noTilt) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 80;
    const rotateY = (centerX - x) / 80;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.002, 1.002, 1.002)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || noTilt) return;
    cardRef.current.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-500 ease-out glass rounded-[40px] p-8 shadow-2xl ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {
  const [blogContent, setBlogContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<TransformationResult | null>(null);
  const [activeTab, setActiveTab] = useState<string>('twitter');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const { register, handleSubmit, watch, setValue } = useForm<TransformationOptions>({
    defaultValues: {
      tone: 'professional',
      length: 'medium',
      includeEmojis: true,
      includeHashtags: true,
      platforms: ['twitter', 'linkedin', 'instagram']
    }
  });

  useEffect(() => {
    const saved = localStorage.getItem('flow_bte_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const wordCount = blogContent.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.ceil(wordCount / 200);

  const handleTransform = async (options: TransformationOptions) => {
    if (!blogContent.trim()) {
      toast.error('The source reservoir is empty.');
      return;
    }
    
    setIsGenerating(true);
    try {
      const result = await transformBlogContent(blogContent, options);
      setResults(result);
      
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        blogContent,
        results: result,
        options
      };
      const updatedHistory = [newHistoryItem, ...history].slice(0, 10);
      setHistory(updatedHistory);
      localStorage.setItem('flow_bte_history', JSON.stringify(updatedHistory));
      
      toast.success('Successfully synthesized.');
      if (options.platforms.length > 0) {
        setActiveTab(options.platforms[0]);
      }
    } catch (error: any) {
      toast.error(error.message || 'Flow interrupted.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Captured to clipboard.');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const loadSample = () => {
    setBlogContent(INITIAL_BLOG_POST);
    toast.success('Source stream loaded');
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-indigo-100">
      {/* Silk Header */}
      <header className="h-20 glass sticky top-0 z-[100] px-10 flex items-center justify-between border-b-white/10">
        <div className="flex items-center space-x-8">
          <motion.button 
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-3 glass rounded-2xl text-slate-500 hover:text-indigo-600 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <div className="font-poppins font-black text-2xl tracking-tighter text-slate-900">
            Blog-to-<span className="flow-text">Everything</span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex items-center glass px-5 py-2 rounded-full text-[10px] font-bold text-slate-400 tracking-[0.2em] border-white/30 uppercase">
            <Wind className="w-4 h-4 mr-3 text-[#4285F4] animate-pulse" />
            Fluid Engine v4.0
          </div>
          <motion.button whileHover={{ rotate: 90 }} className="p-3 glass rounded-2xl text-slate-400 hover:text-indigo-600 transition-all">
            <Settings className="w-6 h-6" />
          </motion.button>
        </div>
      </header>

      {/* Dashboard Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 overflow-hidden">
        
        {/* Source Section (Left Panel) */}
        <section className="lg:col-span-4 flex flex-col h-[calc(100vh-140px)]">
          <TiltPanel className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center">
                <Layers className="w-4 h-4 mr-3 text-[#4285F4]" />
                Source Document
              </h2>
              <div className="flex items-center space-x-6">
                <button onClick={loadSample} className="text-[10px] font-bold text-[#4285F4] hover:text-indigo-700 transition-colors uppercase tracking-widest">Inject Sample</button>
                <button onClick={() => setBlogContent('')} className="text-slate-400 hover:text-[#EA4335] transition-all">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 relative">
              <textarea
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                placeholder="Paste your narrative here..."
                className="w-full h-full bg-transparent border-none resize-none font-medium text-lg text-slate-700 leading-relaxed outline-none placeholder:text-slate-300 scrollbar-hide"
              />
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-8">
              <div className="flex space-x-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span className="flex items-center"><AlignLeft className="w-4 h-4 mr-2" /> {wordCount} nodes</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {readTime} min read</span>
              </div>
              <div className="text-[11px] font-bold bg-indigo-50 text-[#4285F4] px-4 py-1.5 rounded-full border border-indigo-100">
                {blogContent.length} chars
              </div>
            </div>
          </TiltPanel>
        </section>

        {/* Configuration Section (Middle Panel) */}
        <section className="lg:col-span-3 h-[calc(100vh-140px)] flex flex-col">
          <TiltPanel className="h-full flex flex-col overflow-y-auto scrollbar-hide" noTilt>
            <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center mb-12">
              <Sparkles className="w-4 h-4 mr-3 text-[#FBBC04]" />
              Configuration
            </h2>

            <form onSubmit={handleSubmit(handleTransform)} className="space-y-12 flex-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-6 tracking-widest">Resonance Tone</label>
                <div className="grid grid-cols-1 gap-3">
                  {['professional', 'casual', 'enthusiastic'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setValue('tone', t as any)}
                      className={`text-left p-5 text-[11px] font-bold rounded-2xl border transition-all ${watch('tone') === t ? 'border-[#4285F4] bg-indigo-50 shadow-[0_10px_30px_-5px_rgba(66, 133, 244, 0.2)] text-[#4285F4] scale-[1.02]' : 'border-slate-100/50 text-slate-400 hover:border-[#4285F4]'}`}
                    >
                      {t.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-6 tracking-widest">Output Vessels</label>
                <div className="grid grid-cols-1 gap-3">
                  {PLATFORMS.map((platform) => {
                    const Icon = { Twitter, Linkedin, Youtube, Instagram, Mail }[platform.icon as any] as any;
                    const isSelected = watch('platforms').includes(platform.id);
                    return (
                      <label key={platform.id} className={`flex items-center p-5 rounded-2xl border transition-all cursor-pointer group ${isSelected ? 'border-[#4285F4] bg-indigo-50/50' : 'border-slate-100/50 hover:border-[#4285F4] opacity-60 hover:opacity-100'}`}>
                        <input 
                          type="checkbox" 
                          {...register('platforms')} 
                          value={platform.id} 
                          className="w-5 h-5 accent-[#4285F4] rounded-lg"
                        />
                        <div className={`ml-4 p-3 rounded-xl bg-white shadow-sm border border-slate-50 ${platform.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="ml-5 text-sm font-bold text-slate-700 tracking-tight">{platform.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-slate-100/50">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Liquid Emojis</span>
                  <input type="checkbox" {...register('includeEmojis')} className="w-10 h-6 accent-[#4285F4]" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Elastic Tags</span>
                  <input type="checkbox" {...register('includeHashtags')} className="w-10 h-6 accent-[#4285F4]" />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isGenerating}
                whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(66, 133, 244, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-6 rounded-full font-black text-xl tracking-widest flex items-center justify-center space-x-4 shadow-2xl transition-all relative overflow-hidden ${isGenerating ? 'bg-slate-100 text-slate-400' : 'bg-[#4285F4] text-white hover:bg-indigo-500'}`}
              >
                {isGenerating ? (
                   <div className="flex items-center space-x-4">
                     <Waves className="w-6 h-6 animate-bounce" />
                     <span>SYNTHESIZING...</span>
                   </div>
                ) : (
                  <>
                    <Wand2 className="w-6 h-6" />
                    <span>TRANSFORM</span>
                  </>
                )}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.button>
            </form>
          </TiltPanel>
        </section>

        {/* Output Section (Right Panel) */}
        <section className="lg:col-span-5 h-[calc(100vh-140px)] flex flex-col">
          <AnimatePresence mode="wait">
            {!results && !isGenerating ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="flex-1 glass rounded-[50px] flex flex-col items-center justify-center p-16 text-center"
              >
                <div className="relative">
                  <Waves className="w-24 h-24 text-indigo-500/10 mb-10" />
                  <motion.div 
                    animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute inset-0 bg-indigo-500 rounded-full blur-[80px] opacity-10"
                  />
                </div>
                <h3 className="text-3xl font-black mb-4 tracking-tighter text-slate-800">Awaiting Synthesis</h3>
                <p className="text-slate-500 font-medium max-w-xs leading-relaxed italic">"The flow begins with the first node of thought."</p>
              </motion.div>
            ) : isGenerating ? (
              <motion.div key="loading" className="flex-1 space-y-8 flex flex-col">
                <div className="h-20 glass rounded-full animate-pulse" />
                <div className="flex-1 glass rounded-[60px] animate-pulse flex flex-col items-center justify-center border-slate-100">
                   <div className="relative">
                      <motion.div 
                        animate={{ rotate: 360, borderRadius: ["40%", "50%", "40%"] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                        className="w-32 h-32 border-4 border-indigo-500/10 border-t-[#4285F4] mb-8"
                      />
                      <Sparkles className="absolute inset-0 m-auto w-10 h-10 text-[#FBBC04] animate-pulse" />
                   </div>
                   <span className="text-[11px] font-bold text-[#4285F4] uppercase tracking-[0.5em] animate-pulse">Refining Stream</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 30, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                {/* Custom Tab Navigation */}
                <div className="flex p-2 glass rounded-full mb-8 space-x-2 shadow-sm overflow-x-auto scrollbar-hide">
                  {PLATFORMS.filter(p => watch('platforms').includes(p.id)).map((p) => {
                    const Icon = { Twitter, Linkedin, Youtube, Instagram, Mail }[p.icon as any] as any;
                    const isActive = activeTab === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setActiveTab(p.id)}
                        className={`flex-1 py-4 px-6 rounded-full flex items-center justify-center transition-all min-w-[130px] ${isActive ? 'bg-white shadow-xl text-[#4285F4] font-black' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? p.color : ''} mr-3`} />
                        <span className="text-[10px] uppercase tracking-widest">{p.label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>

                <TiltPanel className="flex-1 flex flex-col overflow-hidden relative border-t-4 border-[#4285F4] rounded-[50px] p-0">
                  <div className="p-10 pb-4 flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <motion.div 
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className={`p-4 rounded-2xl bg-white shadow-md border border-slate-50 ${PLATFORMS.find(p => p.id === activeTab)?.color}`}
                      >
                        {(() => {
                          const p = PLATFORMS.find(p => p.id === activeTab);
                          const Icon = { Twitter, Linkedin, Youtube, Instagram, Mail }[p?.icon as any] as any;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </motion.div>
                      <div>
                        <div className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none">{PLATFORMS.find(p => p.id === activeTab)?.label}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Harmonized Preview</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button className="p-4 bg-white/50 hover:bg-white rounded-2xl text-slate-500 transition-all shadow-sm"><Maximize2 className="w-5 h-5" /></button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => copyToClipboard(results?.[activeTab as keyof TransformationResult] || '', activeTab)}
                        className="px-10 py-4 bg-slate-950 text-white rounded-full text-[11px] font-black uppercase flex items-center space-x-3 shadow-2xl transition-all"
                      >
                        {copiedId === activeTab ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                        <span>{copiedId === activeTab ? 'Captured' : 'Capture'}</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="flex-1 p-10 pt-4 overflow-y-auto whitespace-pre-wrap text-slate-700 leading-relaxed font-medium text-xl scrollbar-hide selection:bg-indigo-100">
                    {results?.[activeTab as keyof TransformationResult]}
                  </div>

                  <div className="p-10 border-t border-slate-100/50 bg-white/10 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-[#34A853] mr-4 animate-pulse shadow-[0_0_10px_rgba(52,168,83,0.5)]" />
                      Silk Synthesis Verified
                    </div>
                    <div className="flex space-x-10 items-center">
                      <span>{results?.[activeTab as keyof TransformationResult]?.length} nodes</span>
                      <button className="text-[#4285F4] hover:text-[#4285F4]/80 transition-colors border-b-2 border-indigo-600/0 hover:border-indigo-600/50 pb-1">Export Stream</button>
                    </div>
                  </div>
                </TiltPanel>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Floating Action Menu */}
      <footer className="h-12 px-10 flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase tracking-[0.4em] opacity-40">
         <div className="flex items-center space-x-4">
            <Layers className="w-3 h-3 text-[#4285F4]" />
            <span>Harmonized AI Synthesis</span>
         </div>
         <div className="flex space-x-10">
            <a href="#" className="hover:text-[#4285F4] transition-colors">Neural Policy</a>
            <a href="#" className="hover:text-[#4285F4] transition-colors">Citadel Docs</a>
         </div>
      </footer>
    </div>
  );
};
