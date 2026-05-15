import { useStore } from '../store';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line,
} from 'recharts';

const CORES = ['#3b82f6','#8b5cf6','#f59e0b','#10b981','#ef4444','#06b6d4'];

const faturamentoMensal = [
  { mes: 'Out', receita: 11200, despesa: 4800 },
  { mes: 'Nov', receita: 13500, despesa: 5200 },
  { mes: 'Dez', receita: 15800, despesa: 6100 },
  { mes: 'Jan', receita: 12300, despesa: 4900 },
  { mes: 'Fev', receita: 14600, despesa: 5500 },
  { mes: 'Mar', receita: 16900, despesa: 6300 },
];

const procedimentosMes = [
  { name: 'Limpeza', value: 28 },
  { name: 'Consulta', value: 22 },
  { name: 'Restauração', value: 18 },
  { name: 'Ortodontia', value: 14 },
  { name: 'Canal', value: 8 },
  { name: 'Implante', value: 10 },
];

const retornoPacientes = [
  { mes: 'Out', novos: 8, retorno: 32 },
  { mes: 'Nov', novos: 12, retorno: 35 },
  { mes: 'Dez', novos: 6, retorno: 28 },
  { mes: 'Jan', novos: 10, retorno: 38 },
  { mes: 'Fev', novos: 14, retorno: 41 },
  { mes: 'Mar', novos: 11, retorno: 45 },
];

export default function Relatorios() {
  const { pacientes, consultas, pagamentos } = useStore();

  const ativos = pacientes.filter(p => p.ativo).length;
  const inativos = pacientes.filter(p => !p.ativo).length;
  const totalConsultas = consultas.length;
  const faltas = consultas.filter(c => c.status === 'falta').length;
  const taxaFalta = totalConsultas > 0 ? Math.round((faltas / totalConsultas) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Relatórios e Gestão</h1>
        <p className="text-sm text-gray-500 mt-0.5">Visão analítica do consultório</p>
      </div>

      {/* KPIs resumo */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pacientes Ativos', value: ativos, sub: `${inativos} inativos`, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total de Consultas', value: totalConsultas, sub: 'no período', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Taxa de Falta', value: `${taxaFalta}%`, sub: `${faltas} faltas registradas`, color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Ticket Médio', value: 'R$ 380', sub: 'por consulta', color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(({ label, value, sub, color, bg }) => (
          <div key={label} className="card p-4">
            <p className="text-xs text-gray-500 mb-1">{label}</p>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Faturamento */}
      <div className="card p-5">
        <h3 className="section-title mb-4">Faturamento — Receita × Despesa</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={faturamentoMensal}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
            <Tooltip />
            <Legend formatter={(v) => v === 'receita' ? 'Receita' : 'Despesa'} />
            <Bar dataKey="receita" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="despesa" fill="#f87171" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Linha + Pizza */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Retorno de pacientes */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Pacientes Novos × Retorno</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={retornoPacientes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="novos" stroke="#f59e0b" strokeWidth={2} name="Novos" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="retorno" stroke="#10b981" strokeWidth={2} name="Retorno" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Procedimentos */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Procedimentos mais realizados</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={procedimentosMes} cx="50%" cy="50%" innerRadius={50} outerRadius={85} dataKey="value" paddingAngle={3}>
                {procedimentosMes.map((_, i) => <Cell key={i} fill={CORES[i % CORES.length]} />)}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabela procedimentos */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="section-title">Ranking de Procedimentos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-600">#</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Procedimento</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Realizações</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Receita</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {procedimentosMes.map((p, i) => {
                const receita = p.value * [200, 150, 280, 350, 800, 2500][i];
                const maxVal = Math.max(...procedimentosMes.map(x => x.value));
                return (
                  <tr key={p.name} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-gray-400">#{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                    <td className="px-4 py-3 text-right font-medium text-gray-700">{p.value}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-800">
                      R$ {receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 w-32">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(p.value / maxVal) * 100}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
