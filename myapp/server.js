const express = require('express');
const promBundle = require('express-prom-bundle');
const metricsMiddleware = promBundle({ includeMethod: true, includePath: true });
const app = express();
const port = 8000;


app.use(metricsMiddleware);

app.get('/a', (_req, res, _next) => {
    res.send("hello!");
});

app.get('/b', (_req, res, _next) => {
    res.send("world!");
});

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
