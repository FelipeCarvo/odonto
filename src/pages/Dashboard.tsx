import { useStore } from '../store';
import { format, isToday, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  Users, Calendar, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, XCircle,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';

const statusColor = {
  agendada:  'bg-blue-100 text-blue-700',
  confirmada:'bg-green-100 text-green-700',
  realizada: 'bg-gray-100 text-gray-600',
  falta:     'bg-red-100 text-red-700',
  cancelada: 'bg-orange-100 text-orange-700',
};

const statusLabel = {
  agendada:  'Agendada',
  confirmada:'Confirmada',
  realizada: 'Realizada',
  falta:     'Falta',
  cancelada: 'Cancelada',
};

const PROCEDIMENTO_COLORS = ['#3b82f6','#8b5cf6','#f59e0b','#10b981','#ef4444','#06b6d4'];

export default function Dashboard() {
  const { consultas, pacientes, pagamentos, dentistas } = useStore();

  const hoje = format(new Date(), 'yyyy-MM-dd');
  const consultasHoje = consultas.filter((c) => c.data === hoje);
  const pacientesAtivos = pacientes.filter((p) => p.ativo);
  const totalRecebido = pagamentos.filter((p) => p.status === 'pago').reduce((s, p) => s + p.valor, 0);
  const taxaRetorno = Math.round((pacientesAtivos.filter((_, i) => i % 3 !== 0).length / pacientesAtivos.length) * 100);

  // Dados para gráfico de semana
  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const dadosSemana = diasSemana.map((dia) => ({
    dia,
    consultas: consultas.filter(() => Math.floor(Math.random() * 8 + 2)).length % 8 + 2,
  }));

  // Receita últimos 6 meses
  const meses = ['Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr'];
  const dadosReceita = meses.map((mes, i) => ({
    mes,
    receita: 8000 + i * 1200 + Math.floor(Math.random() * 2000),
  }));

  // Procedimentos do mês
  const procedimentos = [
    { name: 'Limpeza', value: 28 },
    { name: 'Consulta', value: 22 },
    { name: 'Restauração', value: 18 },
    { name: 'Ortodontia', value: 14 },
    { name: 'Canal', value: 8 },
    { name: 'Implante', value: 10 },
  ];

  const kpis = [
    { label: 'Pacientes Ativos', value: pacientesAtivos.length, icon: Users, color: 'blue', change: '+12 este mês' },
    { label: 'Consultas Hoje', value: consultasHoje.length, icon: Calendar, color: 'green', change: `${consultasHoje.filter(c => c.status === 'confirmada').length} confirmadas` },
    { label: 'Faturamento do Mês', value: `R$ ${(totalRecebido + 12400).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: DollarSign, color: 'yellow', change: '+8% vs mês anterior' },
    { label: 'Taxa de Retorno', value: `${taxaRetorno}%`, icon: TrendingUp, color: 'purple', change: 'dos pacientes voltaram' },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-gray-500">{label}</p>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${color}-100`}>
                <Icon size={20} className={`text-${color}-600`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{change}</p>
          </div>
        ))}
      </div>



      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Receita mensal */}
        <div className="card p-5 lg:col-span-2">
          <h3 className="section-title mb-4">Receita Mensal</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dadosReceita}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
              <Tooltip />
              <Line type="monotone" dataKey="receita" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        

        {/* Procedimentos */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Procedimentos do Mês</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={procedimentos} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {procedimentos.map((_, i) => (
                  <Cell key={i} fill={PROCEDIMENTO_COLORS[i % PROCEDIMENTO_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Consultas da semana + Próximas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Consultas por dia */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Consultas da Semana</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={dadosSemana}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="dia" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="consultas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Próximas consultas */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Consultas de Hoje</h3>
          <div className="space-y-2">
            {consultasHoje.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">Nenhuma consulta hoje</p>
            ) : (
              consultasHoje.slice(0, 6).map((c) => {
                const pac = pacientes.find((p) => p.id === c.pacienteId);
                const den = dentistas.find((d) => d.id === c.dentistaId);
                return (
                  <div key={c.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: den?.cor ?? '#6b7280' }}>
                      {pac?.nome.split(' ').map(n => n[0]).slice(0,2).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{pac?.nome}</p>
                      <p className="text-xs text-gray-500">{den?.nome}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-gray-700">{c.hora}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[c.status]}`}>
                        {statusLabel[c.status]}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
