import { z } from 'zod';
export declare const sensorBodySchema: z.ZodObject<{
    temperatura: z.ZodNumber;
    umidadeAr: z.ZodNumber;
    qualidadeAr: z.ZodNumber;
    umidadeSolo: z.ZodNumber;
    ventilador: z.ZodBoolean;
    bomba: z.ZodBoolean;
}, z.core.$strip>;
export type SensorBody = z.infer<typeof sensorBodySchema>;
//# sourceMappingURL=sensor.d.ts.map