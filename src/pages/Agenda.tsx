import { useState } from 'react';
import { format, addDays, subDays, parseISO, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Plus, CalendarDays, Check, X, RefreshCw } from 'lucide-react';
import { useStore } from '../store';
import { Modal } from '../components/ui/Modal.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { FormConsulta } from '../components/agenda/FormConsulta.tsx';
import { Consulta } from '../types';

const HORARIOS = Array.from({ length: 19 }, (_, i) => {
  const h = Math.floor(i / 2) + 8;
  const m = i % 2 === 0 ? '00' : '30';
  return `${String(h).padStart(2, '0')}:${m}`;
});

const statusColor: Record<string, string> = {
  agendada:   'bg-blue-100 border-blue-300 text-blue-800',
  confirmada: 'bg-green-100 border-green-300 text-green-800',
  realizada:  'bg-gray-100 border-gray-300 text-gray-600',
  falta:      'bg-red-100 border-red-300 text-red-700',
  cancelada:  'bg-orange-100 border-orange-300 text-orange-700',
};

const statusLabel: Record<string, string> = {
  agendada: 'Agendada', confirmada: 'Confirmada', realizada: 'Realizada', falta: 'Falta', cancelada: 'Cancelada',
};

const procLabel: Record<string, string> = {
  consulta: 'Consulta', limpeza: 'Limpeza', extracao: 'Extração', restauracao: 'Restauração',
  canal: 'Canal', implante: 'Implante', ortodontia: 'Ortodontia', clareamento: 'Clareamento',
  protese: 'Prótese', outro: 'Outro',
};

export default function Agenda() {
  const { consultas, pacientes, dentistas, updateConsulta } = useStore();
  const [data, setData] = useState(new Date());
  const [modalNova, setModalNova] = useState(false);
  const [consultaSelecionada, setConsultaSelecionada] = useState<Consulta | null>(null);
  const [filtroDentista, setFiltroDentista] = useState('todos');

  const dataStr = format(data, 'yyyy-MM-dd');
  const consultasDia = consultas
    .filter((c) => c.data === dataStr && (filtroDentista === 'todos' || c.dentistaId === filtroDentista))
    .sort((a, b) => a.hora.localeCompare(b.hora));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="page-title">Agenda</h1>
          <p className="text-sm text-gray-500 mt-0.5 capitalize">
            {format(data, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>
        <button className="btn-primary" onClick={() => setModalNova(true)}>
          <Plus size={16} /> Nova Consulta
        </button>
      </div>

      {/* Navegação + Filtro */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="flex items-center gap-2">
          <button onClick={() => setData(subDays(data, 1))} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => setData(new Date())} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Hoje
          </button>
          <button onClick={() => setData(addDays(data, 1))} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>

        <input
          type="date"
          value={format(data, 'yyyy-MM-dd')}
          onChange={(e) => setData(new Date(e.target.value + 'T12:00:00'))}
          className="input !w-auto"
        />

        <select
          value={filtroDentista}
          onChange={(e) => setFiltroDentista(e.target.value)}
          className="input !w-auto"
        >
          <option value="todos">Todos os dentistas</option>
          {dentistas.map((d) => (
            <option key={d.id} value={d.id}>{d.nome}</option>
          ))}
        </select>
      </div>

      {/* Mini Semana */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, i) => {
          const dia = addDays(subDays(data, 3), i);
          const diaStr = format(dia, 'yyyy-MM-dd');
          const qtd = consultas.filter(c => c.data === diaStr).length;
          const isSelected = isSameDay(dia, data);
          return (
            <button
              key={i}
              onClick={() => setData(dia)}
              className={`flex flex-col items-center p-2 rounded-xl transition-colors ${
                isSelected ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <span className="text-xs font-medium capitalize">{format(dia, 'EEE', { locale: ptBR }).slice(0, 3)}</span>
              <span className="text-base font-bold mt-0.5">{format(dia, 'd')}</span>
              {qtd > 0 && (
                <span className={`text-xs mt-0.5 ${isSelected ? 'text-blue-200' : 'text-blue-500'}`}>{qtd}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Grade de horários */}
      <div className="card overflow-hidden">
        <div className="grid grid-cols-[80px_1fr] divide-x divide-gray-100">
          <div /> {/* header espaço */}
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-700">
              {consultasDia.length} consulta{consultasDia.length !== 1 ? 's' : ''} agendada{consultasDia.length !== 1 ? 's' : ''}
            </p>
          </div>

          {HORARIOS.map((hora) => {
            const consulta = consultasDia.find((c) => c.hora === hora);
            const pac = consulta ? pacientes.find(p => p.id === consulta.pacienteId) : null;
            const den = consulta ? dentistas.find(d => d.id === consulta.dentistaId) : null;
            return (
              <div key={hora} className="contents">
                <div className="px-3 py-3 text-xs text-gray-400 font-medium border-b border-gray-100 flex items-start justify-end">
                  {hora}
                </div>
                <div className="border-b border-gray-100 min-h-[52px] p-1.5">
                  {consulta && pac ? (
                    <button
                      onClick={() => setConsultaSelecionada(consulta)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all hover:shadow-sm ${statusColor[consulta.status]}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">{pac.nome}</span>
                        <span className="flex-shrink-0">{statusLabel[consulta.status]}</span>
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="opacity-75">{procLabel[consulta.procedimento]}</span>
                        {consulta.valor && <span className="font-medium">R$ {consulta.valor.toFixed(0)}</span>}
                      </div>
                      {den && <p className="opacity-60 mt-0.5">{den.nome}</p>}
                    </button>
                  ) : (
                    <button
                      onClick={() => setModalNova(true)}
                      className="w-full h-10 rounded-lg border-2 border-dashed border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all text-xs text-gray-300 hover:text-gray-400"
                    >
                      + agendar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal nova consulta */}
      <Modal open={modalNova} onClose={() => setModalNova(false)} title="Nova Consulta" size="md">
        <FormConsulta dataInicial={dataStr} onSuccess={() => setModalNova(false)} />
      </Modal>

      {/* Modal detalhe consulta */}
      <Modal
        open={!!consultaSelecionada}
        onClose={() => setConsultaSelecionada(null)}
        title="Detalhes da Consulta"
        size="sm"
      >
        {consultaSelecionada && (() => {
          const pac = pacientes.find(p => p.id === consultaSelecionada.pacienteId);
          const den = dentistas.find(d => d.id === consultaSelecionada.dentistaId);
          return (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Paciente</span><span className="font-medium">{pac?.nome}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Dentista</span><span className="font-medium">{den?.nome}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Data/Hora</span><span className="font-medium">{format(parseISO(consultaSelecionada.data), 'dd/MM/yyyy')} {consultaSelecionada.hora}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Procedimento</span><span className="font-medium">{procLabel[consultaSelecionada.procedimento]}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Duração</span><span className="font-medium">{consultaSelecionada.duracao} min</span></div>
                {consultaSelecionada.valor && <div className="flex justify-between"><span className="text-gray-500">Valor</span><span className="font-medium">R$ {consultaSelecionada.valor.toFixed(2)}</span></div>}
                {consultaSelecionada.observacoes && <div><span className="text-gray-500">Obs:</span> <span>{consultaSelecionada.observacoes}</span></div>}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Alterar status:</p>
                <div className="flex flex-wrap gap-2">
                  {(['confirmada', 'realizada', 'falta', 'cancelada'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => { updateConsulta(consultaSelecionada.id, { status: s }); setConsultaSelecionada(null); }}
                      className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 font-medium transition-colors"
                    >
                      {statusLabel[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
