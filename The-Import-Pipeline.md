# The Import Pipeline

* [Import Pipeline Flowchart](#import-pipeline-flowchart)
* [The Automated Import Pipeline](#automated-import-pipeline)
* [Import Queue](#import-queue)
* [Code Paths](#code-paths)

Watch [this video](https://archive.org/details/openlibrary-tour-2020/ol_imports_comprehensive.mp4) about how Open Library import pipeline works. Staff should see [these import notes](https://docs.google.com/document/d/1KRtKYFEp40rgWlxWR1G3v60YSKIQBXbKQTjTloD0Vbg/edit).

Open Library offers several "Public Import API Endpoints" that can be used to submit book data for import, including one for MARC records, one for raw json book records (/api/import), and for directly importing against existing partner items (like archive.org) by ID (/api/import/ia).

Outside of these public API endpoints, Open Library also maintains a bulk batch import system for enqueueing json book data in bulk from book sources like betterworldbooks, amazon, and other trusted book providers (like librivox and standardebooks). These bulk batch imports ultimately submit records (in a systematic and rate-limited way) to the "Public Import API Endpoints", e.g. /api/import.

Once a record passes through our bulk batch import process and/or gets submitted to one of our "Public Import API Endpoints" (e.g. /api/import, see [code](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/importapi/code.py#L116)), the data is then parsed, augmented, and validated by the "Validator" in importapi/import_edition_builder.py.

Next the formatted, validated book_edition goes through the "Import Processor" called as catalog.add_book.load(book_edition). The function has 3 paths. It tries to find an existing matching edition and its work. The options are (1) no edition/work is found and the edition is created, (2) a matched edition is found but no new data is available, (3) a matched record is modified with new available data.

In the case of (1) and (3), a final step is performed called "Perform Import / Update" whose description is in load_data(). Here is a flowchart of what the internal import pipeline looks like for a record that has been submitted to a public API:

## Import Pipeline Flowchart

<img src="https://user-images.githubusercontent.com/978325/216481234-7c185d46-f369-47d9-bb4e-7474897388e0.png" width="75%" height="75%">

## Automated Import Pipeline

For instructions and context on testing the Cron + ImportBot pipelines, please see notes in [issue #5588](https://github.com/internetarchive/openlibrary/pull/5588) and [this overview video](https://archive.org/details/openlibrary-tour-2020/ol_imports_comprehensive.mp4) (bharat + mek)

Open Library's production automatic import pipeline consists of two components:

1. A Cron service with a collection of jobs which routinely pulls data from partner source and enqueues them in a database
2. An ImportBot which polls this unified database of queued import requests and process the imports them into the catalog  

**Note**: In the following chart, the [Infogami Container is detailed above in the main import flowchart](https://docs.openlibrary.org/6_Advanced/Developer's-Guide-to-Data-Importing.html#import-pipeline-flowchart)
![viz-js com_](https://user-images.githubusercontent.com/978325/130883227-bce286f6-862a-419a-8e7d-6e214bfbe1b7.png)

## Import Queue

The Import Queue System is a pipeline for staging and coordinating the import of book records into Open Library's catalog. Similar to GitHub's Merge Request Queue, it provides a mechanism to queue, deduplicate, and process book imports systematically.

### Database Schema

The system uses two PostgreSQL tables:

1. **`import_batch`** ([schema](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/core/infobase_schema.sql#L514-L519))
   * `id`: Primary key
   * `name`: Unique batch identifier (e.g., "batch-{hash}", "new-scans-202401")
   * `submitter`: Username of the batch creator
   * `submit_time`: Timestamp of batch creation

2. **`import_item`** ([schema](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/core/infobase_schema.sql#L525-L538))
   * `id`: Primary key
   * `batch_id`: Foreign key to import_batch
   * `added_time`: When the item was added to queue
   * `import_time`: When the item was actually imported
   * `status`: Item state (see Status Lifecycle below)
   * `error`: Error code if import failed
   * `ia_id`: Unique identifier (e.g., "isbn:1234567890", "amazon:B000..." or archive.org OCAID)
   * `data`: JSON of the book record to import
   * `ol_key`: Resulting Open Library key after import (e.g., "/books/OL123M")
   * `comments`: Optional comments
   * `submitter`: Username of item submitter
   * Unique constraint on (batch_id, ia_id) prevents duplicates within a batch

These tables are managed by the import database model/API: ([imports.py](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/core/imports.py))

### Status Lifecycle

Import items that are staged within the Import Queue tables progress through the following statuses ([imports.py](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/core/imports.py#L277-L301)):

* **`pending`**: Ready for import processing
* **`needs_review`**: Requires admin approval (for non-admin submissions)
* **`staged`**: Pre-import state used by partner imports
* **`processing`**: Currently being imported (temporary state to prevent race conditions)
* **`created`**: Successfully imported as new book
* **`modified`**: Successfully imported, updating existing book
* **`found`**: Book already exists, no import needed
* **`failed`**: Import failed with error code

### Import Queue Runner ("ImportBot")

On `ol-home0` a script called manage-imports.py (colloquially called ImportBot, as it runs as Open Library user "ImportBot") runs in a dedicated docker container using the `import-all` directive

* **`import-all`** ([line 153](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/scripts/manage-imports.py#L153-L176)):
  * Runs continuously as cron job
  * Uses multiprocessing (8 workers)
  * Fetches pending items once a minute in batches of 1000
  * Calls Open Library's import API for each item
  * Updates status in the Import Queue tables based on import result

### Web Interface

The Import Queue [web interface](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/plugins/openlibrary/code.py:507-625) allows logged in patrons to submit batches of import items in jsonl format. Its REST endpoints are defined as follows:

* **`/import/batch/new`** ([batch_imports class](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/plugins/openlibrary/code.py#L507-L547))
  * POST: Submit JSONL file or text for batch import
  * Validates user authentication
  * Sets status to "pending" for admins, "needs_review" for others
  * Calls `batch_import()` to process submission

* **`/import/batch/{id}`** ([BatchImportView](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/plugins/openlibrary/code.py#L550-L596))
  * GET: View batch status with pagination
  * Shows import progress and item statuses

* **`/import/batch/approve/{id}`** ([BatchImportApprove](https://github.com/internetarchive/openlibrary/blob/1509a2c07dcbd916c036c8ecc9c53e69277584f1/openlibrary/plugins/openlibrary/code.py#L599-L624))
  * GET: Admin-only endpoint to approve batches
  * Changes items from "needs_review" to "pending"

## Code Paths

There are multiple paths by which data can be imported into Open Library.

1. Through the website UI and the Open Library Client which both use the endpoint: <https://openlibrary.org/books/add>
   * code: [openlibrary/plugins/upstream/addbook.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/upstream/addbook.py)
   * tests: [openlibrary/plugins/upstream/tests/test_addbook.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/upstream/tests/test_addbook.py) although the current tests only cover the `TestSaveBookHelper` class, which is only used by the edit book pages, not addbook.
2. Through the [data import API](https://docs.openlibrary.org/2_Developers/3_Backend/Endpoints.html#importing): <https://openlibrary.org/api/import>
    * code: [openlibrary/plugins/importapi/code.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/importapi/code.py)
3. By reference to archive.org items via the [IA import endpoint](https://docs.openlibrary.org/2_Developers/3_Backend/Endpoints.html#importing): <https://openlibrary.org/api/import/ia>
    * code: [openlibrary/plugins/importapi/code.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/importapi/code.py) which calls `openlibrary.catalog.add_book.load()` in [openlibrary/catalog/add_book/\_\_init\_\_.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/catalog/add_book/__init__.py)
 Checking for existing works and editions is performed here in `openlibrary.catalog.add_book.exit_early()`
    * Add book tests: [openlibrary/catalog/add_book/test_add_book.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/catalog/add_book/test_add_book.py)
4. Through our privileged ImportBot [scripts/manage_imports.py](https://github.com/internetarchive/openlibrary/blob/master/scripts/manage-imports.py)  which POSTs to the IA import API via `Openlibrary.import_ocaid()` from [openlibrary/api.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/api.py)
5. Through bulk import API [openlibrary/api.py](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/api.py) -- this should be considered deprecated

## Administrative Tasks

## Importing Internet Archive Books

From `openlibrary_cron-jobs_1` on `ol-home0` enqueue a batch:

```sh
cd /openlibrary/scripts
PYTHONPATH=/openlibrary python /openlibrary/scripts/manage-imports.py --config /olsystem/etc/openlibrary.yml add-new-scans 2021-07-28
```

## Directly Importing an Internet Archive Book (Internally)

Run import on an ID from `openlibrary_importbot_1` on `ol-home0`

```sh
cd /openlibrary/scripts
PYTHONPATH=/openlibrary python
```

```py
import web
import infogami
from openlibrary import config
config.load_config('/olsystem/etc/openlibrary.yml')
config.setup_infobase_config('/olsystem/etc/infobase.yml')
importer = __import__("manage-imports")
import internetarchive as ia
item = importer.ImportItem.find_by_identifier('itinerariosporlo0000garc')
x = importer.ol_import_request(item, servername='https://openlibrary.org', require_marc=False)
```
