import { z } from 'zod';

export const sensorBodySchema = z.object({
  temperatura: z.number().min(-50).max(100),
  umidadeAr: z.number().min(0).max(100),
  qualidadeAr: z.number().min(0).max(4095),
  umidadeSolo: z.number().min(0).max(4095),
  ventilador: z.boolean(),
  bomba: z.boolean(),
  userId: z.number().int().positive().optional(),
});

export type SensorBody = z.infer<typeof sensorBodySchema>;
