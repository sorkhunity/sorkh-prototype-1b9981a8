import React from 'react';
import { 
  Home, 
  Sparkles, 
  Layers, 
  CreditCard, 
  User, 
  Plus, 
  Search, 
  Bell, 
  ChevronDown, 
  Users, 
  Sliders, 
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: UserProfile;
  onSwitchUser: (user: UserProfile) => void;
  onNewProject: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  currentUser,
  onSwitchUser,
  onNewProject,
  searchQuery,
  setSearchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'داشبورد پروژه‌ها', icon: Home },
    { id: 'briefing', label: 'بریفینگ خانواده', icon: Sliders },
    { id: 'ai-engine', label: 'هوش مصنوعی آرک‌فلو', icon: Sparkles },
    { id: 'pricing', label: 'تعرفه‌ها و اشتراک', icon: CreditCard },
    { id: 'profile', label: 'پروفایل و پرسونا', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setCurrentTab('dashboard')} 
              className="flex items-center gap-3 text-start group focus:outline-hidden"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1E3F20] to-[#2D6A4F] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-[#1A202C] block">آرک‌فلو <span className="text-[#D4A373] font-normal text-xs px-2 py-0.5 rounded-full bg-[#FAEDCD]">نسخه ۲.۴</span></span>
                <span className="text-xs text-stone-500 block font-light">طراحی داخلی با هوش مصنوعی و حل اختلاف</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-white text-[#1E3F20] shadow-xs font-semibold'
                        : 'text-stone-600 hover:text-[#1E3F20] hover:bg-white/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#1E3F20]' : 'text-stone-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Actions & Persona Switcher */}
          <div className="hidden md:flex items-center gap-4">
            {/* New Project CTA */}
            <button
              onClick={onNewProject}
              className="flex items-center gap-2 bg-[#1E3F20] hover:bg-[#2D6A4F] text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all hover:shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>پروژه جدید</span>
            </button>

            {/* Persona Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 bg-stone-50 hover:bg-stone-100 border border-stone-200 px-3 py-2 rounded-xl transition-all cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-stone-300"
                />
                <div className="text-start hidden xl:block">
                  <div className="text-xs font-bold text-stone-900">{currentUser.name}</div>
                  <div className="text-[10px] text-stone-500">{currentUser.roleTitle}</div>
                </div>
                <ChevronDown className="w-4 h-4 text-stone-400" />
              </button>

              {userMenuOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-stone-200 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 pb-3 border-b border-stone-100">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">تغییر پرسونای نمایشی:</p>
                    <p className="text-xs text-stone-600">برای تست جریان‌های مختلف (سارا یا آرمان):</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => {
                        onSwitchUser({
                          id: 'sara',
                          name: 'سارا رضایی',
                          roleTitle: 'مدیر مارکتینگ (زوج خانه‌دار)',
                          personaType: 'sara',
                          avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
                          email: 'sara.rezaei@example.com'
                        });
                        setUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-start transition-all ${currentUser.personaType === 'sara' ? 'bg-[#FAEDCD]/60 border border-[#D4A373]/30' : 'hover:bg-stone-50'}`}
                    >
                      <img src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-bold text-stone-900">سارا رضایی (۳۵ ساله)</div>
                        <div className="text-[11px] text-stone-500">جریان: بازسازی و حل اختلاف سلیقه با همسر</div>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        onSwitchUser({
                          id: 'arman',
                          name: 'آرمان ناصری',
                          roleTitle: 'معمار ارشد و فریلنسر',
                          personaType: 'arman',
                          avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
                          email: 'arman.architect@example.com'
                        });
                        setUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-start transition-all ${currentUser.personaType === 'arman' ? 'bg-[#FAEDCD]/60 border border-[#D4A373]/30' : 'hover:bg-stone-50'}`}
                    >
                      <img src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-bold text-stone-900">آرمان ناصری (۴۲ ساله)</div>
                        <div className="text-[11px] text-stone-500">جریان: بریفینگ سریع کارفرما و رندرهای فریلنسری</div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onNewProject}
              className="bg-[#1E3F20] text-white p-2 rounded-xl text-xs font-medium"
            >
              <Plus className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-600 hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="py-2 border-b border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={currentUser.avatar} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <div className="text-xs font-bold text-stone-900">{currentUser.name}</div>
                <div className="text-[10px] text-stone-500">{currentUser.roleTitle}</div>
              </div>
            </div>
            <button 
              onClick={() => {
                const newPersona = currentUser.personaType === 'sara' ? {
                  id: 'arman',
                  name: 'آرمان ناصری',
                  roleTitle: 'معمار ارشد و فریلنسر',
                  personaType: 'arman' as const,
                  avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
                  email: 'arman.architect@example.com'
                } : {
                  id: 'sara',
                  name: 'سارا رضایی',
                  roleTitle: 'مدیر مارکتینگ (زوج خانه‌دار)',
                  personaType: 'sara' as const,
                  avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
                  email: 'sara.rezaei@example.com'
                };
                onSwitchUser(newPersona);
              }}
              className="text-xs text-[#BC6C25] font-semibold bg-[#FAEDCD] px-3 py-1.5 rounded-lg"
            >
              تغییر پرسونا
            </button>
          </div>

          <div className="space-y-1 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-[#1E3F20] text-white font-semibold' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
