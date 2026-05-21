import { prisma } from '../lib/prisma.js';
import crypto from 'node:crypto';
export async function authRoutes(app) {
    app.post('/api/auth/register', async (request, reply) => {
        try {
            const { nome, email, phone } = request.body;
            if (!email) {
                return reply.status(400).send({ error: 'Email é obrigatório' });
            }
            const existing = await prisma.user.findUnique({ where: { email } });
            if (existing) {
                return reply.status(409).send({ error: 'Email já cadastrado' });
            }
            const user = await prisma.user.create({
                data: {
                    nome,
                    email,
                    telefone: phone || null,
                },
                select: { id: true, email: true, nome: true, telefone: true },
            });
            const token = crypto.randomBytes(32).toString('hex');
            return reply.status(201).send({ token, user });
        }
        catch (error) {
            app.log.error(error);
            return reply.status(500).send({ error: 'Erro ao cadastrar utilizador' });
        }
    });
    app.post('/api/auth/login', async (request, reply) => {
        try {
            const { email, phone } = request.body;
            if (!email) {
                return reply.status(400).send({ error: 'Email é obrigatório' });
            }
            const user = await prisma.user.findUnique({
                where: { email },
                select: { id: true, email: true, nome: true, telefone: true },
            });
            if (!user) {
                return reply.status(401).send({ error: 'Email não encontrado' });
            }
            const token = crypto.randomBytes(32).toString('hex');
            return reply.send({ token, user });
        }
        catch (error) {
            app.log.error(error);
            return reply.status(500).send({ error: 'Erro ao autenticar' });
        }
    });
}
//# sourceMappingURL=auth.js.map