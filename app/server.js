
const express = require('express');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Structured request logging
app.use((req, res, next) => {
    console.log(JSON.stringify({
        timestamp: new Date().toISOString(),
        method: req.method,
        path: req.path
    }));
    next();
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
