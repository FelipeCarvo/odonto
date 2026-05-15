import { useState } from 'react';
import { useStore } from '../store';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { FileText, Plus, Search } from 'lucide-react';
import { SearchBar } from '../components/ui/SearchBar.tsx';
import { Modal } from '../components/ui/Modal.tsx';
import { Odontograma } from '../components/odontograma/Odontograma.tsx';
import { HistoricoAtendimentos } from '../components/prontuario/HistoricoAtendimentos.tsx';
import { Paciente } from '../types';

export default function Prontuario() {
  const { pacientes } = useStore();
  const [busca, setBusca] = useState('');
  const [pacienteSel, setPacienteSel] = useState<Paciente | null>(null);

  const filtrados = pacientes
    .filter(p => p.ativo)
    .filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()) || p.cpf.includes(busca));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Prontuário Odontológico</h1>
        <p className="text-sm text-gray-500 mt-0.5">Selecione um paciente para acessar o prontuário</p>
      </div>

      <div className="max-w-md">
        <SearchBar value={busca} onChange={setBusca} placeholder="Buscar paciente por nome ou CPF..." />
      </div>

      {!pacienteSel ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtrados.map((p) => (
            <button
              key={p.id}
              onClick={() => setPacienteSel(p)}
              className="card p-4 text-left hover:shadow-md hover:border-blue-200 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold mb-3 group-hover:bg-blue-200 transition-colors">
                {p.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <p className="font-semibold text-gray-900 text-sm leading-tight">{p.nome}</p>
              <p className="text-xs text-gray-400 mt-1">{p.cpf}</p>
              {p.convenio && <p className="text-xs text-blue-500 mt-1">{p.convenio}</p>}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Voltar + Header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPacienteSel(null)}
              className="btn-secondary text-sm"
            >
              ← Voltar
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{pacienteSel.nome}</h2>
              <p className="text-sm text-gray-500">{pacienteSel.cpf} · {pacienteSel.telefone}</p>
            </div>
          </div>

          {/* Odontograma */}
          <div className="card p-5">
            <h3 className="section-title mb-4">Odontograma</h3>
            <Odontograma pacienteId={pacienteSel.id} />
          </div>

          {/* Histórico */}
          <div className="card p-5">
            <HistoricoAtendimentos paciente={pacienteSel} />
          </div>
        </div>
      )}
    </div>
  );
}
