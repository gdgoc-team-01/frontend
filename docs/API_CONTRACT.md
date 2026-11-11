# API Contract — Draft / Not Agreed

**Status: proposal only. No endpoints or payloads below are approved by BE.**

## Collaboration rules

1. Agree on API base URL, versioning, authentication, error format and pagination with BE.
2. Document each approved endpoint with method/path, request, response, error codes and sample payload.
3. Generate or maintain TypeScript types from an agreed OpenAPI schema if available.
4. Do not assume precise coordinates may appear in public GET responses.
5. Use mock adapters until BE confirms a contract; do not treat mocks as authoritative.

## Contract checklist

| Domain        | Required capabilities                                  | Status  |
| ------------- | ------------------------------------------------------ | ------- |
| Auth          | KNU email verification, session/refresh/logout         | Pending |
| Zones         | zone IDs, labels, map geometry, counts                 | Pending |
| Posts         | list/detail/create, image upload, status               | Pending |
| Matching      | pre-publication candidate search, score display policy | Pending |
| Chat          | rooms, messages, read state, realtime channel          | Pending |
| Notifications | matching events, read state, push token                | Pending |
| Privacy       | coordinate visibility, image masking, retention        | Pending |
