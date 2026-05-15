import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStore } from '../../store';
import { Paciente } from '../../types';

const schema = z.object({
  nome: z.string().min(3, 'Nome deve ter ao menos 3 caracteres'),
  cpf: z.string().min(11, 'CPF inválido'),
  dataNascimento: z.string().min(1, 'Informe a data de nascimento'),
  telefone: z.string().min(10, 'Telefone inválido'),
  email: z.string().email('E-mail inválido'),
  endereco: z.string().optional(),
  convenio: z.string().optional(),
  numeroCarteirinha: z.string().optional(),
  alergias: z.string().optional(),
  historicoMedico: z.string().optional(),
  ativo: z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  paciente?: Paciente;
  onSuccess: () => void;
}

export function FormPaciente({ paciente, onSuccess }: Props) {
  const { addPaciente, updatePaciente } = useStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: paciente ?? { ativo: true },
  });

  const onSubmit = (data: FormData) => {
    if (paciente) {
      updatePaciente(paciente.id, data);
    } else {
      addPaciente(data);
    }
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="label">Nome completo *</label>
          <input className="input" {...register('nome')} />
          {errors.nome && <p className="text-xs text-red-500 mt-1">{errors.nome.message}</p>}
        </div>

        <div>
          <label className="label">CPF *</label>
          <input className="input" placeholder="000.000.000-00" {...register('cpf')} />
          {errors.cpf && <p className="text-xs text-red-500 mt-1">{errors.cpf.message}</p>}
        </div>

        <div>
          <label className="label">Data de Nascimento *</label>
          <input type="date" className="input" {...register('dataNascimento')} />
          {errors.dataNascimento && <p className="text-xs text-red-500 mt-1">{errors.dataNascimento.message}</p>}
        </div>

        <div>
          <label className="label">Telefone *</label>
          <input className="input" placeholder="(11) 99999-9999" {...register('telefone')} />
          {errors.telefone && <p className="text-xs text-red-500 mt-1">{errors.telefone.message}</p>}
        </div>

        <div>
          <label className="label">E-mail *</label>
          <input type="email" className="input" {...register('email')} />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="label">Endereço</label>
          <input className="input" placeholder="Rua, número, bairro, cidade" {...register('endereco')} />
        </div>

        <div>
          <label className="label">Convênio / Plano</label>
          <input className="input" placeholder="Ex: Unimed, Bradesco..." {...register('convenio')} />
        </div>

        <div>
          <label className="label">Nº Carteirinha</label>
          <input className="input" {...register('numeroCarteirinha')} />
        </div>

        <div>
          <label className="label">Alergias</label>
          <input className="input" placeholder="Ex: Penicilina, Ibuprofeno..." {...register('alergias')} />
        </div>

        <div>
          <label className="label">Histórico Médico</label>
          <input className="input" placeholder="Ex: Diabetes, Hipertensão..." {...register('historicoMedico')} />
        </div>

        <div className="sm:col-span-2 flex items-center gap-2">
          <input type="checkbox" id="ativo" className="w-4 h-4 rounded accent-blue-600" {...register('ativo')} />
          <label htmlFor="ativo" className="text-sm font-medium text-gray-700">Paciente ativo</label>
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
        <button type="button" className="btn-secondary" onClick={onSuccess}>Cancelar</button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {paciente ? 'Salvar alterações' : 'Cadastrar paciente'}
        </button>
      </div>
    </form>
  );
}
