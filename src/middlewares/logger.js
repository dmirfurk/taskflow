import fs from 'fs';

const logFile = new URL('../../logs/requests.log', import.meta.url);

// her isteği konsola ve logs/requests.log dosyasına yazar
export function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const time = new Date().toISOString();
    const line = `[${time}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`;
    console.log(line);
    fs.appendFile(logFile, line + '\n', () => {});
  });

  next();
}
