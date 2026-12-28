import { createServer } from 'node:http';

const rides = [
  { id: 1, loop: 'lake', vehicle: 'tram' },
  { id: 2, loop: 'hill', vehicle: 'bus' },
  { id: 3, loop: 'lake', vehicle: 'bus' },
  { id: 4, loop: 'gate', vehicle: 'tram' },
];

function positive(value, fallback) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

createServer((request, response) => {
  const { pathname, searchParams } = new URL(request.url, 'http://localhost');
  if (request.method !== 'GET' || pathname !== '/rides') {
    response.writeHead(404).end();
    return;
  }

  const page = positive(searchParams.get('page'), 1);
  const limit = Math.min(positive(searchParams.get('limit'), 10), 50);
  const loop = searchParams.get('loop');
  const vehicle = searchParams.get('vehicle');
  const results = rides.filter(ride => (!loop || ride.loop === loop) && (!vehicle || ride.vehicle === vehicle));
  const start = (page - 1) * limit;
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(results.slice(start, start + limit)));
}).listen(3037, '127.0.0.1');
