import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createPayInSchema,
  type CreatePayInFormValues,
  type CreatePayInTransformed,
} from '@features/payin/validation/createPayInSchema';

export function stripAmountFormatting(text: string): string {
  // Elimina separadores de miles; conserva solo dígitos y el primer punto decimal
  let raw = text.replace(/,/g, '');
  const dot = raw.indexOf('.');
  if (dot !== -1) {
    raw = raw.slice(0, dot + 1) + raw.slice(dot + 1).replace(/\./g, '');
  }
  return raw;
}

export function formatAmountDisplay(raw: string): string {
  if (!raw) {
    return '';
  }
  const [intPart, decPart] = raw.split('.');
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined ? `${formatted}.${decPart}` : formatted;
}

export function usePayInForm(onSubmit: (data: CreatePayInTransformed) => void) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePayInFormValues, unknown, CreatePayInTransformed>({
    resolver: zodResolver(createPayInSchema),
    defaultValues: {
      amount: '',
      currency: 'USD',
      payment_method: 'card',
      description: '',
      payer_name: '',
      payer_email: '',
      reference_id: '',
    },
  });

  async function handleSubmitWithReset(data: CreatePayInTransformed) {
    await onSubmit(data);
    reset();
  }

  return { control, handleSubmit, errors, handleSubmitWithReset };
}
