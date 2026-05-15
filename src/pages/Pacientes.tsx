import { useState } from 'react';
import { UserPlus, Users, Phone, Mail, AlertTriangle, Heart } from 'lucide-react';
import { useStore } from '../store';
import { SearchBar } from '../components/ui/SearchBar.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Modal } from '../components/ui/Modal.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { FormPaciente } from '../components/pacientes/FormPaciente.tsx';
import { DetalhePaciente } from '../components/pacientes/DetalhePaciente.tsx';
import { Paciente } from '../types';

export default function Pacientes() {
  const { pacientes, deletePaciente } = useStore();
  const [busca, setBusca] = useState('');
  const [filtroStatus, setFiltroStatus] = useState<'todos' | 'ativo' | 'inativo'>('todos');
  const [modalNovo, setModalNovo] = useState(false);
  const [pacienteEditando, setPacienteEditando] = useState<Paciente | null>(null);
  const [pacienteDetalhe, setPacienteDetalhe] = useState<Paciente | null>(null);

  const filtrados = pacientes.filter((p) => {
    const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.cpf.includes(busca) || p.telefone.includes(busca);
    const matchStatus = filtroStatus === 'todos' ? true : filtroStatus === 'ativo' ? p.ativo : !p.ativo;
    return matchBusca && matchStatus;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="page-title">Pacientes</h1>
          <p className="text-sm text-gray-500 mt-0.5">{pacientes.filter(p => p.ativo).length} pacientes ativos</p>
        </div>
        <button className="btn-primary" onClick={() => setModalNovo(true)}>
          <UserPlus size={16} /> Novo Paciente
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar por nome, CPF ou telefone..." />
        </div>
        <div className="flex gap-2">
          {(['todos', 'ativo', 'inativo'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFiltroStatus(f)}
              className={`px-4 py-2 text-sm rounded-lg font-medium capitalize transition-colors ${
                filtroStatus === f ? 'bg-blue-600 text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f === 'todos' ? 'Todos' : f === 'ativo' ? 'Ativos' : 'Inativos'}
            </button>
          ))}
        </div>
      </div>

      {/* Tabela */}
      {filtrados.length === 0 ? (
        <EmptyState
          icon={<Users size={28} />}
          title="Nenhum paciente encontrado"
          description="Tente ajustar os filtros ou cadastre um novo paciente."
          action={<button className="btn-primary" onClick={() => setModalNovo(true)}><UserPlus size={16} />Novo Paciente</button>}
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Paciente</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Contato</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Convênio</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Alertas</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtrados.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs flex-shrink-0">
                          {p.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{p.nome}</p>
                          <p className="text-xs text-gray-400">{p.cpf}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1 text-gray-600"><Phone size={12} />{p.telefone}</span>
                        <span className="flex items-center gap-1 text-gray-400"><Mail size={12} />{p.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      {p.convenio ? <Badge color="blue">{p.convenio}</Badge> : <span className="text-gray-400">Particular</span>}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex gap-1.5">
                        {p.alergias && <span title={`Alergia: ${p.alergias}`}><AlertTriangle size={15} className="text-red-500" /></span>}
                        {p.historicoMedico && <span title={p.historicoMedico}><Heart size={15} className="text-orange-500" /></span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge color={p.ativo ? 'green' : 'gray'}>{p.ativo ? 'Ativo' : 'Inativo'}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setPacienteDetalhe(p)}
                          className="text-xs px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
                        >
                          Ver
                        </button>
                        <button
                          onClick={() => setPacienteEditando(p)}
                          className="text-xs px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium"
                        >
                          Editar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modais */}
      <Modal open={modalNovo} onClose={() => setModalNovo(false)} title="Novo Paciente" size="lg">
        <FormPaciente onSuccess={() => setModalNovo(false)} />
      </Modal>

      <Modal open={!!pacienteEditando} onClose={() => setPacienteEditando(null)} title="Editar Paciente" size="lg">
        {pacienteEditando && (
          <FormPaciente paciente={pacienteEditando} onSuccess={() => setPacienteEditando(null)} />
        )}
      </Modal>

      <Modal open={!!pacienteDetalhe} onClose={() => setPacienteDetalhe(null)} title="Ficha do Paciente" size="xl">
        {pacienteDetalhe && <DetalhePaciente paciente={pacienteDetalhe} />}
      </Modal>
    </div>
  );
}
