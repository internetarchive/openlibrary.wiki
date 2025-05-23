# Developers Handbook

Welcome to the Open Library Handbook! This guide provides developers with the information needed to get started, understand the codebase, contribute effectively, and participate in the community.

## Getting Started

New to Open Library development? Start here:

*   **Set Up Your Environment:**
    *   [Install Open Library using Docker](docker)
*   **Find Your First Task:**
    *   [Find a Good First Issue on GitHub](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+is%3Aopen+-linked%3Apr+label%3A%22Good+First+Issue%22+no%3Aassignee)
*   **Version Control & Workflow:**
    *   [Use Git to work on an issue (Git Cheat Sheet)](https://docs.openlibrary.org/2_Developers/Git-Cheat-Sheet.html)
    *   [Submit a good Pull Request (Contribution Guide)](CONTRIBUTING.md#submitting-pull-requests)
*   **Code Quality:**
    *   [Test your code](misc/Testing)
    *   [Debug & Profile your code](/6_Advanced/Debugging-and-Performance-Profiling)

## Understanding the Codebase

Learn how the Open Library application is structured:

*   [Identify **which file(s)** power each URL Endpoint](3_Backend/Endpoints)
*   [Trace the **step-by-step** Lifecycle of a Network Request](misc/The-Lifecycle-of-a-Network-Request)
*   [Add a new Endpoint (Plugin Tutorial)](https://github.com/internetarchive/openlibrary/tree/master/openlibrary/plugins#tutorial-implementing-a-new-route)
*   [Understand Infogami](https://openlibrary.org/dev/docs/infogami)
*   [Review the Tech Stack](https://openlibrary.org/about/tech)

## Contributing to the Front-end

Guidance for working on the user interface:

*   **HTML Templates:**
    *   [Work with HTML Templates (Frontend Guide)](2_Frontend/Frontend-Guide.md#working-with-html)
    *   [Asynchronously load Template Partials](2_Frontend/Frontend-Guide#partials)
    *   [Internationalize (i18n) Templates](/1_Everyone/Internationalization.md)
*   **CSS & JavaScript:**
    *   [Work with and build JS & CSS (Frontend Guide)](2_Frontend/Frontend-Guide#css-js-and-html)
*   **Design Resources:**
    *   [Refer to our Design Pattern Library](/3_Designers/Design-Pattern-Library.md)
    *   [Explore the Figma Design System](https://www.figma.com/file/dYQkIJOJeMo9hx7ewZQH9x/Open-Library%3A-Design-System-%26-Component-Library)

## Contributing to the Back-end

Information for server-side development:

*   **Data & Search:**
    *   [Understand our Database Model (DDL)](/2_Developers/3_Backend/Understanding-The-Data-Model.md)
    *   [Work with the Solr search engine](/6_Advanced/Solr.md)
    *   [Work on the Import Pipeline](/6_Advanced/Developer's-Guide-to-Data-Importing.md)
    *   [Write Librarian Bots](https://docs.openlibrary.org/2_Developers/3_Backend/Writing-Bots.html)
*   **APIs & Architecture:**
    *   [Use or Write APIs](https://openlibrary.org/developers/api)
    *   [Diagram the Production Architecture](/6_Advanced/Production-Service-Architecture.md)

## Managing Your Developer Environment

Tips for local development:

*   [Import production data into your local environment](/2_Developers/misc/Loading-Production-Book-Data.md)
*   [Login as admin in your local environment](CONTRIBUTING.md#logging-in-as-admin)
*   [Create new users locally](/6_Advanced/Creating-and-Logging-in-as-a-new-user-on-your-local-client.md#creating-and-logging-into-new-users)

## Common Coding Recipes & Techniques

Quick references for frequent tasks:

*   [Lookup Common Recipes](/Coding-Recipes.md)
    *   [Use cache](/6_Advanced/Using-Cache.md)
    *   [Work with cookies](/Coding-Recipes.md#setting--unsetting-a-cookie-on-login-or-registration)
    *   [Fetch data efficiently from the database](/Coding-Recipes#fetching-things-in-bulk)

## Participating in the Community

Get involved with other contributors:

*   [Request a Slack Invite](https://openlibrary.org/volunteer)
*   [Attend Weekly Community Calls (Tues @ 9a PT)](/1_Everyone/Community-Call.md)
*   [Volunteer for a Fellowship](/1_Everyone/Home.md#fellowships)
*   [Apply for Google Summer of Code (GSoC)](/1_Everyone/Google-Summer-of-Code.md)

## Specific Feature Developer Guides

Video walkthroughs and documents for key areas:

*   [BookWorm / Affiliate Server Guide](https://docs.google.com/document/d/1KRtKYFEp40rgWlxWR1G3v60YSKIQBXbKQTjTloD0Vbg/edit#heading=h.xmcr55qgzsig)
*   [Developing the My Books & Reading Log (Video)](https://archive.org/embed/openlibrary-tour-2020/openlibrary-mybooks-primer.mp4)
*   [Developing the Books Page (Video)](https://archive.org/details/openlibrary-tour-2020/book-page-developers-guide.mp4)
*   [Understanding the "Read" Button Logic (Video)](https://archive.org/details/openlibrary-tour-2020/openlibrary-availability-button-technical-walkthrough.mp4)

## Project & Team Resources

High-level project management and related team portals:

### Project Management
1.  [Directory of Projects](https://docs.google.com/document/d/1Kliq7Hs8qpTCtAAp7LKSS8ULenX7l5hQADdo3Y6O8Is/)
2.  [Important Documents by Year](https://docs.google.com/document/d/1KJr3A81Gew7nfuyo9PnCLCjNBDs5c7iR4loOGm1Pafs/)
3.  [Responsibilities Matrix](https://docs.google.com/document/d/1frjwLxsa3J_ZyU8p0glUwLI_K8OL6yF9xRkyylbwktw/edit#heading=h.ff2pas7bc7ye)

### Other Portals
*   [Design Portal](https://docs.google.com/document/d/1KLy6XRvwHaXrvHlZ-Ol_kFoIdn9eRMGuWeSYvWox1Qw/edit#heading=h.b20z3avugr8c)
*   [Librarianship Portal](https://openlibrary.org/librarians)
*   [Communications Portal](https://docs.google.com/document/d/14FS1A0fbgwRWHTl7_AbVixZiUVc2ctN1wUgW6Mwt5jw/edit#heading=h.d4bcs4fzim9e)
*   [Staff Portal (Internal Wiki)](https://github.com/internetarchive/olsystem/wiki)

