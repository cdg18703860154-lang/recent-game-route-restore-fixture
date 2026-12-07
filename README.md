# Restore recently played links after a catalog update

A browser game directory can keep a newest-first list of recent game identifiers in browser storage. A later catalog update can remove a game while leaving that identifier on the device. Before rebuilding links, intersect the saved identifiers with the current catalog and keep the original order.

`restoreRecentRoutes` reads a JSON array of saved identifiers and an array of current catalog slugs. It trims and lowercases old identifiers, drops unknown or invalid items, and keeps the first occurrence of each remaining slug. The returned links use the example's local `/play/` route. Invalid storage produces an empty list, so the caller can display its empty state.

## Run the fixture

With Node.js 18 or newer, run from this directory.

```sh
node --test recent-routes.test.mjs
```

The tests use synthetic titles. They cover order after a catalog change, normalization and duplicate retention, removed games, malformed storage, and validation of catalog entries. The fixture runs without a browser, network, or third-party packages.

## Source context

Best Daily Games stores its recent and favorite games in browser storage. This independent example uses an invented catalog and route format to demonstrate how a directory can restore such a list when the catalog changes. [Recently played catalog](https://bestdailygames.org/?view=recent) · [Best Daily Games storage policy](https://bestdailygames.org/privacy)
