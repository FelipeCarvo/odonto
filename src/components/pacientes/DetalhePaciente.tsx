import { Paciente } from '../../types';
import { useStore } from '../../store';
import { format, parseISO, differenceInYears } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Phone, Mail, MapPin, ShieldCheck, AlertTriangle, Heart, Calendar, FileText } from 'lucide-react';
import { Badge } from '../ui/Badge';

const statusLabel: Record<string, string> = {
  agendada: 'Agendada', confirmada: 'Confirmada', realizada: 'Realizada', falta: 'Falta', cancelada: 'Cancelada',
};
const statusColor: Record<string, 'blue'|'green'|'gray'|'red'|'orange'> = {
  agendada: 'blue', confirmada: 'green', realizada: 'gray', falta: 'red', cancelada: 'orange',
};
const procLabel: Record<string, string> = {
  consulta: 'Consulta', limpeza: 'Limpeza', extracao: 'Extração', restauracao: 'Restauração',
  canal: 'Canal', implante: 'Implante', ortodontia: 'Ortodontia', clareamento: 'Clareamento', protese: 'Prótese', outro: 'Outro',
};

interface Props { paciente: Paciente; }

export function DetalhePaciente({ paciente }: Props) {
  const { consultas, atendimentos, dentistas, pagamentos } = useStore();
  const idade = differenceInYears(new Date(), parseISO(paciente.dataNascimento));
  const consultasPac = consultas.filter((c) => c.pacienteId === paciente.id).sort((a, b) => b.data.localeCompare(a.data));
  const atendPac = atendimentos.filter((a) => a.pacienteId === paciente.id);
  const pgPac = pagamentos.filter((p) => p.pacienteId === paciente.id);
  const totalPago = pgPac.filter(p => p.status === 'pago').reduce((s, p) => s + p.valor, 0);

  return (
    <div className="space-y-6">
      {/* Resumo */}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl flex-shrink-0">
          {paciente.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-900">{paciente.nome}</h3>
          <p className="text-gray-500 text-sm">{idade} anos · CPF {paciente.cpf}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {paciente.convenio && <Badge color="blue">{paciente.convenio}</Badge>}
            <Badge color={paciente.ativo ? 'green' : 'gray'}>{paciente.ativo ? 'Ativo' : 'Inativo'}</Badge>
            {paciente.alergias && <Badge color="red"><AlertTriangle size={11} className="mr-1" />Alergia</Badge>}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600"><Phone size={14} className="text-gray-400" />{paciente.telefone}</div>
        <div className="flex items-center gap-2 text-gray-600"><Mail size={14} className="text-gray-400" />{paciente.email}</div>
        {paciente.endereco && <div className="flex items-center gap-2 text-gray-600 sm:col-span-2"><MapPin size={14} className="text-gray-400" />{paciente.endereco}</div>}
        {paciente.alergias && <div className="flex items-center gap-2 text-red-600"><AlertTriangle size={14} /><span><b>Alergias:</b> {paciente.alergias}</span></div>}
        {paciente.historicoMedico && <div className="flex items-center gap-2 text-orange-600"><Heart size={14} /><span><b>Histórico:</b> {paciente.historicoMedico}</span></div>}
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-blue-600">{consultasPac.length}</p>
          <p className="text-xs text-blue-500 mt-0.5">Consultas</p>
        </div>
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-green-600">{consultasPac.filter(c => c.status === 'realizada').length}</p>
          <p className="text-xs text-green-500 mt-0.5">Realizadas</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-yellow-600">R$ {totalPago.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <p className="text-xs text-yellow-500 mt-0.5">Total pago</p>
        </div>
      </div>

      {/* Histórico */}
      <div>
        <h4 className="section-title mb-3 flex items-center gap-2"><Calendar size={16} />Histórico de Consultas</h4>
        {consultasPac.length === 0 ? (
          <p className="text-sm text-gray-400">Nenhuma consulta registrada.</p>
        ) : (
          <div className="space-y-2">
            {consultasPac.slice(0, 5).map((c) => {
              const den = dentistas.find(d => d.id === c.dentistaId);
              return (
                <div key={c.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg text-sm">
                  <div className="flex-shrink-0 text-center">
                    <p className="font-semibold text-gray-700">{format(parseISO(c.data), 'dd/MM')}</p>
                    <p className="text-xs text-gray-400">{c.hora}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800">{procLabel[c.procedimento] ?? c.procedimento}</p>
                    <p className="text-xs text-gray-500">{den?.nome}</p>
                  </div>
                  <Badge color={statusColor[c.status]}>{statusLabel[c.status]}</Badge>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
