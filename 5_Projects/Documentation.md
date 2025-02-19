# Open Library Documentation Guide

Welcome to the Open Library documentation guide. Whether you're searching for information related to Solr or wondering where to contribute new content, this document provides a comprehensive overview of our documentation sources and guidelines.

## Contributing to Open Library Documentation

### Via the Web Interface

1. Visit the [Open Library GitHub Wiki](https://github.com/internetarchive/openlibrary/wiki).
2. Find the file you want to edit, and click the **Edit** button on the top right-hand corner of the page.
3. Make your changes, describe them in the **Commit changes** section at the bottom of the page, and click **Save**.

### Editing Documentation Locally

If you're using advanced features like embedding videos, you'll want to use this method instead of editing in the web interface.

1. Clone the Open Library wiki repository: `git clone https://github.com/internetarchive/openlibrary.wiki.git`.
2. Install the pre-commit hooks: `pre-commit install`.
3. Install the dependencies: `npm i`, and start the documentation server: `npm run docs:dev`.
4. Open your web browser and navigate to [http://localhost:5173](http://localhost:5173) to view the documentation.
5. Once you've finished making changes, commit them: `git commit -m "<your commit message>"`.

## Search for Documentation

When looking for information within Open Library's documentation, you have several options.

Lets look at some example to search for "solr":

- Open Library GitHub Repo (checked in files)
  - Full text search in your IDE or use [GitHub UI](https://github.com/search?q=solr+repo%3Ainternetarchive%2Fopenlibrary&type=code)
  - Can filter for `*.md` files
- Open Library GitHub search [issues](https://github.com/search?q=repo%3Ainternetarchive%2Fopenlibrary+solr&type=issues), [PRs](https://github.com/search?q=repo%3Ainternetarchive%2Fopenlibrary+solr&type=pullrequests), [commits](https://github.com/search?q=repo%3Ainternetarchive%2Fopenlibrary+solr&type=commits), etc
  - The advanced UI as linked above or the general like [this](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+solr)
- OpenLibrary GitHub Wiki, [example](https://github.com/search?q=repo%3Ainternetarchive%2Fopenlibrary+solr&type=wikis)
  - You can also clone this repo for local search:
    - `git clone https://github.com/internetarchive/openlibrary.wiki.git`
  - Unfortunately, since this wiki is publicly editable it is not indexed by search engines. See more [here](https://github.com/orgs/community/discussions/4992#discussioncomment-3563126).
- Internet Archive's GitHub org (spanning repos), [example](https://github.com/search?q=org%3Ainternetarchive%20solr&type=code) similar to above including:
  - [open-library-client](https://github.com/internetarchive/openlibrary-client), [openlibrary-bots](https://github.com/internetarchive/openlibrary-bots), [openlibrary-librarians](https://github.com/internetarchive/openlibrary-librarians)
- Google Docs (especially [Community Call](https://github.com/internetarchive/openlibrary/wiki/Community-Call) notes)
  - Only staff can search across all docs
- OpenLibrary.org pages, which doesn't have an easy way to search but you can use Google filters like [this](https://www.google.com/search?q=solr+site%3Aopenlibrary.org)
- blog.openlibrary.org - for announcements and such, [example](https://www.google.com/search?q=solr+site%253Ablog.openlibrary.org)
- Some things may be buried in Internet Archive videos, which, I'm not sure how to search
- Slack - has lots of historical info
- Gitter - Not sure how far back search goes

## Where to Contribute New Content

| Criteria | Recommended Contribution Location |
| --- | --- |
| Content closely related to code or technical operations | Within the Open Library repository |
| Content focused on readers of Open Library (e.g. editions vs works) | openlibrary.org |
| Content related to onboarding, how things work, etc. that is relevant to technical contributors | GitHub Wiki |
| Content that requires collaboration between multiple stakeholders | Google Docs |
