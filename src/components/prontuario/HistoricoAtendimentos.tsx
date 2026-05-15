import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Plus, FileText, Paperclip, ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '../../store';
import { Paciente, Atendimento } from '../../types';
import { Modal } from '../ui/Modal.tsx';
import { FormAtendimento } from './FormAtendimento.tsx';

const procLabel: Record<string, string> = {
  consulta: 'Consulta', limpeza: 'Limpeza', extracao: 'Extração', restauracao: 'Restauração',
  canal: 'Canal', implante: 'Implante', ortodontia: 'Ortodontia', clareamento: 'Clareamento', protese: 'Prótese', outro: 'Outro',
};

interface Props { paciente: Paciente; }

export function HistoricoAtendimentos({ paciente }: Props) {
  const { atendimentos, dentistas } = useStore();
  const [modalNovo, setModalNovo] = useState(false);
  const [expandido, setExpandido] = useState<string | null>(null);

  const lista = atendimentos
    .filter(a => a.pacienteId === paciente.id)
    .sort((a, b) => b.data.localeCompare(a.data));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title flex items-center gap-2"><FileText size={16} />Histórico de Atendimentos</h3>
        <button className="btn-primary text-xs" onClick={() => setModalNovo(true)}>
          <Plus size={14} /> Novo Atendimento
        </button>
      </div>

      {lista.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <FileText size={32} className="mx-auto mb-2 opacity-40" />
          <p className="text-sm">Nenhum atendimento registrado</p>
        </div>
      ) : (
        <div className="space-y-3">
          {lista.map((a) => {
            const den = dentistas.find(d => d.id === a.dentistaId);
            const isOpen = expandido === a.id;
            return (
              <div key={a.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
                  onClick={() => setExpandido(isOpen ? null : a.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText size={18} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {format(parseISO(a.data), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                      </p>
                      <p className="text-xs text-gray-500">{den?.nome} · {a.procedimentos.length} procedimento{a.procedimentos.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 p-4 space-y-3 bg-gray-50">
                    {/* Procedimentos */}
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Procedimentos</p>
                      <div className="space-y-1.5">
                        {a.procedimentos.map((p) => (
                          <div key={p.id} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 text-sm border border-gray-100">
                            <div>
                              <span className="font-medium text-gray-800">{procLabel[p.tipo] ?? p.tipo}</span>
                              {p.descricao && <span className="text-gray-500"> — {p.descricao}</span>}
                              {p.dentes && p.dentes.length > 0 && (
                                <span className="text-gray-400 text-xs"> · dentes: {p.dentes.join(', ')}</span>
                              )}
                            </div>
                            <span className="font-semibold text-gray-700">R$ {p.valor.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Anotações */}
                    {a.anotacoes && (
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Anotações clínicas</p>
                        <p className="text-sm text-gray-700 bg-white rounded-lg px-3 py-2 border border-gray-100">{a.anotacoes}</p>
                      </div>
                    )}

                    {/* Exames */}
                    {a.exames && a.exames.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Exames / Imagens</p>
                        <div className="flex flex-wrap gap-2">
                          {a.exames.map((e) => (
                            <a key={e.id} href={e.url} target="_blank" rel="noreferrer"
                              className="flex items-center gap-1.5 text-xs text-blue-600 hover:underline bg-white border border-gray-200 rounded-lg px-3 py-1.5">
                              <Paperclip size={12} />{e.nome}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal open={modalNovo} onClose={() => setModalNovo(false)} title="Registrar Atendimento" size="lg">
        <FormAtendimento paciente={paciente} onSuccess={() => setModalNovo(false)} />
      </Modal>
    </div>
  );
}
