# Local Development Architecture

This page shows which services run when you start Open Library with Docker, and how they connect. The service definitions live in [`compose.yaml`](https://github.com/internetarchive/openlibrary/blob/master/compose.yaml) (base) and [`compose.override.yaml`](https://github.com/internetarchive/openlibrary/blob/master/compose.override.yaml) (local development additions).

## How the Services Connect

```mermaid
%%{init: {"flowchart": {"curve": "basis", "nodeSpacing": 45, "rankSpacing": 70}} }%%
flowchart LR
    browser(["Your browser"])

    subgraph apps["Applications"]
        direction TB
        web["web :8080<br>legacy web.py application"]
        fast["fast_web :18080<br>FastAPI application"]
    end

    browser -->|"web pages and API requests"| apps

    mc[("memcached")]
    pg[("postgres")]
    ib["infobase :7000"]
    solr[("solr :8983")]
    mock["mockservices<br>fake archive.org APIs"]
    upd["solr-updater"]
    covers["covers :7075<br>book cover images"]

    apps -->|"cache"| mc
    apps -->|"reads"| pg
    apps -->|"writes"| ib
    ib -->|"persists"| pg
    apps -->|"search"| solr
    apps -->|"IA API stubs"| mock
    upd -->|"polls recent changes"| apps
    upd -->|"sends index updates"| solr
    browser -.->|"localhost:7075"| covers
```

The two application containers sit side by side on purpose. `web` is the legacy web.py application that serves most pages today. `fast_web` is the newer FastAPI application. New endpoints should be built in `fast_web`, and over time more traffic moves from `web` to `fast_web`.

Both applications connect to the data stores in the same way, so the diagram draws their connections as one group. They cache in memcached, read directly from postgres, write through infobase, query solr, and call the fake archive.org APIs in local development. This split comes from the `hybrid` connection type (see `connection_type` in [`conf/openlibrary.yml`](https://github.com/internetarchive/openlibrary/blob/master/conf/openlibrary.yml)): reads go directly to postgres, and writes go through infobase, which persists to postgres. Every arrow above is verified against the code and config files.

The `home` container also runs on both networks; it executes one-off scripts and maintenance jobs, so it has no fixed place in the request flow.

## The Services

| Service        | Purpose                                                            | Local address                     |
| -------------- | ------------------------------------------------------------------ | --------------------------------- |
| `web`          | Legacy web.py application. Serves most openlibrary.org pages today | <http://localhost:8080>           |
| `fast_web`     | New FastAPI application. New endpoints go here                     | <http://localhost:18080>          |
| `db`           | PostgreSQL database. Stores all catalog and account data           | internal to Docker only           |
| `infobase`     | Infogami data server. Handles wiki-style edits and revisions       | internal, port 7000               |
| `memcached`    | Cache for frequent database queries                                | internal                          |
| `solr`         | Search engine. Powers search results and autocomplete              | internal, port 8983               |
| `solr-updater` | Watches recent edits and keeps the solr index current              | none                              |
| `covers`       | Coverstore. Serves book cover images to your browser directly      | <http://localhost:7075>           |
| `mockservices` | Stands in for archive.org APIs. Captures email with Mailpit        | <http://localhost:8025> (Mailpit) |
| `home`         | Utility container for scripts, cron jobs, and maintenance          | none                              |

Services without a local address listen only inside the Docker network. You reach them through the `web` or `fast_web` applications.

## Related Guides

- [Quick Start](/developers/quick-start.md) — start these services for the first time
- [Lifecycle of a Network Request](/developers/misc/request-lifecycle.md) — what happens inside the `web` application after a request arrives
- [Docker Guide](/developers/tools/docker.md) — build details, volumes, and troubleshooting
