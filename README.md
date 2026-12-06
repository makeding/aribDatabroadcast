# ARIB data broadcasting web frontend

Shared B24/BML and B60/HTML frontend for native data-broadcast hosts.
Build with `pnpm install --frozen-lockfile` and `pnpm build`.
The host supplies the native bridge, broadcast resources, and the fonts at
`/databroadcast/fonts/`; the frontend does not package those fonts.
