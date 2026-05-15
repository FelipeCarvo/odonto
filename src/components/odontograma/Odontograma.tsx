import { useState } from 'react';

// Numeração FDI — adulto 32 dentes
const DENTES_SUPERIOR = [18,17,16,15,14,13,12,11, 21,22,23,24,25,26,27,28];
const DENTES_INFERIOR = [48,47,46,45,44,43,42,41, 31,32,33,34,35,36,37,38];

type StatusDente = 'normal' | 'restaurado' | 'cariado' | 'ausente' | 'implante' | 'tratamento';

const cores: Record<StatusDente, string> = {
  normal:     '#ffffff',
  restaurado: '#60a5fa',
  cariado:    '#fbbf24',
  ausente:    '#fee2e2',
  implante:   '#a78bfa',
  tratamento: '#86efac',
};

const labelStatus: Record<StatusDente, string> = {
  normal: 'Normal', restaurado: 'Restaurado', cariado: 'Cariado',
  ausente: 'Ausente', implante: 'Implante', tratamento: 'Em tratamento',
};

interface Props { pacienteId: string; }

export function Odontograma({ pacienteId }: Props) {
  const [dentes, setDentes] = useState<Record<number, StatusDente>>({});
  const [statusSelecionado, setStatusSelecionado] = useState<StatusDente>('cariado');

  const clicarDente = (num: number) => {
    setDentes(prev => {
      const atual = prev[num] || 'normal';
      const novo = atual === statusSelecionado ? 'normal' : statusSelecionado;
      return { ...prev, [num]: novo };
    });
  };

  const renderDente = (num: number) => {
    const status = dentes[num] || 'normal';
    return (
      <button
        key={num}
        onClick={() => clicarDente(num)}
        title={`Dente ${num} — ${labelStatus[status]}`}
        className="flex flex-col items-center gap-0.5 group"
      >
        <svg width="32" height="36" viewBox="0 0 32 36">
          {/* Raiz */}
          <path d="M12 20 Q10 32 8 34 Q16 36 24 34 Q22 32 20 20 Z"
            fill={status === 'ausente' ? '#fecaca' : '#f3f4f6'}
            stroke={status === 'ausente' ? '#fca5a5' : '#d1d5db'}
            strokeWidth="1"
          />
          {/* Coroa */}
          <rect
            x="4" y="4" width="24" height="18" rx="6"
            fill={cores[status]}
            stroke={status === 'normal' ? '#d1d5db' : '#9ca3af'}
            strokeWidth="1.5"
            className="group-hover:stroke-blue-400 transition-colors"
          />
          {/* Número */}
          <text x="16" y="16" textAnchor="middle" fontSize="8" fill={status === 'normal' ? '#6b7280' : '#374151'} fontWeight="600">
            {num}
          </text>
          {/* Ícone de implante */}
          {status === 'implante' && (
            <circle cx="16" cy="13" r="5" fill="#8b5cf6" opacity="0.3" />
          )}
        </svg>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Legenda / seletor */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(cores) as StatusDente[]).map((s) => (
          <button
            key={s}
            onClick={() => setStatusSelecionado(s)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              statusSelecionado === s ? 'border-blue-400 shadow-sm ring-1 ring-blue-400' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="w-3 h-3 rounded-sm border border-gray-300 flex-shrink-0" style={{ background: cores[s] }} />
            {labelStatus[s]}
          </button>
        ))}
      </div>

      {/* Mapa */}
      <div className="bg-gray-50 rounded-xl p-4 overflow-x-auto">
        <div className="min-w-[520px]">
          {/* Superior */}
          <div className="flex justify-center mb-1">
            <span className="text-xs text-gray-400 font-medium">Superior</span>
          </div>
          <div className="flex justify-center gap-1 mb-6">
            {DENTES_SUPERIOR.map(renderDente)}
          </div>
          {/* Linha mediana */}
          <div className="border-t-2 border-dashed border-gray-300 my-2 relative">
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-gray-50 px-2 text-xs text-gray-400">linha média</span>
          </div>
          {/* Inferior */}
          <div className="flex justify-center gap-1 mt-6">
            {DENTES_INFERIOR.map(renderDente)}
          </div>
          <div className="flex justify-center mt-1">
            <span className="text-xs text-gray-400 font-medium">Inferior</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400">
        Clique em um dente para marcar como <b>{labelStatus[statusSelecionado]}</b>. Clique novamente para remover a marcação.
      </p>
    </div>
  );
}
