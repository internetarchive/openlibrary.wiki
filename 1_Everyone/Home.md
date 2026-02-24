> [!TIP]
> Please try our new **searchable** [documentation portal](https://docs.openlibrary.org/)🎉

# About Open Library

For a top-level executive summary of the Open Library project, please see the [Main Open Library Index](https://docs.google.com/document/d/1KJr3A81Gew7nfuyo9PnCLCjNBDs5c7iR4loOGm1Pafs/edit#heading=h.2pqg6f58xqb3). This document contains a year-by-year breakdown of board reports, roadmaps, community call documents, a project index, and top-level team documents spanning engineering, design, communications, and more.

You can read more about the vision and mission of the Open Library [here](https://openlibrary.org/about). You can also see a year-by-year breakdown of Open Library's roadmaps, meeting minutes, and other main documents [here](https://docs.google.com/document/d/1KJr3A81Gew7nfuyo9PnCLCjNBDs5c7iR4loOGm1Pafs/edit?tab=t.0#heading=h.2pqg6f58xqb3).

You can read our full [year-by-year history here](https://docs.openlibrary.org/History.html)

# Meet the Team

As of 2024, the Open Library program is directed by Mek Karpeles and staffed by Drini Cami, Jim Champ, and Scott Barnes, with significant support from Lisa Seaberg from Patron Services. The project enjoys contributions from volunteers spanning more than 20 nations.

# Frequently Asked Questions

Don't see what you're looking for? Check [questions asked by contributors on Github](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+cache+label%3A%22Type%3A+Question%22+) or [submit your own question](https://github.com/internetarchive/openlibrary/issues/new?assignees=&labels=Type%3A+Question%2C+Needs%3A+Triage%2C+Needs%3A+Lead%2C+Needs%3A+Community+Discussion&projects=&template=question_template.md&title=)

- [How do I set up the Open Library app locally?](https://github.com/internetarchive/openlibrary/tree/master/docker#welcome-to-the-docker-installation-guide-for-open-library-developers)
  - What process should I follow if I encounter a problem when building with docker?
- How do I find, claim, and work on a [good first issue](https://github.com/internetarchive/openlibrary/issues?q=is%3Aopen+is%3Aissue+label%3A%22Good+First+Issue%22+)?
  - [What git conventions does the project follow?](https://docs.openlibrary.org/2_Developers/Git-Cheat-Sheet.html)
  - [How do I submit a good pull request?](https://docs.openlibrary.org/2_Developers/Git-Cheat-Sheet.html#creating-a-pull-request)
- [How can I debug when things go wrong?](https://docs.openlibrary.org/6_Advanced/Debugging-and-Performance-Profiling.html)
- [How do I import production book & author data into my local environment?](https://docs.openlibrary.org/2_Developers/misc/Loading-Production-Book-Data.html)
- [How do I add a new route to Open Library? (tutorial)](https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/README.md#tutorial-implementing-a-new-route)
- [How do I add new Javascript functionality to a template?](https://docs.openlibrary.org/2_Developers/2_Frontend/Frontend-Guide.html#routing-and-templates)
- How do I find the right [CSS file](https://docs.openlibrary.org/2_Developers/2_Frontend/Frontend-Guide.html#working-with-css) to add style rules?
- [How do I rebuild css & js assets after I make changes?](https://docs.openlibrary.org/2_Developers/2_Frontend/Frontend-Guide.html#building-css-and-js)

# Recipes

Topics which could still use recipes

* Fetching patron's lists
* Getting a patron's S3 Keys
* [Caching/memoizing a function](https://docs.openlibrary.org/6_Advanced/Using-Cache.html)

## Fetching books from Open Library with Availability

See: https://openlibrary.org/dev/docs/api/search

## Currently Logged-in Patron

https://github.com/internetarchive/openlibrary/pull/8597/files#diff-ef23faa0d3112e7eef1f574a58b0710f9604f911f5a57e795e45c13c4b91fa19R798

## Adding new db table schema to Open Library

See: https://github.com/internetarchive/openlibrary/pull/7928

## Setting / unsetting a Cookie on login or registration

You might want to set a cookie when a patron logs in or registers to persist information, such as a setting, across page views. For instance, if a patron logs in and they have print disabled access (something we'd need to check on every page view) we can save this using a session cookie:

`web.setcookie('sfw', 'yes', expires="")`

Setting cookies example:
https://github.com/internetarchive/openlibrary/pull/7935/files#diff-ef23faa0d3112e7eef1f574a58b0710f9604f911f5a57e795e45c13c4b91fa19R342

Clearing cookies example:
https://github.com/internetarchive/openlibrary/pull/8490/files#diff-884f3a712a7e51cce625ca19060335684272f33a967702b19e66e48dbdd1be69R131-R133

## Magic incantation: Accessing `web.ctx`

Need to test Open Library functionality from the command line in python? You can use this magic incantation to load the minimal Open Library app to test models, use `web.ctx.site` to fetch data, and more.

First, you need to exec into the docker container and launch python:
`docker compose exec -it web python` 

Next, use the following incantation to load Open Library and launch a minimal headless app:

```py
import web
import infogami
from openlibrary.config import load_config
# load_config('/olsystem/etc/openlibrary.yml') # if production
load_config('config/openlibrary.yml') # if local
infogami._setup()
from infogami import config
```

## Get the logged in patron

```py
from openlibrary import accounts
logged_in_user = accounts.get_current_user()
```

## Fetch a patron's S3 keys

```py
from openlibrary import accounts
from openlibrary.accounts.model import OpenLibraryAccount

logged_in_user = accounts.get_current_user()
username = logged_in_user and logged_in_user.key.split('/')[-1]
account = username and OpenLibraryAccount.get(username=username)
s3_keys = web.ctx.site.store.get(account._key).get('s3_keys')
```

## Testing the affiliate API

```py
import web
import infogami
from openlibrary.config import load_config
load_config('/olsystem/etc/openlibrary.yml')
infogami._setup()
from infogami import config
from openlibrary.core.vendors import AmazonAPI
web.amazon_api = AmazonAPI(*[config.amazon_api.get('key'), config.amazon_api.get('secret'),config.amazon_api.get('id')], throttling=0.9)
book = web.amazon_api.get_products(["1666568287"], serialize=True)
```

## Examine the affiliate queue
1. Log into the host `ol-home0`
2. `docker exec -it openlibrary-affiliate-server-1 bash`
3. `curl localhost:31337/status`

Or to monitor repeatedly during debugging:

% `cat > ~/affiliate_status.sh`
```sh
#!/bin/bash

while true
do
  curl --silent localhost:31337/status | cut -c 1-90
  sleep 1
done
```

# Fellowships

The Internet Archive’s Open Library Fellowship is a flexible, self-designed independent study which pairs volunteers with mentors to lead development of a high impact feature for OpenLibrary.org.

Most fellowship programs last one or more months and are flexible, according to the preferences of contributors and availability of mentors. We typically choose fellows based on their exemplary and active participation, conduct, and performance within the Open Library community. The Open Library staff typically only accepts 1 or 2 fellows at a time to ensure participants receive plenty of support and mentor time. 

[List of Fellowship Opportunities](https://github.com/orgs/internetarchive/projects/9/views/1)

## Funding Opportunities

Occasionally, funding for fellowships is made possible through Google Summer of Code or Internet Archive Summer of Code & Design. 

## Expressing Interest

If you’re interested in contributing as an Open Library Fellow and receiving mentorship, you can [apply using this form](https://docs.google.com/forms/d/1mVTLDfDd0RM7c7ZaX6qyuTW3A3tZ4BafuzxvkYf2NDE/edit) or email openlibrary@archive.org for more information.