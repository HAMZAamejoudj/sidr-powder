import { z } from 'zod';

export const supplyTypes = ['bulk', 'retail', 'privateLabel', 'notSure'] as const;

/** Shared schema. Error values are message keys under forms.errors.* */
export const quoteSchema = z.object({
  name: z.string().trim().min(2, 'name').max(120, 'tooLong'),
  company: z.string().trim().min(2, 'company').max(160, 'tooLong'),
  email: z.string().trim().email('email').max(200, 'tooLong'),
  country: z.string().trim().min(2, 'country').max(80, 'tooLong'),
  phone: z.string().trim().max(40, 'tooLong').regex(/^[+()\d\s.-]*$/, 'phone').optional().or(z.literal('')),
  supply: z.enum(supplyTypes, { message: 'supply' }),
  quantity: z.string().trim().max(120, 'tooLong').optional().or(z.literal('')),
  packaging: z.string().trim().max(300, 'tooLong').optional().or(z.literal('')),
  privateLabel: z.string().trim().max(1000, 'tooLong').optional().or(z.literal('')),
  message: z.string().trim().min(10, 'message').max(4000, 'tooLong'),
  consent: z.literal(true, { message: 'consent' }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
