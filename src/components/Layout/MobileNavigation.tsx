// project/src/components/Layout/MobileNavigation.tsx
import React, { Fragment, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dialog, Transition } from '@headlessui/react';
import {
  MapIcon,
  ChartBarIcon,
  UserGroupIcon,
  UserIcon,
  HeartIcon,
  ShoppingBagIcon,
  CpuChipIcon,
  PlusCircleIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  PaperAirplaneIcon,
  XMarkIcon,
  Bars3Icon,
  ArrowRightOnRectangleIcon,
  BellIcon // <-- ИМПОРТ
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext'; // <-- ИМПОРТ
import { motion } from 'framer-motion';
import { BeamsBackground } from './BeamsBackground';

type NavItem = {
  name: string;
  to: string;
  icon: React.ElementType; 
  color?: string;
  admin?: boolean;
  protected?: boolean;
};

// ... (navigationConfig и NavCard остаются без изменений)
const navigationConfig: { [key: string]: NavItem[] & { title: string } } = {
  main: Object.assign(
    [
      { name: 'Персонажи', to: '/characters', icon: MapIcon, color: '#38bdf8' },
      { name: 'Рейтинг', to: '/rating', icon: ChartBarIcon, color: '#f59e0b' },
      { name: 'Пользовательские', to: '/user-characters', icon: UserGroupIcon, color: '#10b981' }
    ],
    { title: 'Основное' }
  ),
  library: Object.assign(
    [
      { name: 'Профиль', to: '/profile', icon: UserIcon, color: '#a78bfa' },
      { name: 'Избранное', to: '/favorites', icon: HeartIcon, color: '#f43f5e' },
      { name: 'Уведомления', to: '/notifications', icon: BellIcon, color: '#facc15' }
    ],
    { title: 'Библиотека' }
  ),
  services: Object.assign(
    [
      { name: 'Магазин', to: '/shop', icon: ShoppingBagIcon, color: '#ec4899' },
      { name: 'Заказать бота', to: '/order-bot', icon: CpuChipIcon, color: '#7c3aed' },
      { name: 'Предложить', to: '/submit-character', icon: PlusCircleIcon, color: '#34d399', protected: true }
    ],
    { title: 'Сервисы' }
  ),
  other: Object.assign(
    [
      { name: 'Поддержка', to: '/support', icon: ChatBubbleLeftRightIcon, color: '#facc15' },
      { name: 'Админ', to: '/admin', icon: ShieldCheckIcon, color: '#9ca3af', admin: true }
    ],
    { title: 'Прочее' }
  )
};

const NavCard: React.FC<{ item: NavItem; onClick: () => void }> = ({ item, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === item.to;
  const Icon = item.icon;
  const style = { '--button-color': item.color || '#ffffff' } as React.CSSProperties;

  return (
    <Link
      to={item.to}
      onClick={onClick}
      style={style}
      className={`relative group flex h-24 items-center justify-center rounded-2xl p-2
                 bg-black/20 border shadow-lg backdrop-blur-md
                 transition-all duration-300 overflow-hidden
                 ${isActive 
                    ? 'bg-[--button-color]/30 border-[--button-color]/50' 
                    : 'border-white/10'
                 }`}
    >
      <div
        className={`absolute -left-1/2 top-0 w-[150%] h-full
                   transition-opacity duration-400 ease-in-out
                   blur-2xl opacity-40 
                   ${isActive ? '!opacity-70' : ''}`}
        style={{ background: `radial-gradient(circle at 25% 50%, var(--button-color) 0%, transparent 50%)` }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
        <Icon className={`h-7 w-7 transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400'}`} />
        <span className={`text-xs font-bold tracking-wide transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-300'}`}>
          {item.name}
        </span>
      </div>
    </Link>
  );
};

const NavigationSection: React.FC<{
  title: string;
  links: NavItem[];
  user: any;
  onClick: () => void;
}> = ({ title, links, user, onClick }) => {
  const visible = links.filter((l) => (!l.admin || user?.role === 'admin') && (!l.protected || user));
  if (!visible.length) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
      <h3 className="px-2 mb-3 text-sm font-semibold text-white/60 uppercase tracking-wider">{title}</h3>
      <div className="grid grid-cols-3 gap-3">
        {visible.map((item) => (
            <NavCard key={item.name} item={item} onClick={onClick} />
        ))}
      </div>
    </motion.div>
  );
};


export function MobileNavigation({
  isMenuOpen,
  onMenuClick,
  onClose
}: {
  isMenuOpen: boolean;
  onMenuClick: () => void;
  onClose: () => void;
}) {
  const { user, logout } = useAuth();
  // ▼▼▼ ИЗМЕНЕНИЕ: Получаем уведомления ▼▼▼
  const { notifications } = useData();
  const hasUnread = notifications.some(n => !n.isRead);
  // ▲▲▲ КОНЕЦ ИЗМЕНЕНИЙ ▲▲▲

  const handleLogout = () => {
    onClose();
    setTimeout(() => logout?.(), 250);
  };

  return (
    <>
      <div className="lg:hidden fixed inset-x-0 bottom-4 flex justify-center z-50 pointer-events-none">
        {/* ▼▼▼ ИЗМЕНЕНИЕ: Обновляем нижнюю панель ▼▼▼ */}
        <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 35 }} className="pointer-events-auto flex items-center gap-2 p-2 rounded-2xl bg-black/20 backdrop-blur-lg border border-white/10">
          <Link to="/characters" className="flex items-center justify-center w-12 h-12 rounded-xl"><MapIcon className="w-6 h-6 text-white" /></Link>
          <Link to={user ? '/favorites' : '/login'} className="flex items-center justify-center w-12 h-12 rounded-xl"><HeartIcon className="w-6 h-6 text-white" /></Link>
          <Link to={user ? '/notifications' : '/login'} className="relative flex items-center justify-center w-12 h-12 rounded-xl">
            {hasUnread && <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-cyan-400"></div>}
            <BellIcon className="w-6 h-6 text-white" />
          </Link>
          <Link to={user ? '/profile' : '/login'} className="flex items-center justify-center w-12 h-12 rounded-xl"><UserIcon className="w-6 h-6 text-white" /></Link>
          <button onClick={onMenuClick} className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/10">
            <Bars3Icon className="w-6 h-6 text-white" />
          </button>
        </motion.div>
        {/* ▲▲▲ КОНЕЦ ИЗМЕНЕНИЙ ▲▲▲ */}
      </div>

      {/* ... (остальной код модального окна без изменений) */}
        <Transition.Root show={isMenuOpen} as={Fragment}>
        <Dialog as="div" className="relative z-[100] lg:hidden" onClose={onClose}>
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                <div className="fixed inset-0" />
            </Transition.Child>
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <Transition.Child as={Fragment} enter="transform transition ease-in-out duration-300" enterFrom="translate-x-full" enterTo="translate-x-0" leave="transform transition ease-in-out duration-300" leaveFrom="translate-x-0" leaveTo="translate-x-full">
                <Dialog.Panel className="pointer-events-auto fixed inset-0">
                  <BeamsBackground />
                  <div className="relative flex h-full flex-col p-4">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-shrink-0">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-md bg-gradient-to-tr from-[#7c3aed] to-[#06b6d4] flex items-center justify-center shadow-md">
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M4 6h16M4 12h16M4 18h16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                        <div>
                          <Dialog.Title className="text-lg font-semibold text-white tracking-tight">CAS Каталог</Dialog.Title>
                        </div>
                      </div>
                      <button onClick={onClose} className="p-2 rounded-md text-white/80 hover:text-white" aria-label="Закрыть меню"><XMarkIcon className="w-6 h-6" /></button>
                    </div>

                    <div className="relative mt-6 flex-1 space-y-6 overflow-y-auto no-scrollbar">
                      {Object.values(navigationConfig).map((section) => (
                        <NavigationSection key={section.title} title={section.title} links={section} user={user} onClick={onClose} />
                      ))}
                    </div>

                    <div className="mt-6 flex-shrink-0">
                       <div className="mb-3 flex gap-3">
                          <a href="https://t.me/cascharacter" target="_blank" rel="noreferrer" className="flex-1 text-sm py-3 rounded-xl bg-white/5 text-cyan-200 text-center font-semibold flex items-center justify-center gap-2">
                            <PaperAirplaneIcon className="w-5 h-5" /> Telegram
                          </a>
                          <button onClick={() => {}} className="flex-1 text-sm py-3 rounded-xl bg-white/5 text-pink-300 font-semibold">Поддержать</button>
                        </div>
                      {user ? (
                        <div className="bg-black/20 border border-white/10 rounded-xl p-3">
                          <div className="flex items-center justify-between gap-3">
                            <Link to="/profile" onClick={onClose} className="flex items-center gap-3">
                              <img src={user.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${user.username}`} alt={user.nickname} className="w-10 h-10 rounded-lg object-cover" />
                              <div>
                                <div className="text-sm font-semibold text-white">{user.nickname}</div>
                                <div className="text-xs text-white/60">Перейти в профиль</div>
                              </div>
                            </Link>
                            <button onClick={handleLogout} className="p-2 rounded-md bg-white/10 text-red-400 hover:bg-red-500/20">
                              <ArrowRightOnRectangleIcon className="w-6 h-6" />
                            </button>
                          </div>
                        </div>
                      ) : (
                         <div className="bg-black/20 border border-white/10 rounded-xl p-3">
                           <div className="flex items-center gap-3">
                              <Link to="/login" onClick={onClose} className="flex-1 text-center px-3 py-2 rounded-xl bg-white/10 text-white font-semibold">
                                Войти / Регистрация
                              </Link>
                            </div>
                         </div>
                      )}
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </>
  );
}
 
export default MobileNavigation;