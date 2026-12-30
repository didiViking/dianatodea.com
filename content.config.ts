import { defineCollection, z } from "astro:content";
const common = {
  title: z.string(), description: z.string(), date: z.coerce.date(),
  tags: z.array(z.string()).default([]), draft: z.boolean().default(false),
  externalUrl: z.string().url().optional()
};
const blog = defineCollection({ type: "content", schema: z.object({ ...common, source: z.string().optional() }) });
const projects = defineCollection({ type: "content", schema: z.object({ ...common, repository: z.string().url().optional(), demo: z.string().url().optional() }) });
const talks = defineCollection({ type: "content", schema: z.object({ ...common, event: z.string(), location: z.string().optional(), slides: z.string().url().optional(), recording: z.string().url().optional(), eventUrl: z.string().url().optional() }) });
const community = defineCollection({ type: "content", schema: z.object({ ...common, organization: z.string(), role: z.string().optional(), organizationUrl: z.string().url().optional() }) });
export const collections = { blog, projects, talks, community };