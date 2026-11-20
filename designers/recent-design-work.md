---
order: 1
---

# Recent Design Work

This page shows what Open Library's design team is working on now and what it shipped recently, so you can see how the team works and where you could help. It is a living page: we update it as projects finish and new ones start. Most of this work is led by [Lokesh](https://github.com/lokesh), our design lead.

To see the components these projects use, browse the [Components page of the Design System](https://openlibrary.org/developers/design/components).

_Last updated: November 2026._

## Ongoing projects

These are open now. Read them to see what the team is working toward, and post in [#openlibrary-g](https://internetarchive.slack.com/archives/C0ETZV72L) if you want to help.

- [UI Modernization: consistency, mobile, accessibility (#13240)](https://github.com/internetarchive/openlibrary/issues/13240): one design language across the whole site that is accessible and works well on phones.
- [Subject page redesign: a guided "genre dashboard" (#13135)](https://github.com/internetarchive/openlibrary/issues/13135): turn subject pages into a place to explore a genre.
- [Carousels++ (#13227)](https://github.com/internetarchive/openlibrary/issues/13227): better book carousels for browsing and discovery.
- [My Books (#13245)](https://github.com/internetarchive/openlibrary/issues/13245): make My Books a reason readers come back.
- [Design Proposal: My Books sidebar and content header refresh (#13877)](https://github.com/internetarchive/openlibrary/issues/13877): an open proposal that needs feedback.
- [Prototype: shareable "Reading Recap" cards (#14458)](https://github.com/internetarchive/openlibrary/issues/14458): shareable cards that show off a reader's year.

## Recently shipped

Highlights from 2026.

### The Design System

- The [Open Library Design System](https://openlibrary.org/developers/design) now documents every component with live examples (developers can read [Building Components](/developers/frontend/building-components.md) to make new ones), plus [design principles (#13599)](https://github.com/internetarchive/openlibrary/pull/13599) and a playground with [consistency checks across components (#13993)](https://github.com/internetarchive/openlibrary/pull/13993).
- A [unified icon system (#12955)](https://github.com/internetarchive/openlibrary/pull/12955).

### Color and type

- [One warm color palette for the whole site (#13102)](https://github.com/internetarchive/openlibrary/pull/13102), [replacing the old color names (#13338)](https://github.com/internetarchive/openlibrary/pull/13338).
- [A new type scale (#14421)](https://github.com/internetarchive/openlibrary/pull/14421), with font sizes and weights [moved onto shared tokens (#14447)](https://github.com/internetarchive/openlibrary/pull/14447).

### Components

Old jQuery and one-off widgets were replaced with shared web components:

- Buttons: [`ol-button` (#13347)](https://github.com/internetarchive/openlibrary/pull/13347), now [used on the book page (#13640)](https://github.com/internetarchive/openlibrary/pull/13640).
- Carousels: [`ol-carousel` (#13077)](https://github.com/internetarchive/openlibrary/pull/13077), which [replaced Slick on subject and book pages (#14221)](https://github.com/internetarchive/openlibrary/pull/14221).
- Shelving books: [`ol-shelf-actions` (#13399)](https://github.com/internetarchive/openlibrary/pull/13399) and the [shelf button across the site (#13588)](https://github.com/internetarchive/openlibrary/pull/13588).
- Messages: [`ol-toast` and `ol-banner` (#12868)](https://github.com/internetarchive/openlibrary/pull/12868).
- Dialogs and menus: [confirmations moved to `ol-dialog` (#13675)](https://github.com/internetarchive/openlibrary/pull/13675), and the old Colorbox pop-ups [removed entirely (#13866)](https://github.com/internetarchive/openlibrary/issues/13866).
- Also: [`ol-drawer` for the mobile menu (#12326)](https://github.com/internetarchive/openlibrary/pull/12326), a [segmented control (#12931)](https://github.com/internetarchive/openlibrary/pull/12931) and an [accessible tooltip (#12896)](https://github.com/internetarchive/openlibrary/issues/12896).

### Navigation

- [The Browse menu redesigned as a popover (#12917)](https://github.com/internetarchive/openlibrary/pull/12917), then [one shared header navigation (#13508)](https://github.com/internetarchive/openlibrary/pull/13508), with [My Books opening the same way (#13805)](https://github.com/internetarchive/openlibrary/issues/13805).

### Pages

- [Author page improvements (#12129)](https://github.com/internetarchive/openlibrary/issues/12129).
- [A discovery-first homepage: "Browse the Stacks" (#13158)](https://github.com/internetarchive/openlibrary/issues/13158).
- [A reading-focused design for curated collection pages (#13259)](https://github.com/internetarchive/openlibrary/pull/13259).
- [More search results above the fold on phones (#13482)](https://github.com/internetarchive/openlibrary/issues/13482).
- [The Tasks page opened to everyone (#14107)](https://github.com/internetarchive/openlibrary/issues/14107), so anyone can help improve the catalog.

### Accessibility

- [A "skip to main content" link for keyboard users (#13822)](https://github.com/internetarchive/openlibrary/pull/13822).
- Automated accessibility checks in CI, [for components (#13005)](https://github.com/internetarchive/openlibrary/issues/13005) and [for whole pages (#13007)](https://github.com/internetarchive/openlibrary/issues/13007).
