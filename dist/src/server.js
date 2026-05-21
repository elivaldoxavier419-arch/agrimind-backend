import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { Server } from 'socket.io';
import { sensorRoutes } from './routes/sensor.js';
import { healthRoutes } from './routes/health.js';
import { authRoutes } from './routes/auth.js';
async function main() {
    const app = Fastify({ logger: true });
    await app.register(cors, {
        origin: (origin, cb) => {
            if (!origin || origin.startsWith('http://localhost')) {
                cb(null, true);
            }
            else {
                cb(null, process.env['CORS_ORIGIN'] === origin);
            }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        credentials: true,
    });
    await app.register(sensorRoutes);
    await app.register(healthRoutes);
    await app.register(authRoutes);
    const PORT = Number(process.env['PORT']) || 3000;
    const HOST = process.env['HOST'] || '0.0.0.0';
    try {
        await app.listen({ port: PORT, host: HOST });
        console.log(`Servidor AgriMind Online em http://localhost:${PORT}`);
        const io = new Server(app.server, {
            cors: { origin: '*', methods: ['GET', 'POST'] },
        });
        io.on('connection', (socket) => {
            console.log(`[Socket] Cliente conectado: ${socket.id}`);
            socket.on('disconnect', () => {
                console.log(`[Socket] Cliente desconectado: ${socket.id}`);
            });
        });
        app.decorate('io', io);
        app.addHook('onClose', async () => {
            io.close();
        });
    }
    catch (err) {
        app.log.error(err);
        throw err;
    }
    const signals = ['SIGINT', 'SIGTERM'];
    for (const signal of signals) {
        process.on(signal, async () => {
            await app.close();
            process.exit(0);
        });
    }
}
main().catch((err) => {
    console.error('Falha ao iniciar o servidor:', err?.message ?? err);
});
//# sourceMappingURL=server.js.map