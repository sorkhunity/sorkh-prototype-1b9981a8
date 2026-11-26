import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { INITIAL_PROFILES, INITIAL_PROJECTS, PRICING_PLANS } from './data/mockData';
import { Project, UserProfile, PricingPlan } from './types';
import { 
  Sparkles, Plus, Search, Filter, ArrowUpRight, 
  CheckCircle2, Clock, AlertTriangle, ShieldCheck, 
  DollarSign, ShoppingCart, Eye, Heart, MessageSquare, 
  Sliders, User, CreditCard, Home, RefreshCw, X, 
  Check, Trash2, Edit, ChevronRight, Download, Send
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_PROFILES.sara);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Project Form State
  const [newTitle, setNewTitle] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [newRoomType, setNewRoomType] = useState('پذیرایی و نشیمن');
  const [newArea, setNewArea] = useState(100);
  const [newP1Name, setNewP1Name] = useState('شخص اول');
  const [newP1Style, setNewP1Style] = useState('مدرن مینیمال');
  const [newP2Name, setNewP2Name] = useState('شخص دوم');
  const [newP2Style, setNewP2Style] = useState('نئوکلاسیک');

  // AI Briefing State
  const [briefingPrompt, setBriefingPrompt] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newProj: Project = {
      id: 'proj_' + Date.now(),
      title: newTitle,
      clientName: newClientName || currentUser.name,
      roomType: newRoomType,
      areaSqm: Number(newArea) || 90,
      partner1Name: newP1Name,
      partner1Style: newP1Style,
      partner2Name: newP2Name,
      partner2Style: newP2Style,
      conflictScore: Math.floor(Math.random() * 40) + 40,
      status: 'ai_processing',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      renderImages: [
        '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
        '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
      ],
      floorPlanUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
      colorPalette: {
        primaryName: 'سبز زیتونی آرک‌فلو',
        primaryHex: '#1E3F20',
        secondaryName: 'خاکی گرم',
        secondaryHex: '#D4A373',
        accentName: 'سفالی تیره',
        accentHex: '#BC6C25',
        neutralName: 'بژ روشن',
        neutralHex: '#FAEDCD'
      },
      shoppingList: [
        { id: 'sh_n1', name: 'مبل ال مدرن تودوزی کتان', category: 'مبلمان', priceToman: 52000000, store: 'مبل ایران', purchased: false },
        { id: 'sh_n2', name: 'میز ناهارخوری چوب راش ۶ نفره', category: 'مبلمان', priceToman: 28500000, store: 'چوبسازان', purchased: false },
        { id: 'sh_n3', name: 'فرش دستباف گونه مدرن طرح ابریشم', category: 'پوشش کف', priceToman: 19500000, store: 'سرای فرش', purchased: false }
      ],
      aiRecommendations: [
        'تلفیق سبک‌های مورد علاقه شما از طریق پالت رنگی خنثی با تاکیدی‌های سبز تیره.',
        'استفاده از مبلمان مدولار برای تطبیق با ابعاد ' + newArea + ' متری فضا.'
      ],
      ownerId: currentUser.id
    };

    setProjects([newProj, ...projects]);
    setIsNewProjectModalOpen(false);
    setNewTitle('');
    showToast('پروژه جدید با موفقیت ایجاد شد و در صف هوش مصنوعی قرار گرفت.');
  };

  const handleToggleShoppingItem = (projectId: string, itemId: string) => {
    setProjects(projects.map(p => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        shoppingList: p.shoppingList.map(item => item.id === itemId ? { ...item, purchased: !item.purchased } : item)
      };
    }));
    if (selectedProject && selectedProject.id === projectId) {
      setSelectedProject(prev => prev ? {
        ...prev,
        shoppingList: prev.shoppingList.map(item => item.id === itemId ? { ...item, purchased: !item.purchased } : item)
      } : null);
    }
  };

  const handleRunAiBriefing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefingPrompt.trim()) return;
    setAiGenerating(true);
    setAiResult(null);

    setTimeout(() => {
      setAiGenerating(false);
      setAiResult(`بر اساس درخواست شما («${briefingPrompt}»): سیستم آرک‌فلو تحلیل کرد که بهترین راهکار برای ایجاد تعادل بین سلیقه مدرن و کلاسیک، استفاده از متریال‌های ترکیبی چوب طبیعی و فلز مشکی مات است. پالت رنگی پیشنهادی: سبز زیتونی تیره به عنوان رنگ اصلی همراه با کرم خنثی.`);
      showToast('تحلیل هوش مصنوعی آرک‌فلو با موفقیت انجام شد.');
    }, 1500);
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.roomType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-dvh bg-stone-50 text-stone-900 font-sans flex flex-col selection:bg-[#1E3F20] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 end-6 z-50 bg-[#1E3F20] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-fade-in border border-[#2D6A4F]">
          <CheckCircle2 className="w-5 h-5 text-[#D4A373]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currentUser={currentUser}
        onSwitchUser={(user) => {
          setCurrentUser(user);
          showToast(`پروفایل کاربری به «${user.name}» تغییر یافت.`);
        }}
        onNewProject={() => setIsNewProjectModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: DASHBOARD */}
        {currentTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#1E3F20] to-[#2D6A4F] text-white p-8 md:p-12 shadow-xl">
              <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg')` }} />
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#FAEDCD] text-xs font-medium border border-white/20">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>حل هوشمند اختلاف سلیقه زوجین در دکوراسیون</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                  خانه‌ای که هر دو عاشقش خواهید بود
                </h1>
                <p className="text-stone-200 text-sm md:text-base font-light leading-relaxed">
                  با هوش مصنوعی آرک‌فلو، سلیقه‌های متفاوت در دکوراسیون داخلی را تلفیق کنید، تری‌دی‌رندر اختصاصی بگیرید و لیست خرید بی‌نقص بسازید.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => setIsNewProjectModalOpen(true)}
                    className="bg-[#D4A373] hover:bg-[#c39363] text-[#1A202C] font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>شروع پروژه جدید</span>
                  </button>
                  <button
                    onClick={() => setCurrentTab('ai-engine')}
                    className="bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3 rounded-xl text-sm transition-all backdrop-blur-md border border-white/30 flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4A373]" />
                    <span>دستیار هوش مصنوعی</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Filters & Search Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
              <div className="relative w-full md:w-96">
                <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="جستجو در پروژه‌ها، نام کارفرما یا نوع فضا..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full ps-10 pe-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1E3F20]"
                />
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <span className="text-xs text-stone-500 font-medium">تعداد پروژه‌ها: {filteredProjects.length}</span>
                <div className="h-6 w-[1px] bg-stone-200" />
                <button 
                  onClick={() => setIsNewProjectModalOpen(true)}
                  className="text-xs font-semibold text-[#1E3F20] bg-[#FAEDCD] px-3.5 py-2 rounded-lg hover:bg-[#f3e5b8] transition-colors"
                >
                  + افزودن پروژه
                </button>
              </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-4">
                <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-stone-800">پروژه‌ای یافت نشد</h3>
                <p className="text-sm text-stone-500 max-w-md mx-auto">هیچ پروژه‌ای با عبارت جستجوشده مطابقت ندارد. می‌توانید پروژه جدیدی ایجاد کنید.</p>
                <button
                  onClick={() => { setSearchQuery(''); setIsNewProjectModalOpen(true); }}
                  className="inline-flex items-center gap-2 bg-[#1E3F20] text-white px-5 py-2.5 rounded-xl text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span>ساخت اولین پروژه</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      {/* Thumbnail Image */}
                      <div className="relative h-48 overflow-hidden bg-stone-100">
                        <img 
                          src={project.renderImages[0] || '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg'} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute top-3 start-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-xs ${
                            project.status === 'ready_for_review' ? 'bg-emerald-500/90 text-white' :
                            project.status === 'ai_processing' ? 'bg-amber-500/90 text-white' : 'bg-blue-500/90 text-white'
                          }`}>
                            {project.status === 'ready_for_review' ? 'آماده بررسی' : 
                             project.status === 'ai_processing' ? 'در حال پردازش AI' : 'تکمیل شده'}
                          </span>
                        </div>
                        <div className="absolute bottom-3 start-3 end-3 text-white flex items-center justify-between">
                          <span className="text-xs bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg">
                            {project.roomType} • {project.areaSqm} مترمربع
                          </span>
                          <span className="text-xs text-[#FAEDCD] font-medium">
                            اختلاف سلیقه: {project.conflictScore}%
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#1E3F20] transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs text-stone-500 mt-1">کارفرما: {project.clientName}</p>
                        </div>

                        {/* Partner Comparison Badges */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
                          <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                            <span className="text-[10px] text-stone-400 block font-medium">سلیقه {project.partner1Name}</span>
                            <span className="text-xs font-bold text-stone-800 truncate block mt-0.5">{project.partner1Style}</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                            <span className="text-[10px] text-stone-400 block font-medium">سلیقه {project.partner2Name}</span>
                            <span className="text-xs font-bold text-stone-800 truncate block mt-0.5">{project.partner2Style}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 py-4 bg-stone-50/50 border-t border-stone-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-stone-500">
                        <ShoppingCart className="w-3.5 h-3.5 text-[#D4A373]" />
                        <span>{project.shoppingList.filter(i => i.purchased).length} از {project.shoppingList.length} خرید</span>
                      </div>
                      <span className="text-xs font-semibold text-[#1E3F20] flex items-center gap-1 group-hover:translate-x-[-2px] transition-transform">
                        مشاهده جزئیات
                        <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BRIEFING */}
        {currentTab === 'briefing' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FAEDCD] flex items-center justify-center text-[#1E3F20]">
                  <Sliders className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-stone-900">بریفینگ هوشمند خانواده</h2>
                  <p className="text-sm text-stone-500">اختلاف نظرهای دکوراسیون را وارد کنید تا هوش مصنوعی آرک‌فلو بهترین راهکار را ارائه دهد.</p>
                </div>
              </div>

              <form onSubmit={handleRunAiBriefing} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-2">توضیح چالش یا اختلاف سلیقه بین زوجین</label>
                  <textarea
                    rows={4}
                    value={briefingPrompt}
                    onChange={(e) => setBriefingPrompt(e.target.value)}
                    placeholder="مثلا: شوهر من عاشق مبل‌های چستر کلاسیک تیره است ولی من سبک اسکاندیناوی روشن و مینیمال دوست دارم. چطور پذیرایی ۱۰۰ متری را بچینیم؟"
                    className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1E3F20]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={aiGenerating}
                  className="w-full bg-[#1E3F20] hover:bg-[#2D6A4F] text-white font-bold py-3.5 rounded-2xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {aiGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>در حال تحلیل و سنتز هوش مصنوعی...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#D4A373]" />
                      <span>حل اختلاف و تولید بریف هماهنگ</span>
                    </>
                  )}
                </button>
              </form>

              {aiResult && (
                <div className="p-6 rounded-2xl bg-[#FAEDCD]/50 border border-[#D4A373]/30 space-y-3 animate-fade-in">
                  <div className="flex items-center gap-2 text-[#1E3F20] font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#1E3F20]" />
                    <span>نتیجه تحلیل و راهکار آرک‌فلو</span>
                  </div>
                  <p className="text-stone-800 text-sm leading-relaxed">{aiResult}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: AI ENGINE */}
        {currentTab === 'ai-engine' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div className="bg-gradient-to-br from-[#1E3F20] to-[#2D6A4F] text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#FAEDCD] border border-white/20">
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>موتور هوش مصنوعی مولد رندر و متریال</span>
              </div>
              <h2 className="text-3xl font-black">دستیار تخصصی طراحی داخلی</h2>
              <p className="text-stone-200 text-sm font-light leading-relaxed max-w-xl">
                با اتصال به موتور هوش مصنوعی آرک‌فلو، در کسری از ثانیه نقشه‌های دو بعدی را به تری‌دی‌رندرهای عکاسانه با ترکیب سبک‌های زوجین تبدیل کنید.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#D4A373] text-[#1A202C] flex items-center justify-center font-bold">۰۱</div>
                  <h3 className="font-bold text-sm">سنتز سلیقه دو طرف</h3>
                  <p className="text-xs text-stone-300 font-light">ترکیب متریال چوب گرم و فلز مدرن بدون تنش.</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#D4A373] text-[#1A202C] flex items-center justify-center font-bold">۰۲</div>
                  <h3 className="font-bold text-sm">تولید لیست خرید دقیق</h3>
                  <p className="text-xs text-stone-300 font-light">استخراج لوازم با قیمت روز بازار ایران.</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#D4A373] text-[#1A202C] flex items-center justify-center font-bold">۰۳</div>
                  <h3 className="font-bold text-sm">برآورد هزینه و بودجه</h3>
                  <p className="text-xs text-stone-300 font-light">مدیریت هزینه‌ها بر اساس تورم و موجودی بازار.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRICING */}
        {currentTab === 'pricing' && (
          <div className="max-w-5xl mx-auto space-y-12 animate-fade-in py-6">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl font-black text-stone-900">تعرفه‌ها و اشتراک‌های آرک‌فلو</h2>
              <p className="text-stone-600 text-sm">پکیج متناسب با نیاز خود یا پروژه معماری‌تان را انتخاب کنید.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRICING_PLANS.map((plan) => (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-3xl p-8 border ${plan.isPopular ? 'border-[#1E3F20] shadow-xl ring-2 ring-[#1E3F20]/20 relative' : 'border-stone-200 shadow-sm'} flex flex-col justify-between`}
                >
                  {plan.isPopular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#1E3F20] text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                      محبوب‌ترین انتخاب زوجین
                    </span>
                  )}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-stone-900">{plan.name}</h3>
                      <p className="text-xs text-stone-500 mt-1">{plan.description}</p>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-[#1E3F20]">{plan.priceToman}</span>
                      <span className="text-xs text-stone-500 font-medium">تومان / پروژه</span>
                    </div>

                    <ul className="space-y-3 pt-4 border-t border-stone-100">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs text-stone-700">
                          <Check className="w-4 h-4 text-[#1E3F20] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => showToast(`اشتراک «${plan.name}» با موفقیت فعال شد.`)}
                    className={`mt-8 w-full py-3.5 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                      plan.isPopular 
                        ? 'bg-[#1E3F20] hover:bg-[#2D6A4F] text-white shadow-md' 
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                    }`}
                  >
                    انتخاب پلن
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PROFILE */}
        {currentTab === 'profile' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                  <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-stone-900">{currentUser.name}</h2>
                  <p className="text-sm text-stone-500">{currentUser.role}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-[#FAEDCD] text-[#1E3F20] text-xs font-bold rounded-full">
                    اشتراک فعلی: {currentUser.plan}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100 space-y-4">
                <h3 className="font-bold text-stone-800 text-sm">تغییر پرسونا (حالت دمو)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => {
                      setCurrentUser(INITIAL_PROFILES.sara);
                      showToast('تغییر به پرسونا: سارا احمدی (کاربر خانگی)');
                    }}
                    className={`p-4 rounded-2xl border text-start flex items-center gap-3 transition-all ${currentUser.id === INITIAL_PROFILES.sara.id ? 'border-[#1E3F20] bg-[#FAEDCD]/30 font-bold' : 'border-stone-200 hover:border-stone-300'}`}
                  >
                    <img src={INITIAL_PROFILES.sara.avatarUrl} className="w-10 h-10 rounded-xl object-cover" alt="" />
                    <div>
                      <span className="text-sm block">سارا احمدی</span>
                      <span className="text-xs text-stone-500 font-normal">مدیر مارکتینگ (کاربر خانگی)</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setCurrentUser(INITIAL_PROFILES.arman);
                      showToast('تغییر به پرسونا: آرمان فریدونی (معمار ارشد)');
                    }}
                    className={`p-4 rounded-2xl border text-start flex items-center gap-3 transition-all ${currentUser.id === INITIAL_PROFILES.arman.id ? 'border-[#1E3F20] bg-[#FAEDCD]/30 font-bold' : 'border-stone-200 hover:border-stone-300'}`}
                  >
                    <img src={INITIAL_PROFILES.arman.avatarUrl} className="w-10 h-10 rounded-xl object-cover" alt="" />
                    <div>
                      <span className="text-sm block">آرمان فریدونی</span>
                      <span className="text-xs text-stone-500 font-normal">معمار و طراح فریلنسر</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in flex flex-col">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between z-10">
              <div>
                <span className="text-xs text-stone-500 font-medium">{selectedProject.roomType} • {selectedProject.areaSqm} مترمربع</span>
                <h2 className="text-xl font-bold text-stone-900">{selectedProject.title}</h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-8">
              {/* Renders Gallery */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-800 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  <span>تری‌دی‌رندرهای ترکیبی هوش مصنوعی</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProject.renderImages.map((img, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden h-56 bg-stone-100 border border-stone-200 shadow-xs">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Conflict & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                  <span className="text-xs font-bold text-[#D4A373] uppercase tracking-wider">اختلاف سلیقه زوجین</span>
                  <div className="flex justify-between text-xs text-stone-600 font-medium">
                    <span>{selectedProject.partner1Name}: {selectedProject.partner1Style}</span>
                    <span>{selectedProject.partner2Name}: {selectedProject.partner2Style}</span>
                  </div>
                  <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-[#1E3F20] h-full" style={{ width: `${selectedProject.conflictScore}%` }} />
                  </div>
                  <span className="text-[11px] text-stone-400 block text-end">شاخص حل اختلاف: {selectedProject.conflictScore}%</span>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAEDCD]/40 border border-[#D4A373]/30 space-y-2">
                  <span className="text-xs font-bold text-[#1E3F20] uppercase tracking-wider">توصیه‌های کلیدی آرک‌فلو</span>
                  <ul className="space-y-1.5">
                    {selectedProject.aiRecommendations.map((rec, i) => (
                      <li key={i} className="text-xs text-stone-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3F20] shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Shopping List */}
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-stone-800 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-[#D4A373]" />
                    <span>لیست خرید و تامین تجهیزات</span>
                  </h3>
                  <span className="text-xs bg-stone-100 px-3 py-1 rounded-full text-stone-600 font-medium">
                    مجموع کل: {selectedProject.shoppingList.reduce((acc, i) => acc + i.priceToman, 0).toLocaleString()} تومان
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedProject.shoppingList.map((item) => (
                    <div 
                      key={item.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${item.purchased ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-stone-200'}`}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleShoppingItem(selectedProject.id, item.id)}
                          className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${item.purchased ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-stone-300 hover:border-stone-400'}`}
                        >
                          {item.purchased && <Check className="w-4 h-4" />}
                        </button>
                        <div>
                          <span className={`text-sm font-bold block ${item.purchased ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                            {item.name}
                          </span>
                          <span className="text-xs text-stone-500 font-light">{item.category} • فروشگاه: {item.store}</span>
                        </div>
                      </div>
                      <div className="text-end">
                        <span className="text-xs font-bold text-[#1E3F20] block">{(item.priceToman ?? 0).toLocaleString()} تومان</span>
                        <span className="text-[10px] text-stone-400">{item.purchased ? 'خریداری شده' : 'در انتظار تامین'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-stone-50 px-6 py-4 border-t border-stone-200 flex items-center justify-end gap-3 z-10">
              <button
                onClick={() => setSelectedProject(null)}
                className="bg-stone-200 hover:bg-stone-300 text-stone-800 font-medium px-5 py-2.5 rounded-xl text-sm transition-all"
              >
                بستن
              </button>
              <button
                onClick={() => {
                  showToast('گزارش کامل پروژه با موفقیت صادر شد.');
                  setSelectedProject(null);
                }}
                className="bg-[#1E3F20] hover:bg-[#2D6A4F] text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>دانلود خروجی PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW PROJECT MODAL */}
      {isNewProjectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl animate-fade-in space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-stone-900">ایجاد پروژه جدید دکوراسیون</h2>
              <button onClick={() => setIsNewProjectModalOpen(false)} className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">عنوان پروژه</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثلا: طراحی داخلی آپارتمان الهیه"
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1E3F20]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">نوع فضا</label>
                  <input
                    type="text"
                    value={newRoomType}
                    onChange={(e) => setNewRoomType(e.target.value)}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">متراژ (مترمربع)</label>
                  <input
                    type="number"
                    value={newArea}
                    onChange={(e) => setNewArea(Number(e.target.value))}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">نام و سلیقه شخص اول</label>
                  <input
                    type="text"
                    value={newP1Name}
                    onChange={(e) => setNewP1Name(e.target.value)}
                    placeholder="نام"
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs mb-2"
                  />
                  <input
                    type="text"
                    value={newP1Style}
                    onChange={(e) => setNewP1Style(e.target.value)}
                    placeholder="سبک (مثلا مدرن)"
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">نام و سلیقه شخص دوم</label>
                  <input
                    type="text"
                    value={newP2Name}
                    onChange={(e) => setNewP2Name(e.target.value)}
                    placeholder="نام"
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs mb-2"
                  />
                  <input
                    type="text"
                    value={newP2Style}
                    onChange={(e) => setNewP2Style(e.target.value)}
                    placeholder="سبک (مثلا کلاسیک)"
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewProjectModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-stone-100 text-stone-700 text-sm font-medium"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#1E3F20] text-white text-sm font-bold shadow-md hover:bg-[#2D6A4F]"
                >
                  ایجاد پروژه و پردازش AI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 py-8 px-4 text-center text-xs text-stone-500 space-y-2">
        <p>© ۱۴۰۳ آرک‌فلو (ArcFlow). سامانه هوشمند طراحی داخلی و حل اختلاف دکوراسیون زوجین.</p>
        <p className="text-stone-400">طراحی شده با استانداردهای مدرن، هوش مصنوعی مولد و تجربه کاربری بومی‌سازی شده.</p>
      </footer>
    </div>
  );
}
