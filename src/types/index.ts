// ─── Enums ────────────────────────────────────────────────────────────────────
export type StatusConsulta = 'agendada' | 'confirmada' | 'realizada' | 'falta' | 'cancelada';
export type StatusPagamento = 'pendente' | 'pago' | 'parcial' | 'cancelado';
export type TipoProcedimento = 'consulta' | 'limpeza' | 'extracao' | 'restauracao' | 'canal' | 'implante' | 'ortodontia' | 'clareamento' | 'protese' | 'outro';
export type PerfilUsuario = 'admin' | 'dentista' | 'recepcionista';

// ─── Paciente ─────────────────────────────────────────────────────────────────
export interface Paciente {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  email: string;
  endereco?: string;
  convenio?: string;
  numeroCarteirinha?: string;
  alergias?: string;
  historicoMedico?: string;
  ativo: boolean;
  dataCadastro: string;
  foto?: string;
}

// ─── Consulta / Agenda ────────────────────────────────────────────────────────
export interface Consulta {
  id: string;
  pacienteId: string;
  dentistaId: string;
  data: string;        // ISO date string
  hora: string;        // "HH:mm"
  duracao: number;     // minutos
  procedimento: TipoProcedimento;
  observacoes?: string;
  status: StatusConsulta;
  valor?: number;
  confirmacaoEnviada?: boolean;
}

// ─── Dentista / Funcionário ───────────────────────────────────────────────────
export interface Dentista {
  id: string;
  nome: string;
  cro: string;
  especialidade: string;
  telefone: string;
  email: string;
  perfil: PerfilUsuario;
  ativo: boolean;
  cor: string;  // cor na agenda
}

// ─── Prontuário ───────────────────────────────────────────────────────────────
export interface Atendimento {
  id: string;
  pacienteId: string;
  dentistaId: string;
  consultaId?: string;
  data: string;
  procedimentos: ProcedimentoRealizado[];
  anotacoes: string;
  exames?: Exame[];
}

export interface ProcedimentoRealizado {
  id: string;
  tipo: TipoProcedimento;
  descricao: string;
  dentes?: number[];   // número dos dentes (FDI)
  valor: number;
}

export interface Exame {
  id: string;
  tipo: string;
  url: string;
  nome: string;
  dataUpload: string;
}

// ─── Financeiro ───────────────────────────────────────────────────────────────
export interface Orcamento {
  id: string;
  pacienteId: string;
  dentistaId: string;
  data: string;
  validade: string;
  itens: ItemOrcamento[];
  total: number;
  status: 'pendente' | 'aprovado' | 'recusado';
  observacoes?: string;
}

export interface ItemOrcamento {
  id: string;
  procedimento: TipoProcedimento;
  descricao: string;
  quantidade: number;
  valorUnitario: number;
  total: number;
}

export interface Pagamento {
  id: string;
  pacienteId: string;
  orcamentoId?: string;
  consultaId?: string;
  descricao: string;
  valor: number;
  data: string;
  vencimento?: string;
  formaPagamento: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix' | 'convenio' | 'boleto';
  parcelas?: number;
  parcelaAtual?: number;
  status: StatusPagamento;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface KpiDashboard {
  totalPacientes: number;
  consultasHoje: number;
  faturamentoMes: number;
  taxaRetorno: number;
  consultasSemana: { dia: string; total: number }[];
  procedimentosMes: { nome: string; total: number }[];
  receitaMes: { mes: string; receita: number }[];
}
