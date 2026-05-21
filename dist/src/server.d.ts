import 'dotenv/config';
import { Server } from 'socket.io';
declare module 'fastify' {
    interface FastifyInstance {
        io: Server;
    }
}
//# sourceMappingURL=server.d.ts.map