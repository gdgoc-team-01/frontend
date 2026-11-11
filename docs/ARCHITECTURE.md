# Frontend Architecture (working proposal)

- Stack: Expo / React Native / TypeScript. Zustand installed; verify other packages in `package.json`.
- Routes currently live in `src/app/`. Keep routes thin; do not migrate without approval.

```text
src/
  app/                  # Expo Router
  features/             # auth, campus-map, posts, matching, chat, notifications
  components/ui/        # reusable UI
  stores/               # Zustand: client state only
  services/             # typed API transport/adapters
  hooks/ types/ constants/ utils/
assets/                  # design-provided map and media
```

- Remote data: TanStack Query if installed; do not duplicate remote caches in Zustand.
- No BE yet: isolated, explicitly labeled mocks; do not treat mock fields as agreed API.
- Keep private coordinates out of public view models and logs.
- Unresolved: routes, auth persistence, chat transport, notification infrastructure, SVG handling, fetch vs Axios.
- Verify via existing scripts; bundler success is not device QA.
