import z from "zod";

export const getValSchema = () => {
  return z.object({
    login: z
      .string()
      .min(1)
      .min(4)
      .regex(/^[a-zA-Z0-9]+$/),
    password: z
      .string()
      .min(1)
      .min(5)
      .regex(/^[a-zA-Z0-9]+$/),
  });
};
