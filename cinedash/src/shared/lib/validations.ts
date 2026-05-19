import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .email('Email inválido'),
  password: z
    .string()
    .min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const movieFiltersSchema = z.object({
  searchQuery: z.string().default(''),
  genreIds: z.array(z.number()).default([]),
  yearRange: z.object({
    start: z.number().default(1900),
    end: z.number().default(new Date().getFullYear()),
  }).default({ start: 1900, end: new Date().getFullYear() }),
  minRating: z.number().min(0).max(10).default(0),
});

export type MovieFiltersData = z.infer<typeof movieFiltersSchema>;
