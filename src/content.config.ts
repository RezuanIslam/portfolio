import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (folder: string) => glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

// Every collection has an optional `draft` flag: draft items are hidden on the live site.
const draft = z.boolean().default(false);

export const collections = {
  publications: defineCollection({
    loader: md('publications'),
    schema: z.object({
      title: z.string(),
      kind: z.enum(['Conference paper', 'Journal article', 'Dissertation', 'Thesis', 'Preprint']),
      venue: z.string(),
      date: z.coerce.date(),
      dateLabel: z.string().optional(),
      authorPosition: z.string(), // e.g. "1st of 5" or "Sole author"
      theme: z.enum(['AI for Security', 'AI for Health', 'AI for Agriculture']),
      link: z.string().optional(),
      doi: z.string().optional(),
      draft,
    }),
  }),
  projects: defineCollection({
    loader: md('projects'),
    schema: z.object({
      title: z.string(),
      category: z.enum(['Cybersecurity', 'Digital Forensics', 'Software Engineering', 'AI / Machine Learning']),
      summary: z.string(),
      context: z.string().optional(), // e.g. "Therap JavaFest", "NASA Space Apps 2024"
      stack: z.array(z.string()).default([]),
      highlights: z.array(z.string()).default([]),
      github: z.string().optional(),
      video: z.string().optional(),
      demo: z.string().optional(),
      order: z.number().default(50),
      featured: z.boolean().default(false),
      draft,
    }),
  }),
  achievements: defineCollection({
    loader: md('achievements'),
    schema: z.object({
      title: z.string(),
      type: z.enum(['Competition', 'Hackathon', 'Media feature', 'Award', 'Grant', 'Talk']),
      organisation: z.string(),
      year: z.number(),
      dateLabel: z.string().optional(),
      role: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      draft,
    }),
  }),
  volunteering: defineCollection({
    loader: md('volunteering'),
    schema: z.object({
      organisation: z.string(),
      role: z.string(),
      period: z.string().optional(),
      sortYear: z.number(),
      summary: z.string(),
      events: z
        .array(
          z.object({
            title: z.string(),
            date: z.string().optional(),
            description: z.string().optional(),
            photo: z.string().optional(),
            certificate: z.string().optional(),
          }),
        )
        .default([]),
      draft,
    }),
  }),
  certifications: defineCollection({
    loader: md('certifications'),
    schema: z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.string().optional(),
      domain: z.enum(['Cybersecurity', 'Digital Forensics', 'Software Engineering', 'AI & Data Science']),
      credentialUrl: z.string().optional(),
      draft,
    }),
  }),
  skills: defineCollection({
    loader: md('skills'),
    schema: z.object({
      stack: z.string(),
      order: z.number(),
      tagline: z.string(),
      groups: z.array(z.object({ name: z.string(), items: z.array(z.string()) })),
      draft,
    }),
  }),
  travel: defineCollection({
    loader: md('travel'),
    schema: z.object({
      place: z.string(),
      country: z.string(),
      status: z.enum(['Visited', 'Next']),
      when: z.string().optional(), // "March 2025"
      type: z.enum(['Hike', 'City', 'Family', 'Conference', 'Nature', 'Pilgrimage']).optional(),
      photos: z.array(z.string()).default([]),
      story: z.string().optional(),
      lesson: z.string().optional(),
      lat: z.number().optional(),
      lng: z.number().optional(),
      draft: z.boolean().default(true), // template entries start hidden
    }),
  }),
  timeline: defineCollection({
    loader: md('timeline'),
    schema: z.object({
      year: z.number(),
      label: z.string(), // shown e.g. "Mar 2026"
      title: z.string(),
      lane: z.enum(['Research', 'Softilo', 'Engineering', 'Life']),
      sort: z.number().default(0),
      draft,
    }),
  }),
  books: defineCollection({
    loader: md('books'),
    schema: z.object({
      title: z.string(),
      author: z.string().optional(),
      genre: z.enum(['Religious', 'Science fiction', 'Literature', 'Non-fiction', 'Technical']),
      note: z.string().optional(),
      draft,
    }),
  }),
};
