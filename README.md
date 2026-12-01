Pages that show data from Waiterio in different views. Ideal for showing dishes to kitchen and change the status of them. Pages are also able to connect to printers (through a server, using POC protocol) an print/reprint data from Waiterio.

## Mock API

Run the mock API with Node.js (no dependencies required):

```sh
node mock-server/mock-server.js
```

The API serves:

- `GET http://127.0.0.1:3001/api/v3/meals?restaurantId=xxx&startTime=xxx`
- `GET http://127.0.0.1:3001/api/v3/menus?restaurantId=xxx`
- `POST http://127.0.0.1:3001/api/v3/authentication`

Authentication and query values are ignored. The authentication response uses a
fake token. To use the mock from the app, change `window.apiURL` in
`js/settings.js` to `http://127.0.0.1:3001/api/v3` while testing, then restore
the production URL when finished.

Meal responses are loaded from `mock-server/mock-data/meals.json` for each
request. Add orders to the array or add itemstamps to an order's `itemstamps`
object. Each itemstamp should include a `status` and an `item` object with
`id`, `name`, and `price`.

Menu responses are loaded from `mock-server/mock-data/menus.json` for each
request. The `restaurantId` query value is ignored.
