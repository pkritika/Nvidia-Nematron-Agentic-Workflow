const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    const proxy = createProxyMiddleware({
        target: 'http://localhost:4000',
        changeOrigin: true,
    });

    app.use((req, res, next) => {
        // Check if the request path starts with one of our API endpoints
        const apiPaths = ['/transcribe', '/orchestrate', '/stream-workflow'];
        if (apiPaths.some(path => req.path.startsWith(path))) {
            return proxy(req, res, next);
        }
        next();
    });
};
