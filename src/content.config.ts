import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pilarEnum = z.enum(['fiscal', 'laboral', 'contable', 'juridico', 'patrimonial', 'general']);

// Centro editorial — 13 artículos
const centro = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/centro' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pilar: pilarEnum.default('general'),
    fecha: z.coerce.date().optional(),
    canonical: z.string().optional(),
    ogImage: z.string().default('/assets/og-pilar.jpg'),
  }),
});

// Reforma Fiscal/Laboral 2026 — 18 temas
const reformas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reformas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pilar: pilarEnum.default('fiscal'),
    urgencia: z.enum(['alta', 'media', 'baja']).default('media'),
    validar: z.boolean().default(false), // marker [VALIDAR] pendiente de despacho
    canonical: z.string().optional(),
    ogImage: z.string().default('/assets/og-pilar-fiscal.jpg'),
  }),
});

// Subverticales PyME — 7 giros
const pyme = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pyme' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    giro: z.string(),
    canonical: z.string().optional(),
    ogImage: z.string().default('/assets/og-pilar.jpg'),
  }),
});

export const collections = { centro, reformas, pyme };
