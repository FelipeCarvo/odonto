import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStore } from '../../store';

const schema = z.object({
  pacienteId: z.string().min(1),
  descricao: z.string().min(1),
  valor: z.string().transform(Number),
  data: z.string().min(1),
  vencimento: z.string().optional(),
  formaPagamento: z.enum(['dinheiro','cartao_credito','cartao_debito','pix','convenio','boleto']),
  parcelas: z.string().transform(Number).optional(),
  status: z.enum(['pago','pendente','parcial','cancelado']),
});

type FormData = z.infer<typeof schema>;

interface Props { onSuccess: () => void; }

export function FormPagamento({ onSuccess }: Props) {
  const { pacientes, addPagamento } = useStore();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: { data: new Date().toISOString().split('T')[0], formaPagamento: 'pix', status: 'pago', parcelas: '1' },
  });
  const forma = watch('formaPagamento');

  const onSubmit = handleSubmit((data) => {
    addPagamento(data);
    onSuccess();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label">Paciente *</label>
        <select className="input" {...register('pacienteId')}>
          <option value="">Selecione...</option>
          {pacientes.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
      </div>

      <div>
        <label className="label">Descrição *</label>
        <input className="input" placeholder="Ex: Limpeza dental, Canal molar..." {...register('descricao')} />
        {errors.descricao && <p className="text-xs text-red-500 mt-1">{String((errors.descricao as any)?.message ?? '')}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Valor (R$) *</label>
          <input type="number" step="0.01" className="input" {...register('valor')} />
        </div>
        <div>
          <label className="label">Status *</label>
          <select className="input" {...register('status')}>
            <option value="pago">Pago</option>
            <option value="pendente">Pendente</option>
            <option value="parcial">Parcial</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Data *</label>
          <input type="date" className="input" {...register('data')} />
        </div>
        <div>
          <label className="label">Vencimento</label>
          <input type="date" className="input" {...register('vencimento')} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Forma de pagamento</label>
          <select className="input" {...register('formaPagamento')}>
            <option value="pix">PIX</option>
            <option value="dinheiro">Dinheiro</option>
            <option value="cartao_credito">Cartão Crédito</option>
            <option value="cartao_debito">Cartão Débito</option>
            <option value="convenio">Convênio</option>
            <option value="boleto">Boleto</option>
          </select>
        </div>
        {forma === 'cartao_credito' && (
          <div>
            <label className="label">Parcelas</label>
            <select className="input" {...register('parcelas')}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(n => (
                <option key={n} value={n}>{n}x</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
        <button type="button" className="btn-secondary" onClick={onSuccess}>Cancelar</button>
        <button type="submit" className="btn-primary">Registrar pagamento</button>
      </div>
    </form>
  );
}
