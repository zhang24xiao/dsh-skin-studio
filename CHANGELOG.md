# Changelog

## 0.1.0 — 2026-11-27

Initial release.

- Sidebar-footer **Visual style** entry, expanded row and 36px rail icon.
- Five full-interface skins: pixel terminal, neon night, paper ink, frosted
  glass, moss; plus a native reset.
- Theme-service token override layer; the native light/dark/system preference
  is never written.
- Persistence in the `dsh-skin-studio` settings namespace with a localStorage
  boot cache.
- Committed `lib/` and `client/` output, so GitHub installs need no build
  permission.
- 14 tests covering palettes, bundle contract, schema and store lifecycle.
