---
order: 2
---

# Developers Handbook

Welcome to the Open Library Handbook! This guide provides developers with the information needed to get started, understand the codebase, contribute effectively, and participate in the community.

> [!TIP]
> **New to Open Library?** Start with our [Quick Start Guide](quick-start.md) - it will walk you through setting up your environment and making your first contribution in 1-2 hours!

## Development Tools

Guides for the tools we use to build Open Library:

- [Development Tools Overview](tools/index.md) - IDE setup, local dev configuration
- [Docker](tools/docker.md) - Containerized development environment
- [Git Workflow](tools/git.md) - Version control and PR process
- [Pre-Commit](tools/pre-commit.md) - Local linting and code quality checks

## Getting Started

New to Open Library development? Start here:

- **Set Up Your Environment:**
  - [Troubleshooting Docker setup](tools/docker.md)
- **Find Your First Task:**
  - [Find a Good First Issue on GitHub](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+is%3Aopen+-linked%3Apr+label%3A%22Good+First+Issue%22+no%3Aassignee)
- **Version Control & Workflow:**
  - [Use Git to work on an issue (Git Cheat Sheet)](tools/git.md)
  - [Submit a good Pull Request (Contribution Guide)](CONTRIBUTING.md#submitting-pull-requests)
- **Code Quality:**
  - [Test your code](tools/testing)
  - [Debug & Profile your code](/advanced/Debugging-and-Performance-Profiling)

## Understanding the Codebase

Learn how the Open Library application is structured:

- [Trace the **step-by-step** Lifecycle of a Network Request](misc/the-lifecycle-of-a-network-request)
- [Add a new Endpoint (Plugin Tutorial)](https://github.com/internetarchive/openlibrary/tree/master/openlibrary/plugins#tutorial-implementing-a-new-route)
- [Understand Infogami](https://openlibrary.org/dev/docs/infogami)
- [Review the Tech Stack](https://openlibrary.org/about/tech)

## Contributing to the Front-end

Guidance for working on the user interface:

- **HTML Templates:**
  - [Work with HTML Templates (Frontend Guide)](frontend/frontend-guide.md#working-with-html)
  - [Template Rendering Guide (deep dive)](frontend/template-rendering.md)
  - [Asynchronously load Template Partials](frontend/frontend-guide.md#partials)
  - [Internationalize (i18n) Templates](/everyone/internationalization.md)
- **CSS & JavaScript:**
  - [Work with and build JS & CSS (Frontend Guide)](frontend/frontend-guide.md#css-js-and-html)
- **Design Resources:**
  - [Refer to our Design Pattern Library](/designers/Design-Pattern-Library.md)
  - [Explore the Figma Design System](https://www.figma.com/file/dYQkIJOJeMo9hx7ewZQH9x/Open-Library%3A-Design-System-%26-Component-Library)

## Contributing to the Back-end

Information for server-side development:

- **Data & Search:**
  - [Understand our Database Model (DDL)](/developers/backend/understanding-the-data-model.md)
  - [Work with the Solr search engine](/advanced/Solr.md)
  - [Work on the Import Pipeline](/advanced/Developer's-Guide-to-Data-Importing.md)
  - [Write Librarian Bots](https://docs.openlibrary.org/developers/backend/Writing-Bots.html)
- **APIs & Architecture:**
  - [Use or Write APIs](https://openlibrary.org/developers/api)
  - [Diagram the Production Architecture](/advanced/Production-Service-Architecture.md)

## Managing Your Developer Environment

Tips for local development:

- [Import production data into your local environment](/developers/misc/loading-production-book-data.md)
- [Login as admin in your local environment](CONTRIBUTING.md#logging-in-as-admin)
- [Create new users locally](/advanced/Creating-and-Logging-in-as-a-new-user-on-your-local-client.md#creating-and-logging-into-new-users)

## Common Coding Recipes & Techniques

Quick references for frequent tasks:

- [Lookup Common Recipes](/developers/misc/coding-recipes.md)
  - [Use cache](/advanced/Using-Cache.md)
  - [Work with cookies](/developers/misc/coding-recipes.md#setting--unsetting-a-cookie-on-login-or-registration)
  - [Fetch data efficiently from the database](/developers/misc/coding-recipes.md#fetching-things-in-bulk)

## Participating in the Community

Get involved with other contributors:

- [Request a Slack Invite](https://openlibrary.org/volunteer)
- [Attend Weekly Community Calls (Tues @ 9a PT)](/everyone/community-call.md)
- [Volunteer for a Fellowship](/everyone/fellowships.md)
- [Apply for Google Summer of Code (GSoC)](/everyone/google-summer-of-code.md)

## Specific Feature Developer Guides

Video walkthroughs and documents for key areas:

- [BookWorm / Affiliate Server Guide](https://docs.google.com/document/d/1KRtKYFEp40rgWlxWR1G3v60YSKIQBXbKQTjTloD0Vbg/edit#heading=h.xmcr55qgzsig)
- [Developing the My Books & Reading Log (Video)](https://archive.org/embed/openlibrary-tour-2020/openlibrary-mybooks-primer.mp4)
- [Developing the Books Page (Video)](https://archive.org/details/openlibrary-tour-2020/book-page-developers-guide.mp4)
- [Understanding the "Read" Button Logic (Video)](https://archive.org/details/openlibrary-tour-2020/openlibrary-availability-button-technical-walkthrough.mp4)

## Project & Team Resources

High-level project management and related team portals:

### Project Management

1. [Directory of Projects](https://docs.google.com/document/d/1Kliq7Hs8qpTCtAAp7LKSS8ULenX7l5hQADdo3Y6O8Is/)
2. [Important Documents by Year](https://docs.google.com/document/d/1KJr3A81Gew7nfuyo9PnCLCjNBDs5c7iR4loOGm1Pafs/)
3. [Responsibilities Matrix](https://docs.google.com/document/d/1frjwLxsa3J_ZyU8p0glUwLI_K8OL6yF9xRkyylbwktw/edit#heading=h.ff2pas7bc7ye)
