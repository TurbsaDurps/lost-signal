import express from 'express';
import { fileURLToPath } from 'node:url';

const app = express();
const client = fileURLToPath(new URL('../../client/dist/', import.meta.url));
app.disable('x-powered-by');
app.use(express.static(client));
const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Lost Signal server listening on http://localhost:${port}`));
