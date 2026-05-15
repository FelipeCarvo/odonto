import { useState } from 'react';
import { useStore } from '../store';
import { format } from 'date-fns';
import { MessageSquare, Bell, Send, Phone, Mail, CheckCheck } from 'lucide-react';

type Tipo = 'lembretes' | 'campanhas' | 'pos-atendimento';

const lembretes = [
  { id: 'l1', paciente: 'Maria Fernanda Costa', tipo: 'Confirmação de consulta', data: 'Hoje 08:00', canal: 'WhatsApp', status: 'enviado' },
  { id: 'l2', paciente: 'João Pedro Santos', tipo: 'Lembrete 24h antes', data: 'Hoje 09:00', canal: 'SMS', status: 'enviado' },
  { id: 'l3', paciente: 'Carla Oliveira Silva', tipo: 'Confirmação de consulta', data: 'Amanhã 10:00', canal: 'WhatsApp', status: 'pendente' },
  { id: 'l4', paciente: 'Roberto Almeida Neto', tipo: 'Lembrete 1h antes', data: 'Amanhã 11:00', canal: 'WhatsApp', status: 'pendente' },
];

const campanhas = [
  { id: 'c1', titulo: 'Campanha de Limpeza', descricao: 'Promoção de profilaxia para pacientes inativos há 6+ meses', destinatarios: 14, status: 'rascunho' },
  { id: 'c2', titulo: 'Check-up de Rotina', descricao: 'Lembrete para pacientes sem consulta há mais de 1 ano', destinatarios: 28, status: 'enviada' },
  { id: 'c3', titulo: 'Pós-Atendimento', descricao: 'Pesquisa de satisfação após consultas', destinatarios: 8, status: 'em_andamento' },
];

export default function Comunicacao() {
  const { pacientes, consultas } = useStore();
  const [aba, setAba] = useState<Tipo>('lembretes');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Comunicação</h1>
        <p className="text-sm text-gray-500 mt-0.5">Lembretes automáticos, campanhas e pós-atendimento</p>
      </div>

      {/* Cards resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <MessageSquare size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">32</p>
              <p className="text-xs text-gray-500">Mensagens enviadas hoje</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">8</p>
              <p className="text-xs text-gray-500">Lembretes agendados</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <CheckCheck size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">87%</p>
              <p className="text-xs text-gray-500">Taxa de confirmação</p>
            </div>
          </div>
        </div>
      </div>

      {/* Abas */}
      <div className="flex gap-1 border-b border-gray-200">
        {([
          { key: 'lembretes', label: 'Lembretes' },
          { key: 'campanhas', label: 'Campanhas' },
          { key: 'pos-atendimento', label: 'Pós-Atendimento' },
        ] as const).map(({ key, label }) => (
          <button key={key} onClick={() => setAba(key)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              aba === key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Lembretes */}
      {aba === 'lembretes' && (
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Lembretes de Consulta</h3>
            <button className="btn-primary text-xs"><Send size={13} />Enviar todos pendentes</button>
          </div>
          <div className="divide-y divide-gray-100">
            {lembretes.map((l) => (
              <div key={l.id} className="flex items-center gap-4 p-4">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                  l.canal === 'WhatsApp' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {l.canal === 'WhatsApp' ? <MessageSquare size={16} className="text-green-600" /> : <Phone size={16} className="text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{l.paciente}</p>
                  <p className="text-xs text-gray-500">{l.tipo} · {l.data}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    l.status === 'enviado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {l.status === 'enviado' ? '✓ Enviado' : 'Pendente'}
                  </span>
                  {l.status === 'pendente' && (
                    <button className="text-xs px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      Enviar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Campanhas */}
      {aba === 'campanhas' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button className="btn-primary text-sm"><Send size={15} />Nova Campanha</button>
          </div>
          {campanhas.map((c) => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{c.titulo}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      c.status === 'enviada' ? 'bg-green-100 text-green-700' :
                      c.status === 'em_andamento' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {c.status === 'enviada' ? 'Enviada' : c.status === 'em_andamento' ? 'Em andamento' : 'Rascunho'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{c.descricao}</p>
                  <p className="text-xs text-gray-400 mt-2">{c.destinatarios} destinatários</p>
                </div>
                {c.status === 'rascunho' && (
                  <button className="btn-primary text-xs flex-shrink-0"><Send size={12} />Enviar campanha</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pós-atendimento */}
      {aba === 'pos-atendimento' && (
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="section-title mb-4">Pesquisa de Satisfação — Últimos Atendimentos</h3>
            <div className="space-y-3">
              {['Maria Fernanda Costa', 'João Pedro Santos', 'Carla Oliveira Silva'].map((nome, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{nome}</p>
                    <p className="text-xs text-gray-500">Atendimento ontem</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((s) => (
                        <span key={s} className={`text-lg ${s <= (5 - i) ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                      ))}
                    </div>
                    <button className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors">
                      <Mail size={12} className="inline mr-1" />Solicitar avaliação
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
