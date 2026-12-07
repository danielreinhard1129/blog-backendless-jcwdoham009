import z from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, { error: "Name must be at leats 3 character" }),
  email: z.email(),
  password: z
    .string()
    .min(6, { error: "Password must be at leats 6 character" })
    .regex(/[A-Z]/, {
      error: "Password must contain at leats one uppercase letter",
    })
    .regex(/[a-z]/, {
      error: "Password must contain at leats one lowercase letter",
    })
    .regex(/[0-9]/, {
      error: "Password must contain at leats one number",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Password must contain at leats one special character",
    }),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(1, { error: "Password must be at leats 1 character" }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
