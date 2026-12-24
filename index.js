import express from 'express';
import apiApp from './server/index.js';

const app = express();

app.use(apiApp);

export default app;