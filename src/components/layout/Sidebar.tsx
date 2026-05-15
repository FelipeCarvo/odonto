import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard, Users, Calendar, FileText,
  DollarSign, BarChart3, Settings, MessageSquare, X,
} from 'lucide-react';

const nav = [
  { to: '/',              icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/pacientes',     icon: Users,            label: 'Pacientes' },
  { to: '/agenda',        icon: Calendar,         label: 'Agenda' },
  { to: '/prontuario',    icon: FileText,         label: 'Prontuário' },
  { to: '/financeiro',    icon: DollarSign,       label: 'Financeiro' },
  { to: '/comunicacao',   icon: MessageSquare,    label: 'Comunicação' },
  { to: '/relatorios',    icon: BarChart3,        label: 'Relatórios' },
  { to: '/configuracoes', icon: Settings,         label: 'Configurações' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay móvel */}
      {open && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        'fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 flex flex-col transition-transform duration-300',
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      )}>
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">🦷</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm leading-none">OdontoSoft</p>
              <p className="text-gray-400 text-xs">CRM Odontológico</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white',
              )}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
              AD
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">Admin</p>
              <p className="text-gray-400 text-xs truncate">admin@clinica.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
