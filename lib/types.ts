import { z } from 'zod';

export const formSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  email: z.string().min(1, 'Email is required.').email('Invalid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  position: z.string().optional(),
  description: z.string().optional(),
});

export type FormData = z.infer<typeof formSchema>;