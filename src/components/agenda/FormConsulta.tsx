import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStore } from '../../store';

const schema = z.object({
  pacienteId: z.string().min(1, 'Selecione um paciente'),
  dentistaId: z.string().min(1, 'Selecione um dentista'),
  data: z.string().min(1, 'Informe a data'),
  hora: z.string().min(1, 'Informe o horário'),
  duracao: z.number().min(15).or(z.string().transform(Number)),
  procedimento: z.enum(['consulta', 'limpeza', 'extracao', 'restauracao', 'canal', 'implante', 'ortodontia', 'clareamento', 'protese', 'outro']),
  valor: z.number().optional().or(z.string().transform(Number).optional()),
  observacoes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const procedimentos = [
  { value: 'consulta', label: 'Consulta' }, { value: 'limpeza', label: 'Limpeza' },
  { value: 'extracao', label: 'Extração' }, { value: 'restauracao', label: 'Restauração' },
  { value: 'canal', label: 'Canal' }, { value: 'implante', label: 'Implante' },
  { value: 'ortodontia', label: 'Ortodontia' }, { value: 'clareamento', label: 'Clareamento' },
  { value: 'protese', label: 'Prótese' }, { value: 'outro', label: 'Outro' },
];

interface Props { dataInicial?: string; onSuccess: () => void; }

export function FormConsulta({ dataInicial, onSuccess }: Props) {
  const { pacientes, dentistas, addConsulta } = useStore();
  const { register, handleSubmit, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: { data: dataInicial, duracao: '60', procedimento: 'consulta' },
  });

  const onSubmit = handleSubmit((data) => {
    addConsulta({ ...data as any, status: 'agendada' });
    onSuccess();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label">Paciente *</label>
        <select className="input" {...register('pacienteId')}>
          <option value="">Selecione...</option>
          {pacientes.filter(p => p.ativo).map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
        {errors.pacienteId && <p className="text-xs text-red-500 mt-1">{String((errors.pacienteId as any)?.message ?? '')}</p>}
      </div>

      <div>
        <label className="label">Dentista *</label>
        <select className="input" {...register('dentistaId')}>
          <option value="">Selecione...</option>
          {dentistas.filter(d => d.ativo).map(d => <option key={d.id} value={d.id}>{d.nome} — {d.especialidade}</option>)}
        </select>
        {errors.dentistaId && <p className="text-xs text-red-500 mt-1">{String((errors.dentistaId as any)?.message ?? '')}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Data *</label>
          <input type="date" className="input" {...register('data')} />
        </div>
        <div>
          <label className="label">Horário *</label>
          <input type="time" className="input" {...register('hora')} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Procedimento *</label>
          <select className="input" {...register('procedimento')}>
            {procedimentos.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Duração (min)</label>
          <input type="number" className="input" min={15} step={15} {...register('duracao')} />
        </div>
      </div>

      <div>
        <label className="label">Valor (R$)</label>
        <input type="number" className="input" step="0.01" placeholder="0,00" {...register('valor')} />
      </div>

      <div>
        <label className="label">Observações</label>
        <textarea className="input" rows={2} placeholder="Informações adicionais..." {...register('observacoes')} />
      </div>

      <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
        <button type="button" className="btn-secondary" onClick={onSuccess}>Cancelar</button>
        <button type="submit" className="btn-primary">Agendar consulta</button>
      </div>
    </form>
  );
}
