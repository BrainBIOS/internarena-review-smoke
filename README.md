# Tiny transit examples

Synthetic data and small examples for an automated review integration test. All routes and counts are fictional. No deployment is attached to this repository.

## List shuttle rides

Run `node api/rides.mjs` with Node.js 22. The endpoint uses four fictional trips.

`GET /rides` accepts four optional parameters.

- `page` starts at 1.
- `limit` defaults to 10 and is capped at 50.
- `loop` selects a route such as lake, hill or gate.
- `vehicle` selects bus or tram.

For the second lake ride, try `curl 'http://127.0.0.1:3037/rides?loop=lake&page=2&limit=1'`.
