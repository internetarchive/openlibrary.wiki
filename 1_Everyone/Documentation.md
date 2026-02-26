# Documentation Guide

Welcome to the Open Library documentation guide. Whether you are searching for information related to Solr or wondering where to contribute new content, this document provides a comprehensive overview of documentation sources and guidelines.

## Contributing to Open Library Documentation

- Include an appropriate heading at the top of each document like `# Documentation Guide`. This is necessary for better search.
- The sidebar is generated based on the file location, so make sure to place your documentation in the correct folder.
- `index.md`'s first heading will be the name down in the sidebar for the parent folder.

### Via the Web Interface

1. Visit the [Open Library GitHub Wiki](https://github.com/internetarchive/openlibrary/wiki).
2. Find the file you want to edit, and click the **Edit** button on the top right-hand corner of the page.
3. Make your changes, describe them in the **Commit changes** section at the bottom of the page, and click **Save**.

### Editing Documentation Locally

If you are using advanced features like embedding videos, use this method instead of editing in the web interface.

1. Clone the Open Library wiki repository: `git clone https://github.com/internetarchive/openlibrary.wiki.git`.
2. Install the pre-commit hooks: `pre-commit install`.
3. Install the dependencies: `npm i`, and start the documentation server: `npm run docs:dev`.
4. Open your web browser and navigate to [http://localhost:5173](http://localhost:5173) to view the documentation.
5. Once you've finished making changes, commit them: `git commit -m "<your commit message>"`.

## Search for Documentation

When searching for information within Open Library's documentation, you have several options.

Here are examples for searching "solr":

| Location                                                                                                     | Description                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Docs Site](https://internetarchive.github.io/openlibrary/)                                                  | Your starting point for documentation. Most guides and instructions are here.                                                                                                                                                                             |
| [Codebase](https://github.com/internetarchive/openlibrary)                                                   | Markdown docs found directly in the source code.                                                                                                                                                                                                          |
| [GitHub Repository](https://github.com/search?q=repo%3Ainternetarchive%2Fopenlibrary+solr&type=pullrequests) | Search PRs, Issues, Commits, etc to see how and why things were changed.                                                                                                                                                                                  |
| [Internet Archive's GitHub org](https://github.com/search?q=org%3Ainternetarchive%20solr&type=code)          | Related repos: [open-library-client](https://github.com/internetarchive/openlibrary-client), [openlibrary-bots](https://github.com/internetarchive/openlibrary-bots), [openlibrary-librarians](https://github.com/internetarchive/openlibrary-librarians) |
| Google Docs                                                                                                  | Find [community call](/1_Everyone/Community-Call.md) notes, project briefs, and discussions.                                                                                                                                                              |
| [OpenLibrary.org pages](https://www.google.com/search?q=solr+site%3Aopenlibrary.org)                         | OL homepage, help pages, etc.                                                                                                                                                                                                                             |
| [blog.openlibrary.org](https://blog.openlibrary.org)                                                         | Announcements and big changes                                                                                                                                                                                                                             |
| [Internet Archive videos](https://archive.org/details/openlibrary-tour-2020)                                 | Watch tutorials and tours for a hands-on overview.                                                                                                                                                                                                        |
| Slack                                                                                                        | Search for archived discussions and troubleshooting tips.                                                                                                                                                                                                 |

## Where to Contribute New Content

| Criteria                                                                                        | Recommended Contribution Location  |
| ----------------------------------------------------------------------------------------------- | ---------------------------------- |
| Content closely related to code or technical operations                                         | Within the Open Library repository |
| Content focused on readers of Open Library (e.g. editions vs works)                             | openlibrary.org                    |
| Content related to onboarding, how things work, etc. that is relevant to technical contributors | GitHub Wiki                        |
| Content that requires collaboration between multiple stakeholders                               | Google Docs                        |
