---
order: 3
---

# Backend

Open Library's backend is in a transition period. This page is a short overview of the core systems.

## Current Stack

- **API direction:** We are migrating API endpoints to [FastAPI](/projects/fastapi-migration.md).
- **How the local services fit together:** See [Local Development Architecture](/developers/backend/local-architecture.md) for a diagram of the Docker services and their connections.
- **Endpoint lookup during migration:** Use [Endpoints (Transition)](/developers/backend/endpoints.md) for current route/API pointers until FastAPI auto-docs are live.
- **Legacy framework:** Much of the current app still runs on [web.py](https://webpy.org/) via Infogami. See [Backend General Guide](/developers/backend/general.md) and [Understanding the Data Model](/developers/backend/understanding-the-data-model.md).
- **Caching:** We use **memcached** for performance and hot-path caching.
- **Database:** We use **PostgreSQL 9.3** and are working to migrate to a much newer version; upgrade work is tracked in [issue #5675](https://github.com/internetarchive/openlibrary/issues/5675).
- **Search:** We use **Apache Solr** for search indexing and query features. See [Solr/Search Tech Guide](/advanced/solr.md).
