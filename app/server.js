
const express = require('express');
const apiRoutes = require('./routes/api');
const client = require('prom-client');

const app = express();
const PORT = process.env.PORT || 3000;

// Prometheus metrics registry
const register = new client.Registry();

client.collectDefaultMetrics({ register });

// Count HTTP requests
const httpRequests = new client.Counter({
    name: 'capstone_http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'status_code'],
    registers: [register]
});

// Measure HTTP response time
const responseDuration = new client.Histogram({
    name: 'capstone_http_response_duration_seconds',
    help: 'HTTP response duration in seconds',
    labelNames: ['method'],
    registers: [register]
});

app.use(express.json());

// Collect application metrics
app.use((req, res, next) => {
    if (req.path === '/metrics') {
        return next();
    }

    const endTimer = responseDuration.startTimer();

    res.on('finish', () => {
        httpRequests.inc({
            method: req.method,
            status_code: String(res.statusCode)
        });

        endTimer({ method: req.method });
    });

    next();
});

// Structured request logging
app.use((req, res, next) => {
    console.log(JSON.stringify({
        timestamp: new Date().toISOString(),
        method: req.method,
        path: req.path
    }));
    next();
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
    res.setHeader('Content-Type', register.contentType);
    res.end(await register.metrics());
});

// Application routes
app.use('/', apiRoutes);

// Start server
if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`DevOps Capstone running on port ${PORT}`);
    });
}

module.exports = app;
