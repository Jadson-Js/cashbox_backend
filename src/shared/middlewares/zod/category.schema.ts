import { z } from 'zod';

export const id = z.object({
  id: z.string(),
});
export const icon_name = z.object({
  icon_name: z.string(),
});
export const title = z.object({
  title: z.string(),
});
export const icon_color = z.object({
  icon_color: z.string(),
});
export const createSchemaBody = icon_name.merge(title).merge(icon_color);
export const updateSchemaParams = id;
export const updateSchemaBody = icon_name.merge(title).merge(icon_color);
export const deleteSchemaParams = id;
