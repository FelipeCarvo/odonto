import { useState } from 'react';
import { useStore } from '../store';
import { Users, Clock, Shield, Plus, Edit2, Trash2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

type Aba = 'equipe' | 'horarios' | 'permissoes';

const perfilLabel: Record<string, string> = {
  admin: 'Administrador',
  dentista: 'Dentista',
  recepcionista: 'Recepcionista',
};

const perfilColor: Record<string, 'purple'|'blue'|'green'> = {
  admin: 'purple', dentista: 'blue', recepcionista: 'green',
};

const horarios = [
  { dentista: 'Dr. Carlos Mendes', seg: '08:00-17:00', ter: '08:00-17:00', qua: '08:00-12:00', qui: '08:00-17:00', sex: '08:00-16:00' },
  { dentista: 'Dra. Ana Paula Lima', seg: '09:00-18:00', ter: '09:00-18:00', qua: '09:00-18:00', qui: '—', sex: '09:00-15:00' },
  { dentista: 'Dr. Rafael Souza', seg: '—', ter: '10:00-19:00', qua: '10:00-19:00', qui: '10:00-19:00', sex: '10:00-17:00' },
];

export default function Configuracoes() {
  const { dentistas } = useStore();
  const [aba, setAba] = useState<Aba>('equipe');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Configurações</h1>
        <p className="text-sm text-gray-500 mt-0.5">Equipe, horários e controle de acesso</p>
      </div>

      {/* Abas */}
      <div className="flex gap-1 border-b border-gray-200">
        {([
          { key: 'equipe', label: 'Equipe', icon: Users },
          { key: 'horarios', label: 'Horários', icon: Clock },
          { key: 'permissoes', label: 'Permissões', icon: Shield },
        ] as const).map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setAba(key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              aba === key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon size={16} />{label}
          </button>
        ))}
      </div>

      {/* Equipe */}
      {aba === 'equipe' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button className="btn-primary"><Plus size={16} />Novo profissional</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dentistas.map((d) => (
              <div key={d.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: d.cor }}>
                    {d.nome.split(' ').slice(0, 2).map(n => n[0]).join('')}
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{d.nome}</h3>
                <p className="text-xs text-gray-500 mb-2">{d.especialidade} · {d.cro}</p>
                <div className="flex items-center gap-2">
                  <Badge color={perfilColor[d.perfil]}>{perfilLabel[d.perfil]}</Badge>
                  <Badge color={d.ativo ? 'green' : 'gray'}>{d.ativo ? 'Ativo' : 'Inativo'}</Badge>
                </div>
                <p className="text-xs text-gray-400 mt-2">{d.email}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Horários */}
      {aba === 'horarios' && (
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold text-gray-800">Grade de Horários da Equipe</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Profissional</th>
                  {['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map(d => (
                    <th key={d} className="text-center px-3 py-3 font-semibold text-gray-600">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {horarios.map((h) => (
                  <tr key={h.dentista} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">{h.dentista}</td>
                    {[h.seg, h.ter, h.qua, h.qui, h.sex].map((hora, i) => (
                      <td key={i} className="px-3 py-3 text-center">
                        <span className={`text-xs font-medium px-2 py-1 rounded-lg ${hora === '—' ? 'text-gray-300' : 'bg-blue-50 text-blue-700'}`}>
                          {hora}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Permissões */}
      {aba === 'permissoes' && (
        <div className="card p-5">
          <h3 className="section-title mb-4">Matriz de Permissões</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 font-semibold text-gray-600 pr-6">Funcionalidade</th>
                  <th className="text-center py-3 font-semibold text-purple-600 px-4">Admin</th>
                  <th className="text-center py-3 font-semibold text-blue-600 px-4">Dentista</th>
                  <th className="text-center py-3 font-semibold text-green-600 px-4">Recepcionista</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { func: 'Dashboard', admin: true, dentista: true, recepc: true },
                  { func: 'Pacientes (ver)', admin: true, dentista: true, recepc: true },
                  { func: 'Pacientes (editar)', admin: true, dentista: true, recepc: false },
                  { func: 'Agenda', admin: true, dentista: true, recepc: true },
                  { func: 'Prontuário', admin: true, dentista: true, recepc: false },
                  { func: 'Financeiro (ver)', admin: true, dentista: false, recepc: true },
                  { func: 'Financeiro (editar)', admin: true, dentista: false, recepc: false },
                  { func: 'Relatórios', admin: true, dentista: false, recepc: false },
                  { func: 'Configurações', admin: true, dentista: false, recepc: false },
                ].map((row) => (
                  <tr key={row.func} className="hover:bg-gray-50">
                    <td className="py-3 pr-6 font-medium text-gray-800">{row.func}</td>
                    {[row.admin, row.dentista, row.recepc].map((ok, i) => (
                      <td key={i} className="py-3 text-center">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          ok ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-300'
                        }`}>
                          {ok ? '✓' : '✗'}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
