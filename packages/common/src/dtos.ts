import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export const CreateInvoiceSchema = z.object({
  customerId: z.string().optional(),
  supplierId: z.string().optional(),
  type: z.enum(['SALES', 'PURCHASE']),
  dueDate: z.string(),
  lines: z.array(
    z.object({
      description: z.string().min(1),
      quantity: z.number().positive(),
      unitPrice: z.number().min(0),
    })
  ).min(1, 'Invoice must have at least 1 line item'),
});

export type CreateInvoiceDto = z.infer<typeof CreateInvoiceSchema>;

export const CreateEmployeeSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  designation: z.string().min(1),
  departmentId: z.string().optional(),
  baseSalary: z.number().positive(),
});

export type CreateEmployeeDto = z.infer<typeof CreateEmployeeSchema>;
