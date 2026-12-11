# aribdatabroadcast

Shared B24/BML and B60/HTML frontend for native data-broadcast hosts.
The BML dependency is pinned to the `makeding/web-bml` GitHub fork and the
HTML5 dependency is the published `libaribhtml5` package. Build this frontend with
`pnpm install --frozen-lockfile` and `pnpm build`.
The host supplies the native bridge, broadcast resources, and the fonts at
`/databroadcast/fonts/`; the frontend does not package those fonts.
