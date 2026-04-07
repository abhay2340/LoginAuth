import { z } from "zod";

export const logoutSchema = z.object({
  cookies: z.object({
    refreshToken: z.string(),
  }),
});

export type LogoutSchema = z.infer<typeof logoutSchema>;
