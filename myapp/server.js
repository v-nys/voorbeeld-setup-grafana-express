const express = require('express');
const promMid = require('express-prometheus-middleware');
const app = express();
const port = 8000;

app.use(promMid({
    metricsPath: '/metrics',
    collectDefaultMetrics: true,
    requestDurationBuckets: [0.1, 0.5, 1, 1.5],
    requestLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400],
    responseLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400],
}));

app.get('/a', (_req, res, _next) => {
    res.send("hello!");
});

app.get('/b', (_req, res, _next) => {
    res.send("world!");
});

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
