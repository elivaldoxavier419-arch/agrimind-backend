export async function healthRoutes(app) {
    app.get('/health', async () => ({
        status: 'ok',
        timestamp: new Date().toISOString(),
    }));
}
//# sourceMappingURL=health.js.map