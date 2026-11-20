# Data Model

## Adding new Tables

Interested in adding a new table to our schema? Add its DDL to [`openlibrary/core/schema.sql`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/schema.sql) and write its model with the async pool described below. [`yearly_reading_goals.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/yearly_reading_goals.py) is the reference example. For an older end-to-end example of adding a table, see [PR #7928](https://github.com/internetarchive/openlibrary/pull/7928/files) (from 2023, so its database code uses the legacy sync handle).

## Querying for Data

Most data (works, editions, authors, lists) is not queried with SQL; see the next section. A handful of features keep their own SQL tables (listed under [Open Library Feature Tables](#open-library-feature-tables)). New code queries these tables through the async psycopg3 pool in [`openlibrary/core/async_db.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/async_db.py):

```py
from openlibrary.core.async_db import fetch_val

count = await fetch_val("SELECT count(*) FROM bookshelves_books")
```

Placeholders use psycopg3's `%(name)s` style. The older sync handle (`from openlibrary.core import db; db.get_db()`) is legacy: Ruff rule `TID251` blocks new imports of it, so do not add new queries that use it. Legacy web.py code calls async model methods through `async_bridge.run` (methods with a `_sync` suffix). For the full rules and a worked migration (`openlibrary/core/yearly_reading_goals.py`), read the [database guide](https://github.com/internetarchive/openlibrary/blob/master/docs/core/database.md) in the codebase.

### Fetching Things Individually or in Bulk

From within routes and handlers, it's much more common to use the site object to fetch individual or multiple records. In FastAPI code it comes from the `site` ContextVar in `openlibrary/utils/request_context.py`; legacy web.py code uses `web.ctx.site`:

```py
from openlibrary.utils.request_context import site

doc = site.get().get("/works/OL5285479W")
keys = ["/works/OL5285479W", "/works/OL257943W", "/works/OL27448W"]
docs = site.get().get_many(keys)

# Legacy web.py code
doc = web.ctx.site.get("/works/OL5285479W")
```

## Understanding Infogami, Infobase, and Web.py

Open Library is built using a wiki engine called [infogami](https://openlibrary.org/dev/docs/infogami), which sits on top of the `web.py` Python micro-web framework (comparable to Flask). Web.py uses a variable called `web.ctx` to maintain the application context during an HTTP request. Web.py also maintains a PostgreSQL database connection using `web.db`. Infogami extends `web.db` by offering a system called `infobase`, which behaves like an ORM (database wrapper) to define arbitrary data types such as works, editions, and authors.

At its core, Infobase relies on two tables: `things` and `data`:

- `things` assigns every object in the system an ID, a type, and a reference to its data in the `data` table.
- `data` is just a massive catalog of json data that can be accessed by querying and joining with the `things` table.

Infogami injects a utility called `site` into web.py's `web.ctx` variable (see [web.py ctx documentation](https://webpy.org/cookbook/ctx)), which maintains information and connections specific to the current client. The `web.ctx.site` utility handles queries and joins, allowing you to request any key from the `things` table, fetch its corresponding data, and leverage the models and functions defined for that thing's type.

## Infogami Database Schema

Every Infogami page on Open Library (anything with a URL) has an associated type. Each type contains a schema that defines which fields can be used and their formats. These schemas generate view and edit templates, which can be further customized as needed. Infogami provides a generic way to create new types through its wiki interface.

Aside from the tables listed in the [Open Library Feature Tables](#open-library-feature-tables) section, Open Library essentially has **only two database tables**. By default, they provide basic functionality through Infogami.

### Thing table

The `thing` table defines [types](https://openlibrary.org/dev/docs/infogami#anchor5) such as editions, works, authors, users, and languages. It also tracks instances of things by their identifiers, registering their IDs in the table.

Entries in a sample thing table

| id  | key          | type | latest_revision | created                    | last_modified              |
| --- | ------------ | ---- | --------------- | -------------------------- | -------------------------- |
| 2   | /type/key    | 1    | 1               | 2013-03-20 10:27:01.322813 | 2013-03-20 10:27:01.322813 |
| 3   | /type/string | 1    | 1               | 2013-03-20 10:27:01.322813 | 2013-03-20 10:27:01.322813 |
| 4   | /type/text   | 1    | 1               | 2013-03-20 10:27:01.322813 | 2013-03-20 10:27:01.322813 |
| 5   | /type/int    | 1    | 1               | 2013-03-20 10:27:01.322813 | 2013-03-20 10:27:01.322813 |

### Data table

The `data` table maps each type to all associated data.

Entry in a sample data table:

| thing_id | revision | data                                                                                                                                                                                                                                                                  |
| -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | 1        | {"created": {"type": "/type/datetime", "value": "2013-03-20T10:27:01.223351"}, "last_modified": {"type": "/type/datetime", " value": "2013-03-20T10:27:01.223351"}, "latest_revision": 1, "key": "/type/type", "type": {"key": "/type/type"}, "id": 1, "revision": 1} |

Read further about Infogami and type on: <https://openlibrary.org/dev/docs/infogami>

## Open Library Feature Tables

Open Library has a number of additional tables that are used to support a variety of features. The DDL for these tables can be found in [schema.sql](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/schema.sql), which is the complete list. This section describes some of them; others include `follows`, `likes`, `wikidata`, `bestbooks` and `acquisitions`.

![Screenshot from 2023-12-14 11-19-48](https://github.com/internetarchive/openlibrary/assets/28732543/9542a554-8d6c-4d78-ad7d-c41845ec9af8)

### `bookshelves` and `bookshelves_books`

![Screenshot from 2023-12-14 11-20-02](https://github.com/internetarchive/openlibrary/assets/28732543/2c9f654a-d926-4faf-9db0-499fcc0bf6ae)

These tables store the books on patrons' "Want to Read", "Currently Reading", and "Already Read" reading log shelves. The `bookshelves_books` table contains most of this data, with `bookshelves` serving as a lookup table for shelf names.

[`bookshelves.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/bookshelves.py) provides functions which interact with the reading log tables.

### `yearly_reading_goals`

![yearly_reading_goals](https://github.com/internetarchive/openlibrary/assets/28732543/51a29f03-25fd-4286-8423-23ae3c8dba1d)

This table stores the target number of books a patron commits to reading in a given year. Functions that interact with the `yearly_reading_goals` table are in [`yearly_reading_goals.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/yearly_reading_goals.py).

### `bookshelves_events`

![check_ins](https://github.com/internetarchive/openlibrary/assets/28732543/38fdd1e8-07ce-445b-9ca8-2621b54e00e3)

A patron can track the last date they finished any book on their "Already Read" shelf. The `bookshelves_events` table stores these dates and may later be used to track additional dates (such as when they started reading, or start and finish dates of re-reads).

Related code can be found in [`bookshelves_events.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/bookshelves_events.py).

### `observations`

![observations](https://github.com/internetarchive/openlibrary/assets/28732543/8a1fcfb1-30df-4f58-99f3-a0efb757b09a)

Patrons can provide structured reviews by attaching pre-defined tags to a work. These are stored in the `observations` table.

The code that interacts with this table, as well as the definitions for the tags, are found in [`observations.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/observations.py).

### `booknotes`

![booknotes](https://github.com/internetarchive/openlibrary/assets/28732543/41986736-6fdc-4bb6-9bbf-1544fa4ff60e)

A patron can add private notes to any work. The `booknotes` table stores these notes. [`booknotes.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/booknotes.py) contains the code that interacts with this table.

### `ratings`

![ratings](https://github.com/internetarchive/openlibrary/assets/28732543/9f9f000c-9cdc-4aa7-a022-bd4c1855266b)

Patrons can submit star ratings for works. The `ratings` table stores these ratings. See [`ratings.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/ratings.py) for related code.

### `community_edits_queue`

![merge_queue](https://github.com/internetarchive/openlibrary/assets/28732543/9dc1c072-176d-4f54-96b4-3b2ea582a744)

This table holds librarian requests, which populate the librarian request table at <https://openlibrary.org/merges>. Code that interacts directly with this table is in [`edits.py`](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/core/edits.py).
