// project/src/components/Layout/Sidebar.tsx

import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Compass, BarChart2, Briefcase, User, Heart, Bot, ShoppingBag, MessageSquare,
  LogOut, ChevronsLeft, ChevronsRight, Users, Bell 
} from 'lucide-react'; 
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext'; 
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
    { title: 'Основное', links: [
        { name: 'Персонажи', to: '/characters', icon: Compass, gradient: 'from-cyan-300 to-blue-400' },
        { name: 'Рейтинг', to: '/rating', icon: BarChart2, gradient: 'from-amber-300 to-orange-400' },
        { name: 'Персонажи пользователей', to: '/user-characters', icon: Users, gradient: 'from-green-300 to-emerald-400' },
    ]},
    { title: 'Библиотека', links: [
        { name: 'Профиль', to: '/profile', icon: User, gradient: 'from-green-300 to-emerald-400' },
        { name: 'Избранное', to: '/favorites', icon: Heart, gradient: 'from-red-300 to-pink-400' },
        { name: 'Уведомления', to: '/notifications', icon: Bell, gradient: 'from-yellow-300 to-orange-400' }, 
    ]},
    { title: 'Сервисы', links: [
        { name: 'Заказать бота', to: '/order-bot', icon: Bot, gradient: 'from-violet-300 to-purple-400' },
        { name: 'Магазин', to: '/shop', icon: ShoppingBag, gradient: 'from-pink-300 to-rose-400' },
        { name: 'Поддержка', to: '/support', icon: MessageSquare, gradient: 'from-blue-300 to-indigo-400' },
    ]},
    { title: 'Управление', admin: true, links: [
        { name: 'Админ панель', to: '/admin', icon: Briefcase, admin: true, gradient: 'from-slate-300 to-gray-400' },
    ]}
];

const NavItem = ({ item, isCollapsed, hasNotification }: { item: any, isCollapsed: boolean, hasNotification?: boolean }) => (
  <li>
    <NavLink
      to={item.to}
      title={isCollapsed ? item.name : ''}
      className={({ isActive }) => 
        `flex items-center p-3 rounded-xl transition-all duration-300 group relative overflow-hidden glass ${ isCollapsed ? 'justify-center w-14 h-14' : 'w-full space-x-3' } ${ isActive ? 'bg-white/10' : 'hover:bg-white/5' }`
      }
    >
      {({isActive}) => (
        <>
          <div className={`absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br ${item.gradient} rounded-full blur-2xl opacity-0 ${isActive ? 'opacity-50' : 'group-hover:opacity-40'} transition-opacity duration-300`}></div>
          <div className="relative z-10 flex items-center space-x-3">
            <item.icon className={`h-6 w-6 flex-shrink-0 transition-colors text-white`} />
            <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: -10 }} 
                transition={{ duration: 0.2, delay: 0.1 }} 
                className={`whitespace-nowrap font-semibold ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}
              >
                {item.name}
              </motion.span>
            )}
            </AnimatePresence>
          </div>
          {hasNotification && !isCollapsed && (
            <div className="absolute right-3 w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          )}
        </>
      )}
    </NavLink>
  </li>
);

interface SidebarProps {
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ isCollapsed, setCollapsed }: SidebarProps) {
  const { user, logout } = useAuth();
  const { notifications } = useData();
  const hasUnread = notifications.some(n => !n.isRead);

  return (
    <div className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex transition-all duration-300 ease-in-out ${isCollapsed ? 'lg:w-24' : 'lg:w-72'}`}>
        <div className="relative flex flex-col h-full p-4 w-full bg-background-primary/50 backdrop-blur-2xl border-r border-border-primary">
            
            <div className={`flex items-center flex-shrink-0 mb-8 h-12 transition-all duration-300 ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
              <Link to="/" className="flex items-center group">
                <span className={`font-bold tracking-tighter transition-all duration-300 ${isCollapsed ? 'text-transparent' : 'text-2xl text-text-primary'}`}>CAS Каталог</span>
              </Link>
            </div>
            
            <nav className="flex-1 space-y-6 overflow-y-auto custom-scrollbar">
            {navigation.map(category => {
                const visibleLinks = category.links.filter(link => !link.admin || user?.role === 'admin');
                if (visibleLinks.length === 0) return null;

                return (
                <div key={category.title}>
                    {!isCollapsed && <motion.h3 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="px-3 mb-2 text-xs font-semibold text-text-tertiary uppercase tracking-wider">{category.title}</motion.h3>}
                    <ul className={`space-y-2 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>{visibleLinks.map(item => <NavItem key={item.name} item={item} isCollapsed={isCollapsed} hasNotification={item.name === 'Уведомления' && hasUnread} />)}</ul>
                </div>
                );
            })}
            </nav>
            
            <div className="flex-shrink-0 mt-6 space-y-2">
              {user ? (
                <div className={`glass rounded-xl transition-all duration-300 ${isCollapsed ? 'p-2' : 'p-2.5'}`}>
                  <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
                    <img src={user.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${user.username}`} alt={user.nickname} className="w-9 h-9 rounded-full object-cover bg-slate-700 flex-shrink-0"/>
                    {!isCollapsed && (
                      <AnimatePresence>
                        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2, delay: 0.1 }} className="flex-1 overflow-hidden">
                            <p className="text-sm font-bold text-white truncate">{user.nickname}</p>
                            <p className="text-xs text-text-secondary truncate">@{user.username}</p>
                        </motion.div>
                      </AnimatePresence>
                    )}
                     {!isCollapsed && (
                        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} onClick={logout} className="p-2 text-text-secondary hover:text-red-400" title="Выйти">
                            <LogOut size={18} />
                        </motion.button>
                     )}
                  </div>
                </div>
              ) : (
                !isCollapsed &&
                <AnimatePresence>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                      <Link to="/login" className="w-full text-center block py-3 glass rounded-xl font-semibold bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 text-white hover:opacity-90 transition-opacity">
                        Войти
                      </Link>
                    </motion.div>
                </AnimatePresence>
              )}
               <button onClick={() => setCollapsed(!isCollapsed)} className={`w-full flex items-center p-3 rounded-xl text-text-secondary glass hover:text-text-primary transition-colors ${isCollapsed ? 'justify-center' : 'justify-start space-x-3'}`}>
                {isCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
                {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-semibold text-sm">Свернуть</motion.span>}
              </button>
            </div>
        </div>
    </div>
  );
}