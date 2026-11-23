# Sitemap Generation

The sitemaps at <https://openlibrary.org/static/sitemaps/siteindex.xml.gz> are rebuilt once a month from the latest data dump, then copied to the web server.

## How it works

1. **Generate (ol-home0).** The monthly data dump cron (`olsystem/etc/cron.d/openlibrary.ol_home0`, in the `openlibrary-cron-jobs-1` container) runs `scripts/oldump.sh <date> --archive --overwrite` at midnight on the 1st. After the dumps are built and archived, its "Generate Sitemaps" step runs, from `$TMPDIR/sitemaps` (`/1/var/tmp/sitemaps`):

   ```bash
   python scripts/sitemaps/sitemap.py $TMPDIR/dumps/<dump>/<dump>.txt.gz > sitemaps.log
   ```

   `scripts/sitemaps/sitemap.py` writes `sitemaps/sitemap_<authors|works>_NNNN.xml.gz` (10,000 records each) and `sitemaps/siteindex.xml.gz`. See [Generating Data Dumps](/advanced/generating-data-dumps.md) for the dump itself.

2. **Copy (ol-www1).** At 8:00am on the 2nd, the `pull-sitemaps-from-ol-home0` cron (`olsystem/etc/cron.d/pull-sitemaps-from-ol-home0`, mounted into the `web_nginx` container) moves `/sitemaps/sitemaps` to `/sitemaps/previous_sitemaps` and rsyncs a fresh copy from `rsync://ol-home0/var_1/tmp/sitemaps/sitemaps`, logging to `/sitemaps/rsync.log`. `/sitemaps` is `/1/var/lib/openlibrary/sitemaps` on the host.

3. **Serve.** `docker/web_nginx.conf` serves `/static/sitemaps/...` from `/sitemaps`.

## Regenerating sitemaps by hand

On `ol-home0`, inside the `openlibrary-cron-jobs-1` container (see [Generating Data Dumps](/advanced/generating-data-dumps.md) for getting a shell there), using the latest `ol_dump_YYYY-MM-DD.txt.gz`:

```bash
mkdir -p /1/var/tmp/sitemaps && cd /1/var/tmp/sitemaps
python /openlibrary/scripts/sitemaps/sitemap.py /1/var/tmp/dumps/ol_dump_YYYY-MM-DD/ol_dump_YYYY-MM-DD.txt.gz > sitemaps.log
```

Then rerun the rsync from the `pull-sitemaps-from-ol-home0` cron on ol-www1, or wait for the next scheduled pull.

## Verify the sitemaps are current

```bash
curl -sI https://openlibrary.org/static/sitemaps/siteindex.xml.gz | grep -i last-modified
```

`Last-Modified` should be in the current month (the 1st or 2nd).

## History

The original 2015 write-ups are archived at:
<https://web.archive.org/web/20210824123504/http://gio.blog.archive.org/2015/02/02/ol-sitemap-generation/>
<https://web.archive.org/web/20180708210544/http://gio.blog.archive.org/2015/02/04/ol-how-to-generate-the-sitemaps/>

They describe `openlibrary/data/sitemap.py`, an older generator that wrote `http://` URLs. It was removed in 2026; `scripts/sitemaps/sitemap.py` is the only one.
