## The Import Pipeline

Watch [this video](https://archive.org/details/openlibrary-tour-2020/ol_imports_comprehensive.mp4) about how Open Library import pipeline works. Staff should see [these import notes](https://docs.google.com/document/d/1KRtKYFEp40rgWlxWR1G3v60YSKIQBXbKQTjTloD0Vbg/edit).

OpenLibrary.org offers several "Public Import API Endpoints" that can be used to submit book data for import, including one for MARC records, one for raw json book records (/api/import), and for directly importing against existing partner items (like archive.org) by ID (/api/import/ia).

Outside of these public API endpoints, Open Library also maintains a bulk batch import system for enqueueing json book data in bulk from book sources like betterworldbooks, amazon, and other trusted book providers (like librivox and standardebooks). These bulk batch imports ultimately submit records (in a systematic and rate-limited way) to the "Public Import API Endpoints", e.g. /api/import.

Once a record passes through our bulk batch import process and/or gets submitted to one of our "Public Import API Endpoints" (e.g. /api/import, see [code](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/importapi/code.py#L116)), the data is then parsed, augmented, and validated by the "Validator" in importapi/import_edition_builder.py.

Next the formatted, validated book_edition goes through the "Import Processor" called as catalog.add_book.load(book_edition). The function has 3 paths. It tries to find an existing matching edition and its work. The options are (1) no edition/work is found and the edition is created, (2) a matched edition is found no new data is available, (3) a matched record is modified with new available data.

In the case of (1) and (3), a final step is performed called "Perform Import / Update" whose description is in load_data(). Here is a flowchart of what the internal import pipeline looks like for a record that has been submitted to a public API:

### Import Pipeline Flowchart

<img src="https://user-images.githubusercontent.com/978325/216481234-7c185d46-f369-47d9-bb4e-7474897388e0.png" width="75%" height="75%">

## Production Automatic Import Pipeline

For instructions and context on testing the Cron + ImportBot pipelines, please see notes in [issue #5588](https://github.com/internetarchive/openlibrary/pull/5588) and [this overview video](https://archive.org/details/openlibrary-tour-2020/ol_imports_comprehensive.mp4) (bharat + mek)

Open Library's production automatic import pipeline consists of two components:

1. A Cron service with a collection of jobs which routinely pulls data from partner source and enqueues them in a database
2. An ImportBot which polls this unified database of queued import requests and process the imports them into the catalog  

**Note**: In the following chart, the [Infogami Container is detailed above in the main import flowchart](https://github.com/internetarchive/openlibrary/wiki/Developer's-Guide-to-Data-Importing#import-pipeline-flowchart) 
![viz-js com_](https://user-images.githubusercontent.com/978325/130883227-bce286f6-862a-419a-8e7d-6e214bfbe1b7.png)