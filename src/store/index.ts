import { create } from 'zustand';
import { Paciente, Consulta, Dentista, Atendimento, Pagamento, Orcamento } from '../types';
import { pacientes as mockPacientes, consultas as mockConsultas, dentistas as mockDentistas, atendimentos as mockAtendimentos, pagamentos as mockPagamentos, orcamentos as mockOrcamentos } from '../data/mock';

interface CRMStore {
  // Dados
  pacientes: Paciente[];
  consultas: Consulta[];
  dentistas: Dentista[];
  atendimentos: Atendimento[];
  pagamentos: Pagamento[];
  orcamentos: Orcamento[];

  // Pacientes
  addPaciente: (p: Omit<Paciente, 'id' | 'dataCadastro'>) => void;
  updatePaciente: (id: string, data: Partial<Paciente>) => void;
  deletePaciente: (id: string) => void;

  // Consultas
  addConsulta: (c: Omit<Consulta, 'id'>) => void;
  updateConsulta: (id: string, data: Partial<Consulta>) => void;
  deleteConsulta: (id: string) => void;

  // Pagamentos
  addPagamento: (p: Omit<Pagamento, 'id'>) => void;
  updatePagamento: (id: string, data: Partial<Pagamento>) => void;

  // Orçamentos
  addOrcamento: (o: Omit<Orcamento, 'id'>) => void;
  updateOrcamento: (id: string, data: Partial<Orcamento>) => void;

  // Atendimentos
  addAtendimento: (a: Omit<Atendimento, 'id'>) => void;
}

const uid = () => Math.random().toString(36).slice(2, 9);

export const useStore = create<CRMStore>((set) => ({
  pacientes: mockPacientes,
  consultas: mockConsultas,
  dentistas: mockDentistas,
  atendimentos: mockAtendimentos,
  pagamentos: mockPagamentos,
  orcamentos: mockOrcamentos,

  addPaciente: (p) => set((s) => ({
    pacientes: [...s.pacientes, { ...p, id: uid(), dataCadastro: new Date().toISOString().split('T')[0] }],
  })),
  updatePaciente: (id, data) => set((s) => ({
    pacientes: s.pacientes.map((p) => (p.id === id ? { ...p, ...data } : p)),
  })),
  deletePaciente: (id) => set((s) => ({
    pacientes: s.pacientes.filter((p) => p.id !== id),
  })),

  addConsulta: (c) => set((s) => ({
    consultas: [...s.consultas, { ...c, id: uid() }],
  })),
  updateConsulta: (id, data) => set((s) => ({
    consultas: s.consultas.map((c) => (c.id === id ? { ...c, ...data } : c)),
  })),
  deleteConsulta: (id) => set((s) => ({
    consultas: s.consultas.filter((c) => c.id !== id),
  })),

  addPagamento: (p) => set((s) => ({
    pagamentos: [...s.pagamentos, { ...p, id: uid() }],
  })),
  updatePagamento: (id, data) => set((s) => ({
    pagamentos: s.pagamentos.map((p) => (p.id === id ? { ...p, ...data } : p)),
  })),

  addOrcamento: (o) => set((s) => ({
    orcamentos: [...s.orcamentos, { ...o, id: uid() }],
  })),
  updateOrcamento: (id, data) => set((s) => ({
    orcamentos: s.orcamentos.map((o) => (o.id === id ? { ...o, ...data } : o)),
  })),

  addAtendimento: (a) => set((s) => ({
    atendimentos: [...s.atendimentos, { ...a, id: uid() }],
  })),
}));
