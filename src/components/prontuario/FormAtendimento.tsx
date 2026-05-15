import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../store';
import { Paciente } from '../../types';

const schema = z.object({
  dentistaId: z.string().min(1, 'Selecione o dentista'),
  data: z.string().min(1),
  anotacoes: z.string(),
  procedimentos: z.array(z.object({
    tipo: z.enum(['consulta','limpeza','extracao','restauracao','canal','implante','ortodontia','clareamento','protese','outro']),
    descricao: z.string(),
    dentes: z.string(),
    valor: z.string().transform(Number),
  })).min(1, 'Adicione ao menos um procedimento'),
});

type FormData = z.infer<typeof schema>;

const uid = () => Math.random().toString(36).slice(2, 9);

const tipos = [
  { value: 'consulta', label: 'Consulta' }, { value: 'limpeza', label: 'Limpeza' },
  { value: 'extracao', label: 'Extração' }, { value: 'restauracao', label: 'Restauração' },
  { value: 'canal', label: 'Canal' }, { value: 'implante', label: 'Implante' },
  { value: 'ortodontia', label: 'Ortodontia' }, { value: 'clareamento', label: 'Clareamento' },
  { value: 'protese', label: 'Prótese' }, { value: 'outro', label: 'Outro' },
];

interface Props { paciente: Paciente; onSuccess: () => void; }

export function FormAtendimento({ paciente, onSuccess }: Props) {
  const { dentistas, addAtendimento } = useStore();
  const { register, handleSubmit, control, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: {
      data: new Date().toISOString().split('T')[0],
      procedimentos: [{ tipo: 'consulta', descricao: '', dentes: '', valor: '0' }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'procedimentos' });

  const onSubmit = handleSubmit((data) => {
    addAtendimento({
      pacienteId: paciente.id,
      dentistaId: data.dentistaId,
      data: data.data,
      anotacoes: data.anotacoes,
      procedimentos: data.procedimentos.map((p: any) => ({
        id: uid(),
        tipo: p.tipo,
        descricao: p.descricao,
        dentes: p.dentes ? p.dentes.split(',').map((d: string) => parseInt(d.trim())).filter(Boolean) : [],
        valor: Number(p.valor),
      })),
    });
    onSuccess();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Dentista *</label>
          <select className="input" {...register('dentistaId')}>
            <option value="">Selecione...</option>
            {dentistas.filter(d => d.ativo).map(d => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Data *</label>
          <input type="date" className="input" {...register('data')} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label mb-0">Procedimentos *</label>
          <button type="button" className="text-xs text-blue-600 hover:underline flex items-center gap-1"
            onClick={() => append({ tipo: 'consulta', descricao: '', dentes: '', valor: 0 })}>
            <Plus size={12} /> Adicionar
          </button>
        </div>
        {fields.map((field, i) => (
          <div key={field.id} className="grid grid-cols-12 gap-2 mb-2 items-start bg-gray-50 rounded-lg p-3">
            <div className="col-span-3">
              <select className="input text-xs" {...register(`procedimentos.${i}.tipo`)}>
                {tipos.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="col-span-4">
              <input className="input text-xs" placeholder="Descrição" {...register(`procedimentos.${i}.descricao`)} />
            </div>
            <div className="col-span-2">
              <input className="input text-xs" placeholder="Dentes ex: 11,36" {...register(`procedimentos.${i}.dentes`)} />
            </div>
            <div className="col-span-2">
              <input type="number" className="input text-xs" placeholder="R$ valor" step="0.01" {...register(`procedimentos.${i}.valor`)} />
            </div>
            <div className="col-span-1 flex items-center justify-center">
              {fields.length > 1 && (
                <button type="button" onClick={() => remove(i)} className="p-1 text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
        {errors.procedimentos && <p className="text-xs text-red-500">{String((errors.procedimentos as any)?.message ?? '')}</p>}
      </div>

      <div>
        <label className="label">Anotações clínicas</label>
        <textarea className="input" rows={3} placeholder="Observações, evolução, próximos passos..." {...register('anotacoes')} />
      </div>

      <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
        <button type="button" className="btn-secondary" onClick={onSuccess}>Cancelar</button>
        <button type="submit" className="btn-primary">Registrar atendimento</button>
      </div>
    </form>
  );
}
