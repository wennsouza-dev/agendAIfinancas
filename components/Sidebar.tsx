import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, X, Wallet } from 'lucide-react';

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobile, onClose }) => {
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/lancamentos', icon: Receipt, label: 'Lançamentos' },
    { path: '/relatorios', icon: PieChart, label: 'Relatórios' },
  ];

  return (
    <div className={`flex flex-col h-full ${mobile ? 'w-full' : 'w-64'} bg-slate-900 text-white shadow-xl`}>
      <div className="flex items-center justify-between h-16 px-6 bg-slate-950">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-500 p-1.5 rounded-lg">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">AgendaAI</span>
        </div>
        {mobile && (
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">
          Menu Principal
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={mobile ? onClose : undefined}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center px-4 py-3 bg-slate-800 rounded-xl">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-500 to-purple-500 flex items-center justify-center text-xs font-bold">
            JD
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">João da Silva</p>
            <p className="text-xs text-slate-400">Plano Pro</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;