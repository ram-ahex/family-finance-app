import { z } from 'zod';

export const expenseSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  amount: z.number().positive('Amount must be positive'),
  category: z.string().min(1, 'Category is required'),
  section: z.enum(['family', 'personal', 'wife']),
  date: z.date(),
  notes: z.string().optional(),
  paymentMethod: z.enum(['cash', 'card', 'upi', 'bank-transfer', 'other']).optional(),
  recurring: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const accountSchema = z.object({
  section: z.enum(['family', 'personal', 'wife']),
  amount: z.number().positive('Amount must be positive'),
  type: z.enum(['income', 'expense']),
  description: z.string().min(1, 'Description is required'),
});

export const transferSchema = z.object({
  fromSection: z.enum(['family', 'personal', 'wife']),
  toSection: z.enum(['family', 'personal', 'wife']),
  amount: z.number().positive('Amount must be positive'),
  description: z.string().min(1, 'Description is required'),
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;
export type AccountFormData = z.infer<typeof accountSchema>;
export type TransferFormData = z.infer<typeof transferSchema>;
