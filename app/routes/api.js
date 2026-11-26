
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'Enterprise DevOps Automation Platform',
        application: 'DevOps Capstone',
        version: process.env.APP_VERSION || 'v1',
        status: 'Running'
    });
});

router.get('/health', (req, res) => {
    res.status(200).json({ status: 'Healthy' });
});

router.get('/ready', (req, res) => {
    res.status(200).json({ status: 'Ready' });
});

router.get('/version', (req, res) => {
    res.json({
        version: process.env.APP_VERSION || 'v1'
    });
});

router.get('/api/feature', (req, res) => {
    res.json({
        featureBanner: process.env.FEATURE_BANNER === 'true'
    });
});

module.exports = router;
