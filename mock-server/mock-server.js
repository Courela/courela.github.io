const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');

const host = '127.0.0.1';
const port = Number(process.env.MOCK_SERVER_PORT || 3001);
const mealsPath = join(__dirname, 'mock-data', 'meals.json');
const authenticationPath = join(__dirname, 'mock-data', 'authentication.json');
const menusPath = join(__dirname, 'mock-data', 'menus.json');
const mealsEndpoint = '/api/v3/meals';
const authenticationEndpoint = '/api/v3/authentication';
const menusEndpoint = '/api/v3/menus';

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || host}`);
  const isMealsEndpoint = url.pathname === mealsEndpoint;
  const isAuthenticationEndpoint = url.pathname === authenticationEndpoint;
  const isMenusEndpoint = url.pathname === menusEndpoint;
  if (!isMealsEndpoint && !isAuthenticationEndpoint && !isMenusEndpoint) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');

  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }

  const allowedMethod = isAuthenticationEndpoint ? 'POST' : 'GET';
  if (request.method !== allowedMethod) {
    response.writeHead(405, { Allow: `${allowedMethod}, OPTIONS` });
    response.end('Method not allowed');
    return;
  }

  try {
    const dataPath = isMealsEndpoint ? mealsPath : isAuthenticationEndpoint ? authenticationPath : menusPath;
    const data = await readFile(dataPath, 'utf8');
    JSON.parse(data);
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8'
    });
    response.end(data);
  } catch (error) {
    const dataPath = isMealsEndpoint ? mealsPath : isAuthenticationEndpoint ? authenticationPath : menusPath;
    console.error(`Unable to read mock data from ${dataPath}:`, error);
    response.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Unable to load mock data' }));
  }
});

server.listen(port, host, () => {
  console.log(`Mock API listening at http://${host}:${port}`);
});

server.on('error', (error) => {
  console.error('Mock API server failed:', error);
  process.exitCode = 1;
});
