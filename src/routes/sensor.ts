import type { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';
import { sensorBodySchema } from '../validators/sensor.js';

function emitNewReading(app: FastifyInstance, registro: any) {
  try {
    app.io.emit('new-reading', registro);
  } catch {
    // socket not ready
  }
}

function logLeitura(t: number, u: number, q: number, s: number, vent: boolean, bomb: boolean) {
  console.log('');
  console.log('─── Nova Leitura dos Sensores ───');
  console.log(`  Temperatura : ${t}°C`);
  console.log(`  Umidade Ar  : ${u}%`);
  console.log(`  Qualidade Ar: ${q}`);
  console.log(`  Umidade Solo: ${s}`);
  console.log(`  Ventilador  : ${vent ? 'LIGADO' : 'DESLIGADO'}`);
  console.log(`  Bomba       : ${bomb ? 'LIGADA' : 'DESLIGADA'}`);
  console.log('─────────────────────────────────');
}

async function saveReading(app: FastifyInstance, reply: any, body: any) {
  const parsed = sensorBodySchema.safeParse(body);

  if (!parsed.success) {
    return reply.status(400).send({
      error: 'Dados inválidos',
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { temperatura, umidadeAr, qualidadeAr, umidadeSolo, ventilador, bomba, userId } = parsed.data;
  logLeitura(temperatura, umidadeAr, qualidadeAr, umidadeSolo, ventilador, bomba);

  try {
    const registro = await prisma.leitura.create({
      data: { temperatura, umidadeAr, qualidadeAr, umidadeSolo, ventilador, bomba, userId: userId ?? null },
    });

    emitNewReading(app, registro);

    return reply.status(201).send({ status: 'Sucesso', id: registro.id });
  } catch (error) {
    app.log.error(error);
    return reply.status(500).send({ error: 'Erro ao salvar no banco de dados' });
  }
}

export async function sensorRoutes(app: FastifyInstance) {
  // Rotas originais (ESP32)
  app.post('/api/dados', async (request, reply) => {
    return saveReading(app, reply, request.body);
  });

  app.post('/dados', async (request, reply) => {
    return saveReading(app, reply, request.body);
  });

  app.get('/api/historico', async (_request, reply) => {
    try {
      const dados = await prisma.leitura.findMany({
        orderBy: { createdAt: 'desc' },
        take: 20,
      });

      return reply.send(dados);
    } catch (error) {
      _request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar histórico' });
    }
  });

  app.get('/api/leituras', async (_request, reply) => {
    try {
      const dados = await prisma.leitura.findMany({
        orderBy: { createdAt: 'desc' },
        take: 1,
      });

      return reply.send(dados[0] ?? null);
    } catch (error) {
      _request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar última leitura' });
    }
  });

  // Rotas compatíveis com o frontend (com userId) - com /api
  app.post('/api/sensors', async (request, reply) => {
    return saveReading(app, reply, request.body);
  });

  app.get('/api/sensors/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { limit } = request.query as { limit?: string };

    try {
      const dados = await prisma.leitura.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: limit ? Number(limit) : 20,
      });

      return reply.send(dados);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar leituras' });
    }
  });

  app.get('/api/sensors/:userId/latest', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      const dados = await prisma.leitura.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: 1,
      });

      return reply.send(dados[0] ?? null);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar última leitura' });
    }
  });

  // Rotas compatíveis sem /api (para o frontend)
  app.post('/sensors', async (request, reply) => {
    return saveReading(app, reply, request.body);
  });

  app.get('/sensors/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { limit } = request.query as { limit?: string };

    try {
      const dados = await prisma.leitura.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: limit ? Number(limit) : 20,
      });

      return reply.send(dados);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar leituras' });
    }
  });

  app.get('/sensors/:userId/latest', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      const dados = await prisma.leitura.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: 1,
      });

      return reply.send(dados[0] ?? null);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar última leitura' });
    }
  });
}
