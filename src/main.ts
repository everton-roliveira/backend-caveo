
if (typeof (globalThis as any).ReadableStream === 'undefined') {
  try {
    // Node provides web streams in 'stream/web'
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { ReadableStream } = require('stream/web');
    (globalThis as any).ReadableStream = ReadableStream;
  } catch (err) {
    // ignore; environment might already have ReadableStream
  }
}

import 'reflect-metadata';
import app from './adapter/config/app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
