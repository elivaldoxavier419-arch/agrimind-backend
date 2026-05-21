import type { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

interface CreateSatelliteBody {
  userId: number;
  fonte?: string;
  temperatura?: number;
  humidadeAr?: number;
  humidadeSolo?: number;
  qualidadeAr?: number;
  precipitacao?: number;
}

export async function satelliteRoutes(app: FastifyInstance) {
  app.post('/api/satellite', async (request, reply) => {
    try {
      const body = request.body as CreateSatelliteBody;

      if (!body.userId) {
        return reply.status(400).send({ error: 'userId é obrigatório' });
      }

      const data = await prisma.satelliteData.create({
        data: {
          userId: body.userId,
          fonte: body.fonte ?? 'satellite',
          temperatura: body.temperatura ?? null,
          umidadeAr: body.humidadeAr ?? null,
          umidadeSolo: body.humidadeSolo ?? null,
          qualidadeAr: body.qualidadeAr ?? null,
          precipitacao: body.precipitacao ?? null,
        },
      });

      return reply.status(201).send(data);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao criar dado de satélite' });
    }
  });

  app.get('/api/satellite/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { limit } = request.query as { limit?: string };

    try {
      const dados = await prisma.satelliteData.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: limit ? Number(limit) : 20,
      });

      return reply.send(dados);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar dados de satélite' });
    }
  });

  app.get('/api/satellite/:userId/latest', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      const dados = await prisma.satelliteData.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: 1,
      });

      return reply.send(dados[0] ?? null);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar último dado de satélite' });
    }
  });

  app.post('/api/satellite/fetch/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      // Simula busca de dados de satélite de API externa
      const data = await prisma.satelliteData.create({
        data: {
          userId: Number(userId),
          fonte: 'api-externa',
          temperatura: Math.random() * 40,
          umidadeAr: Math.random() * 100,
          umidadeSolo: Math.random() * 100,
          precipitacao: Math.random() * 50,
        },
      });

      return reply.send(data);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar dados da API externa' });
    }
  });

  // Versões sem /api (para o frontend)
  app.post('/satellite', async (request, reply) => {
    try {
      const body = request.body as CreateSatelliteBody;

      if (!body.userId) {
        return reply.status(400).send({ error: 'userId é obrigatório' });
      }

      const data = await prisma.satelliteData.create({
        data: {
          userId: body.userId,
          fonte: body.fonte ?? 'satellite',
          temperatura: body.temperatura ?? null,
          umidadeAr: body.humidadeAr ?? null,
          umidadeSolo: body.humidadeSolo ?? null,
          qualidadeAr: body.qualidadeAr ?? null,
          precipitacao: body.precipitacao ?? null,
        },
      });

      return reply.status(201).send(data);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao criar dado de satélite' });
    }
  });

  app.get('/satellite/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { limit } = request.query as { limit?: string };

    try {
      const dados = await prisma.satelliteData.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: limit ? Number(limit) : 20,
      });

      return reply.send(dados);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar dados de satélite' });
    }
  });

  app.get('/satellite/:userId/latest', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      const dados = await prisma.satelliteData.findMany({
        where: { userId: Number(userId) },
        orderBy: { createdAt: 'desc' },
        take: 1,
      });

      return reply.send(dados[0] ?? null);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar último dado de satélite' });
    }
  });

  app.post('/satellite/fetch/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      const data = await prisma.satelliteData.create({
        data: {
          userId: Number(userId),
          fonte: 'api-externa',
          temperatura: Math.random() * 40,
          umidadeAr: Math.random() * 100,
          umidadeSolo: Math.random() * 100,
          precipitacao: Math.random() * 50,
        },
      });

      return reply.send(data);
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({ error: 'Erro ao buscar dados da API externa' });
    }
  });
}
