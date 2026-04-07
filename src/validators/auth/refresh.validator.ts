import { z } from "zod";

export const refreshSchema = z.object({
  cookies: z.object({
    refreshToken: z.string(),
  }),
});

export type RefreshSchema = z.infer<typeof refreshSchema>;
