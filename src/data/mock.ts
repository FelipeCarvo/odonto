import { Paciente, Consulta, Dentista, Atendimento, Pagamento, Orcamento } from '../types';
import { addDays, format, subDays } from 'date-fns';

const hoje = format(new Date(), 'yyyy-MM-dd');
const amanha = format(addDays(new Date(), 1), 'yyyy-MM-dd');
const ontem = format(subDays(new Date(), 1), 'yyyy-MM-dd');

export const dentistas: Dentista[] = [
  { id: 'd1', nome: 'Dr. Carlos Mendes', cro: 'CRO-SP 12345', especialidade: 'Clínico Geral', telefone: '(11) 99999-0001', email: 'carlos@clinica.com', perfil: 'dentista', ativo: true, cor: '#3b82f6' },
  { id: 'd2', nome: 'Dra. Ana Paula Lima', cro: 'CRO-SP 54321', especialidade: 'Ortodontia', telefone: '(11) 99999-0002', email: 'ana@clinica.com', perfil: 'dentista', ativo: true, cor: '#8b5cf6' },
  { id: 'd3', nome: 'Dr. Rafael Souza', cro: 'CRO-SP 99887', especialidade: 'Implantodontia', telefone: '(11) 99999-0003', email: 'rafael@clinica.com', perfil: 'dentista', ativo: true, cor: '#f59e0b' },
];

export const pacientes: Paciente[] = [
  { id: 'p1', nome: 'Maria Fernanda Costa', cpf: '123.456.789-00', dataNascimento: '1985-03-15', telefone: '(11) 98765-4321', email: 'maria@email.com', convenio: 'Unimed', alergias: 'Penicilina', ativo: true, dataCadastro: '2024-01-10' },
  { id: 'p2', nome: 'João Pedro Santos', cpf: '987.654.321-00', dataNascimento: '1990-07-22', telefone: '(11) 97654-3210', email: 'joao@email.com', ativo: true, dataCadastro: '2024-02-05' },
  { id: 'p3', nome: 'Carla Oliveira Silva', cpf: '456.789.123-00', dataNascimento: '1978-11-30', telefone: '(11) 96543-2109', email: 'carla@email.com', convenio: 'Bradesco Saúde', ativo: true, dataCadastro: '2024-03-12' },
  { id: 'p4', nome: 'Roberto Almeida Neto', cpf: '321.654.987-00', dataNascimento: '2000-05-18', telefone: '(11) 95432-1098', email: 'roberto@email.com', historicoMedico: 'Diabetes tipo 2', ativo: true, dataCadastro: '2024-04-01' },
  { id: 'p5', nome: 'Patrícia Vieira Ramos', cpf: '789.123.456-00', dataNascimento: '1995-09-08', telefone: '(11) 94321-0987', email: 'patricia@email.com', ativo: true, dataCadastro: '2024-05-20' },
  { id: 'p6', nome: 'Fernando Lima Braga', cpf: '654.321.789-00', dataNascimento: '1982-12-25', telefone: '(11) 93210-9876', email: 'fernando@email.com', convenio: 'SulAmérica', ativo: false, dataCadastro: '2023-08-14' },
  { id: 'p7', nome: 'Juliana Matos Cruz', cpf: '111.222.333-44', dataNascimento: '1993-04-17', telefone: '(11) 92109-8765', email: 'juliana@email.com', ativo: true, dataCadastro: '2024-06-03' },
  { id: 'p8', nome: 'André Rocha Pinto', cpf: '555.666.777-88', dataNascimento: '1988-08-11', telefone: '(11) 91098-7654', email: 'andre@email.com', alergias: 'Ibuprofeno', ativo: true, dataCadastro: '2024-07-19' },
];

export const consultas: Consulta[] = [
  { id: 'c1', pacienteId: 'p1', dentistaId: 'd1', data: hoje, hora: '08:00', duracao: 60, procedimento: 'limpeza', status: 'confirmada', valor: 200 },
  { id: 'c2', pacienteId: 'p2', dentistaId: 'd1', data: hoje, hora: '09:00', duracao: 30, procedimento: 'consulta', status: 'agendada', valor: 150 },
  { id: 'c3', pacienteId: 'p3', dentistaId: 'd2', data: hoje, hora: '10:00', duracao: 90, procedimento: 'ortodontia', status: 'confirmada', valor: 350 },
  { id: 'c4', pacienteId: 'p4', dentistaId: 'd3', data: hoje, hora: '11:00', duracao: 120, procedimento: 'implante', status: 'agendada', valor: 2500 },
  { id: 'c5', pacienteId: 'p5', dentistaId: 'd1', data: hoje, hora: '14:00', duracao: 60, procedimento: 'restauracao', status: 'agendada', valor: 300 },
  { id: 'c6', pacienteId: 'p7', dentistaId: 'd2', data: hoje, hora: '15:00', duracao: 90, procedimento: 'ortodontia', status: 'confirmada', valor: 350 },
  { id: 'c7', pacienteId: 'p1', dentistaId: 'd1', data: amanha, hora: '08:30', duracao: 60, procedimento: 'canal', status: 'agendada', valor: 800 },
  { id: 'c8', pacienteId: 'p8', dentistaId: 'd3', data: amanha, hora: '10:00', duracao: 120, procedimento: 'implante', status: 'agendada', valor: 2500 },
  { id: 'c9', pacienteId: 'p2', dentistaId: 'd1', data: ontem, hora: '09:00', duracao: 30, procedimento: 'consulta', status: 'realizada', valor: 150 },
  { id: 'c10', pacienteId: 'p6', dentistaId: 'd2', data: ontem, hora: '11:00', duracao: 90, procedimento: 'ortodontia', status: 'falta', valor: 350 },
];

export const atendimentos: Atendimento[] = [
  {
    id: 'a1', pacienteId: 'p1', dentistaId: 'd1', consultaId: 'c9', data: ontem,
    anotacoes: 'Paciente relata sensibilidade no dente 36. Realizada profilaxia e aplicação de flúor.',
    procedimentos: [{ id: 'pr1', tipo: 'limpeza', descricao: 'Profilaxia completa + flúor', dentes: [], valor: 200 }],
  },
  {
    id: 'a2', pacienteId: 'p2', dentistaId: 'd1', data: ontem,
    anotacoes: 'Consulta de retorno. Paciente sem queixas.',
    procedimentos: [{ id: 'pr2', tipo: 'consulta', descricao: 'Consulta de avaliação', dentes: [], valor: 150 }],
  },
];

export const pagamentos: Pagamento[] = [
  { id: 'pg1', pacienteId: 'p1', descricao: 'Profilaxia + flúor', valor: 200, data: ontem, formaPagamento: 'pix', status: 'pago' },
  { id: 'pg2', pacienteId: 'p2', descricao: 'Consulta avaliação', valor: 150, data: ontem, formaPagamento: 'cartao_debito', status: 'pago' },
  { id: 'pg3', pacienteId: 'p3', descricao: 'Manutenção aparelho', valor: 350, data: hoje, vencimento: hoje, formaPagamento: 'dinheiro', status: 'pendente' },
  { id: 'pg4', pacienteId: 'p4', descricao: 'Implante - Parcela 1/6', valor: 500, data: hoje, vencimento: hoje, formaPagamento: 'cartao_credito', parcelas: 6, parcelaAtual: 1, status: 'pendente' },
  { id: 'pg5', pacienteId: 'p5', descricao: 'Restauração composta', valor: 300, data: hoje, vencimento: amanha, formaPagamento: 'pix', status: 'pendente' },
];

export const orcamentos: Orcamento[] = [
  {
    id: 'or1', pacienteId: 'p4', dentistaId: 'd3', data: ontem, validade: amanha, status: 'aprovado',
    itens: [
      { id: 'i1', procedimento: 'implante', descricao: 'Implante unitário (inclui coroa)', quantidade: 1, valorUnitario: 3000, total: 3000 },
      { id: 'i2', procedimento: 'consulta', descricao: 'Consultas de acompanhamento', quantidade: 6, valorUnitario: 100, total: 600 },
    ],
    total: 3600,
  },
  {
    id: 'or2', pacienteId: 'p1', dentistaId: 'd1', data: hoje, validade: format(addDays(new Date(), 30), 'yyyy-MM-dd'), status: 'pendente',
    itens: [
      { id: 'i3', procedimento: 'canal', descricao: 'Tratamento de canal dente 36', quantidade: 1, valorUnitario: 800, total: 800 },
      { id: 'i4', procedimento: 'restauracao', descricao: 'Restauração pós-canal', quantidade: 1, valorUnitario: 400, total: 400 },
    ],
    total: 1200,
  },
];
