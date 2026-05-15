import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../store';

const schema = z.object({
  pacienteId: z.string().min(1),
  dentistaId: z.string().min(1),
  data: z.string().min(1),
  validade: z.string().min(1),
  observacoes: z.string().optional(),
  itens: z.array(z.object({
    procedimento: z.enum(['consulta','limpeza','extracao','restauracao','canal','implante','ortodontia','clareamento','protese','outro']),
    descricao: z.string().min(1),
    quantidade: z.string().transform(Number),
    valorUnitario: z.string().transform(Number),
  })).min(1),
});

type FormData = z.infer<typeof schema>;

const uid = () => Math.random().toString(36).slice(2, 9);
const tipos = ['consulta','limpeza','extracao','restauracao','canal','implante','ortodontia','clareamento','protese','outro'];
const tipoLabel: Record<string, string> = {
  consulta:'Consulta',limpeza:'Limpeza',extracao:'Extração',restauracao:'Restauração',
  canal:'Canal',implante:'Implante',ortodontia:'Ortodontia',clareamento:'Clareamento',protese:'Prótese',outro:'Outro',
};

interface Props { onSuccess: () => void; }

export function FormOrcamento({ onSuccess }: Props) {
  const { pacientes, dentistas, addOrcamento } = useStore();
  const { register, handleSubmit, control, watch } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: {
      data: new Date().toISOString().split('T')[0],
      validade: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      itens: [{ procedimento: 'consulta', descricao: '', quantidade: '1', valorUnitario: '0' }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'itens' });
  const itens = watch('itens') ?? [];
  const total = itens.reduce((s: number, i: any) => s + (Number(i.quantidade) || 0) * (Number(i.valorUnitario) || 0), 0);

  const onSubmit = handleSubmit((data) => {
    addOrcamento({
      ...data,
      status: 'pendente',
      itens: data.itens.map((i: any) => ({
        id: uid(),
        procedimento: i.procedimento,
        descricao: i.descricao,
        quantidade: Number(i.quantidade),
        valorUnitario: Number(i.valorUnitario),
        total: Number(i.quantidade) * Number(i.valorUnitario),
      })),
      total,
    });
    onSuccess();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Paciente *</label>
          <select className="input" {...register('pacienteId')}>
            <option value="">Selecione...</option>
            {pacientes.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Dentista *</label>
          <select className="input" {...register('dentistaId')}>
            <option value="">Selecione...</option>
            {dentistas.map(d => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Data</label>
          <input type="date" className="input" {...register('data')} />
        </div>
        <div>
          <label className="label">Validade</label>
          <input type="date" className="input" {...register('validade')} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label mb-0">Itens do orçamento *</label>
          <button type="button" className="text-xs text-blue-600 hover:underline flex items-center gap-1"
            onClick={() => append({ procedimento: 'consulta', descricao: '', quantidade: 1, valorUnitario: 0 })}>
            <Plus size={12} /> Adicionar item
          </button>
        </div>

        {fields.map((field, i) => (
          <div key={field.id} className="grid grid-cols-12 gap-2 mb-2 items-center bg-gray-50 rounded-lg p-2.5">
            <div className="col-span-3">
              <select className="input text-xs" {...register(`itens.${i}.procedimento`)}>
                {tipos.map(t => <option key={t} value={t}>{tipoLabel[t]}</option>)}
              </select>
            </div>
            <div className="col-span-4">
              <input className="input text-xs" placeholder="Descrição" {...register(`itens.${i}.descricao`)} />
            </div>
            <div className="col-span-2">
              <input type="number" className="input text-xs" placeholder="Qtd" min={1} {...register(`itens.${i}.quantidade`)} />
            </div>
            <div className="col-span-2">
              <input type="number" className="input text-xs" placeholder="R$ unit." step="0.01" {...register(`itens.${i}.valorUnitario`)} />
            </div>
            <div className="col-span-1 flex justify-center">
              {fields.length > 1 && (
                <button type="button" onClick={() => remove(i)} className="p-1 text-red-400 hover:text-red-600">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}

        <div className="flex justify-end mt-2">
          <div className="bg-blue-50 rounded-xl px-4 py-2 text-sm">
            <span className="text-gray-600">Total: </span>
            <span className="font-bold text-blue-700 text-base">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      <div>
        <label className="label">Observações</label>
        <textarea className="input" rows={2} {...register('observacoes')} />
      </div>

      <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
        <button type="button" className="btn-secondary" onClick={onSuccess}>Cancelar</button>
        <button type="submit" className="btn-primary">Gerar orçamento</button>
      </div>
    </form>
  );
}
