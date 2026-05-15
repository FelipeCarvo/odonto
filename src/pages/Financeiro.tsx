import { useState } from 'react';
import { useStore } from '../store';
import { format, parseISO } from 'date-fns';
import { DollarSign, TrendingUp, Clock, CheckCircle, Plus, FileText } from 'lucide-react';
import { Modal } from '../components/ui/Modal.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { FormPagamento } from '../components/financeiro/FormPagamento.tsx';
import { FormOrcamento } from '../components/financeiro/FormOrcamento.tsx';

type Aba = 'pagamentos' | 'orcamentos';

const formaPagLabel: Record<string, string> = {
  dinheiro: 'Dinheiro', cartao_credito: 'Cartão Crédito', cartao_debito: 'Cartão Débito',
  pix: 'PIX', convenio: 'Convênio', boleto: 'Boleto',
};

const statusPagColor: Record<string, 'green'|'yellow'|'orange'|'red'> = {
  pago: 'green', pendente: 'yellow', parcial: 'orange', cancelado: 'red',
};

const statusOrcColor: Record<string, 'yellow'|'green'|'red'> = {
  pendente: 'yellow', aprovado: 'green', recusado: 'red',
};

export default function Financeiro() {
  const { pagamentos, orcamentos, pacientes, updatePagamento } = useStore();
  const [aba, setAba] = useState<Aba>('pagamentos');
  const [modalPag, setModalPag] = useState(false);
  const [modalOrc, setModalOrc] = useState(false);

  const totalRecebido = pagamentos.filter(p => p.status === 'pago').reduce((s, p) => s + p.valor, 0);
  const totalPendente = pagamentos.filter(p => p.status === 'pendente').reduce((s, p) => s + p.valor, 0);
  const totalOrcamentos = orcamentos.filter(o => o.status === 'aprovado').reduce((s, o) => s + o.total, 0);

  const kpis = [
    { label: 'Total Recebido', value: `R$ ${totalRecebido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: CheckCircle, color: 'green', bg: 'bg-green-50', iconColor: 'text-green-600' },
    { label: 'A Receber', value: `R$ ${totalPendente.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: Clock, color: 'yellow', bg: 'bg-yellow-50', iconColor: 'text-yellow-600' },
    { label: 'Orçamentos Aprovados', value: `R$ ${totalOrcamentos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: TrendingUp, color: 'blue', bg: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Total Pagamentos', value: pagamentos.length, icon: DollarSign, color: 'purple', bg: 'bg-purple-50', iconColor: 'text-purple-600' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <h1 className="page-title">Financeiro</h1>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => setModalOrc(true)}><FileText size={16} />Novo Orçamento</button>
          <button className="btn-primary" onClick={() => setModalPag(true)}><Plus size={16} />Registrar Pagamento</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, icon: Icon, bg, iconColor }) => (
          <div key={label} className="card p-4">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={iconColor} />
            </div>
            <p className="text-xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Abas */}
      <div className="flex gap-1 border-b border-gray-200">
        {(['pagamentos', 'orcamentos'] as Aba[]).map((a) => (
          <button
            key={a}
            onClick={() => setAba(a)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              aba === a ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {a === 'pagamentos' ? 'Pagamentos' : 'Orçamentos'}
          </button>
        ))}
      </div>

      {/* Tabela Pagamentos */}
      {aba === 'pagamentos' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Paciente</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Descrição</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Forma</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Data</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-600">Valor</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pagamentos.map((pg) => {
                  const pac = pacientes.find(p => p.id === pg.pacienteId);
                  return (
                    <tr key={pg.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900">{pac?.nome ?? '—'}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {pg.descricao}
                        {pg.parcelas && <span className="text-xs text-gray-400 ml-1">({pg.parcelaAtual}/{pg.parcelas}x)</span>}
                      </td>
                      <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{formaPagLabel[pg.formaPagamento]}</td>
                      <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{format(parseISO(pg.data), 'dd/MM/yyyy')}</td>
                      <td className="px-4 py-3 text-right font-semibold text-gray-800">
                        R$ {pg.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={statusPagColor[pg.status]}>{pg.status}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        {pg.status === 'pendente' && (
                          <button
                            onClick={() => updatePagamento(pg.id, { status: 'pago' })}
                            className="text-xs px-3 py-1 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium"
                          >
                            Marcar pago
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tabela Orçamentos */}
      {aba === 'orcamentos' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Paciente</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Data</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Validade</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Itens</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-600">Total</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orcamentos.map((o) => {
                  const pac = pacientes.find(p => p.id === o.pacienteId);
                  return (
                    <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900">{pac?.nome ?? '—'}</td>
                      <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{format(parseISO(o.data), 'dd/MM/yyyy')}</td>
                      <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{format(parseISO(o.validade), 'dd/MM/yyyy')}</td>
                      <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{o.itens.length} item{o.itens.length !== 1 ? 's' : ''}</td>
                      <td className="px-4 py-3 text-right font-semibold text-gray-800">
                        R$ {o.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={statusOrcColor[o.status]}>{o.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modalPag} onClose={() => setModalPag(false)} title="Registrar Pagamento" size="md">
        <FormPagamento onSuccess={() => setModalPag(false)} />
      </Modal>
      <Modal open={modalOrc} onClose={() => setModalOrc(false)} title="Novo Orçamento" size="lg">
        <FormOrcamento onSuccess={() => setModalOrc(false)} />
      </Modal>
    </div>
  );
}
