# Design Pattern Library (Historical)

::: warning This page is no longer maintained
For current components, foundations, and icons, use the [Open Library Design System](https://openlibrary.org/developers/design).

This page is kept as a historical record of the legacy CSS components audited around 2018–2020. Its screenshots, class names, and notes may be out of date.
:::

## Removed Components

These entries were removed because the Design System now covers them:

| Legacy component                                                                           | Design System replacement                                              |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| CtaBtn, ButtonBtn, ButtonGeneric, ButtonGhost, ButtonBrowserDefault, ButtonCta, ButtonLink | Button (`ol-button`)                                                   |
| Carousel                                                                                   | Carousel (`ol-carousel`)                                               |
| ColorBoxOverlay, UI-Dialog                                                                 | Dialog (`ol-dialog`)                                                   |
| Cover                                                                                      | Book Cover (`ol-book-cover`)                                           |
| Dropper, ReadStatuses                                                                      | Shelf Button and Shelf Actions (`ol-shelf-button`, `ol-shelf-actions`) |
| FlashMessage                                                                               | Toast (`ol-toast`) and Message                                         |
| Mode-options                                                                               | Segmented Control (`ol-segmented-control`)                             |
| PageAlert                                                                                  | Banner (`ol-banner`)                                                   |
| UI-Tabs                                                                                    | Tabs (`ol-tabs`)                                                       |
| WmdButtonBar, WmdPromptDialog                                                              | Markdown Editor (`ol-markdown-editor`)                                 |

## Components

These legacy components are kept for reference:

### Admin table

![screen shot 2019-02-04 at 4 54 07 pm](https://user-images.githubusercontent.com/148752/52247175-ad101680-289d-11e9-9ddb-821680f6818c.png)
![screen shot 2019-02-04 at 4 55 01 pm](https://user-images.githubusercontent.com/148752/52247176-ad101680-289d-11e9-9efe-919f128266fd.png)

Seen on

### Book

![screen shot 2018-09-21 at 4 25 39 pm](https://user-images.githubusercontent.com/148752/45910063-1134b100-bdbb-11e8-9b1e-aaf2982c483f.png)

Is used in the Carousel component to display books.
Note, the button inside this component is bespoke (a book-cta) - see #1158.

### ContentHead

Can appear once at the top of any page.

![screen shot 2018-10-07 at 4 06 10 pm](https://user-images.githubusercontent.com/148752/46588080-f6b13780-ca4a-11e8-9217-e47b9c4252cc.png)

Consists of the page title, an inline "count" and a set of tools.

Other elements can be rendered under the tools but are not part of the component.

### BorrowBookForm

(please help document me!)

### BorrowTable

A table listing
![BorrowTable](https://user-images.githubusercontent.com/148752/45578856-d4a40b00-b838-11e8-826f-9e54f2051257.png)

the table appears differently if loans are activated:
<img width="936" alt="Screen Shot 2020-03-28 at 10 56 04 AM" src="https://user-images.githubusercontent.com/148752/77830018-cea41100-70e2-11ea-94c1-4f9da1a2d35f.png">

Used on the following pages:

- <https://openlibrary.org/account/loans>

### CategoryItem

![screen shot 2018-09-24 at 5 40 54 pm](https://user-images.githubusercontent.com/148752/45986547-0e3afa00-c021-11e8-8883-dfc5f9cd1e3d.png)

(appears on home page)

### Chart

As on [subject page](https://openlibrary.org/subjects/fantasy)

![screen shot 2018-09-28 at 9 38 25 am](https://user-images.githubusercontent.com/148752/46221555-7f6cfc80-c302-11e8-880a-7163c194acac.png)

### ChartStats

As seen on [stats](https://openlibrary.org/stats)

![screen shot 2018-11-20 at 5 38 47 pm](https://user-images.githubusercontent.com/148752/48813323-31192000-eceb-11e8-9c3f-9a5525a189bf.png)

### dataTables

(please help document me!)

### Diff

Renders [a diff](https://openlibrary.org/books/OL7500626M/The_Time_Machine?b=9&a=1&_compare=Compare&m=diff)

![screen shot 2018-09-15 at 10 05 48 am](https://user-images.githubusercontent.com/148752/45588767-023b9380-b8cf-11e8-99df-2e0142fd1ef7.png)

### Edit-Toolbar

Any wiki page that can be edited will have an edit toolbar

![screen shot 2018-10-11 at 9 41 46 am](https://user-images.githubusercontent.com/148752/46819962-e5617700-cd39-11e8-8745-513c075e6b96.png)

### EditionsTable

![EditionsTable](https://user-images.githubusercontent.com/148752/45579776-6c0c5c80-b83f-11e8-968e-ab6e9681caec.png)

#### .lists variant

When inside a .lists element this renders differently.
(please help document me!)

### HeadedLinkList

A list of links with a heading as seen on <https://openlibrary.org/subjects>

![screen shot 2018-09-28 at 2 14 56 pm](https://user-images.githubusercontent.com/148752/46233807-fb7a3b00-c328-11e8-85b6-64b604ecc708.png)

We currently make use of .contentQuarter elements to arrange these side by side but it would be useful to have them modeled as their own component and deal with layout separately.

See also: [LinkBox](#linkbox)

### Manage-Covers

![screen shot 2018-11-01 at 10 11 41 pm](https://user-images.githubusercontent.com/148752/47894990-245b8780-de23-11e8-8364-ed1447477b71.png)

Shows when logged in and with JS enabled when you hover over a cover.

### Page-History

![screen shot 2018-09-15 at 9 47 20 am](https://user-images.githubusercontent.com/148752/45588626-732d7c00-b8cc-11e8-911d-358d86ce04f3.png)

shows at the bottom of any wiki page, showing the revision history of that page.

(<https://openlibrary.org/works/OL69395W/Historie_of_the_raigne_of_King_Henry_the_Seventh>).

#### RevisionHistoryTable

Confusingly, a similar table renders on [the revision history page](https://openlibrary.org/books/OL7500626M/The_Time_Machine?m=history)

![RevisionHistoryTable](https://user-images.githubusercontent.com/148752/45588739-82152e00-b8ce-11e8-8509-451692cfd0e9.png)

### iaBar

Internet Archive Bar: A bar that appears at the top of all pages. Makes use of a ButtonGhost.

![screen shot 2018-09-24 at 5 43 24 pm](https://user-images.githubusercontent.com/148752/45986591-5e19c100-c021-11e8-9993-49d8a71b2621.png)

### Merge Form

Url: <http://localhost:8080/authors/merge?key=OL6848355A&key=OL18319A&key=OL24522A>
Requires admin access

![screen shot 2019-02-24 at 9 54 06 am](https://user-images.githubusercontent.com/148752/53303008-489c0380-381a-11e9-87af-fb5e3994b9b0.png)

### MyBooks

Combines [MyBooksList](#mybookslist) and [MyBooksMenu](#mybooksmenu)
In use on <https://openlibrary.org/account/books/want-to-read>

### MyBooksList

![MyBooksList](https://user-images.githubusercontent.com/148752/45579534-3cf4eb80-b83d-11e8-9891-167aeca012c7.png)

uses [SearchResultItem](#searchresultitem)

### MyBooksMenu

![screen shot 2018-12-26 at 2 19 50 pm](https://user-images.githubusercontent.com/148752/50458626-58ca5c00-0919-11e9-9128-9f6749df13a6.png)

In use on <https://openlibrary.org/account/books/want-to-read>

### OLform

Used to render forms in OpenLibrary
(please help document me!)
Some examples:

- Search at top of [subjects page](https://openlibrary.org/subjects/science)

- the [edit a work page](https://openlibrary.org/works/OL69395W/Historie_of_the_raigne_of_King_Henry_the_Seventh/edit)

![olform](https://user-images.githubusercontent.com/148752/45588481-5132fa00-b8ca-11e8-8028-66a61c79c1db.png)

![edit olform](https://user-images.githubusercontent.com/148752/45588637-9ce6a300-b8cc-11e8-88ce-bdf91f288d40.png)

### ReadingLog-stats

Undocumented component.

Used in openlibrary/templates/stats/readinglog.html

### ReaderStats

![screen shot 2018-12-15 at 1 20 01 pm](https://user-images.githubusercontent.com/148752/50047549-4b38ea80-006c-11e9-9536-147aecdf37eb.png)

Example url: <https://openlibrary.org/books/OL16180205M/Harry_Potter_and_the_Sorcerer's_Stone>

### LinkBox

Similar to HeadedLinkList but used to show related links, which are listed inline with a smaller heading. This element does not use a ul element, but does function in a very similar way.

Seen on <https://openlibrary.org/subjects/science> and on book pages

![screen shot 2018-09-28 at 2 25 40 pm](https://user-images.githubusercontent.com/148752/46234230-81e34c80-c32a-11e8-9da6-90bde50df8d6.png)

![screen shot 2018-10-06 at 7 59 56 am](https://user-images.githubusercontent.com/148752/46572617-fb3bfa00-c93d-11e8-9344-8426b0910f00.png)

See also [HeadedLinkList](#headedlinklist)

### All Pages

#### HeaderBar

The header bar appears at the top of every page.

![HeaderBar](https://user-images.githubusercontent.com/148752/45579420-50538700-b83c-11e8-81c8-02fe4f4bbd09.png)

### Footer

The footer appears at the bottom of every page.

![Footer](https://user-images.githubusercontent.com/978325/45580060-bc84b980-b841-11e8-98e1-8041c4d5be60.png)

### RatingsForm

![screen shot 2018-10-12 at 1 00 18 pm](https://user-images.githubusercontent.com/148752/46891462-d0aadf00-ce1e-11e8-93be-a4c0dafcf69c.png)

### SearchResultContainer

![screen shot 2018-11-08 at 8 30 13 pm](https://user-images.githubusercontent.com/148752/48243418-2ed2cf80-e395-11e8-9c0b-660b17dd959b.png)

[example](https://openlibrary.org/search?q=as&mode=ebooks&m=edit&m=edit&has_fulltext=true)

Contains: [#SearchResultItem](#searchresultitem), [#widgetbox](#widgetbox) and [#LinkBox](#linkbox)

### SearchResultItem

![screen shot 2018-09-15 at 9 44 34 am](https://user-images.githubusercontent.com/148752/45588596-fd291500-b8cb-11e8-9d0a-1508380f00b1.png)

[example](https://openlibrary.org/search?q=as&mode=ebooks&m=edit&m=edit&has_fulltext=true)

### SearchResultItemCTA

![screen shot 2018-12-26 at 2 32 53 pm](https://user-images.githubusercontent.com/148752/50458854-2588cc80-091b-11e9-96d4-d22631be9423.png)

e.g. <https://openlibrary.org/account/books/want-to-read>

### SearchResultsInstantResult

Shows up when you search from the header

![screen shot 2018-09-15 at 9 45 05 am](https://user-images.githubusercontent.com/148752/45588607-25b10f00-b8cc-11e8-9745-4341af79bb94.png)

### StatsChart

Can be found on the home page. Graph rendered via an HTML canvas.

![StatsChart](https://user-images.githubusercontent.com/148752/45588471-29439680-b8ca-11e8-83ae-00ea4f9aa360.png)

### PageBanner

![1](https://user-images.githubusercontent.com/148752/45588543-3745e700-b8cb-11e8-8619-6228788dc7a5.png)
![2](https://user-images.githubusercontent.com/148752/45588544-3745e700-b8cb-11e8-8b83-c8e9026f31f9.png)

### Edition (book)

A mega component which puts together various other components.
Appears on [book page](https://openlibrary.org/books/OL1447641M/Women_of_words)

![screen shot 2018-10-12 at 1 07 49 pm](https://user-images.githubusercontent.com/148752/46891776-ea98f180-ce1f-11e8-9f80-b2e973bdece8.png)

### ListEntry

![screen shot 2018-11-25 at 11 26 59 am](https://user-images.githubusercontent.com/148752/48983560-0a6d3780-f0a5-11e8-98cf-439aaecb1194.png)

Seen on [lists](https://openlibrary.org/lists) page.

### ListsPageCta

![screen shot 2018-11-25 at 10 43 12 am](https://user-images.githubusercontent.com/148752/48983066-1d7d0900-f09f-11e8-918c-70db70321f7e.png)

Seen on [lists](https://openlibrary.org/lists) page.

### ListsLists

On [works page](https://openlibrary.org/works/OL100238W/The_Titan) and books pages:

![screen shot 2018-09-18 at 11 01 54 am](https://user-images.githubusercontent.com/148752/45706914-52666000-bb32-11e8-8d7e-89aeaf43a5c5.png)

[pictured: dropit tool]

### ShareLinks

![screen shot 2018-09-19 at 5 01 42 pm](https://user-images.githubusercontent.com/148752/45788170-c8032680-bc2d-11e8-8821-09d5f614dc28.png)

Appears on [book page](https://openlibrary.org/books/OL23053293M/Ranma_1_2.). I don't believe it appears anywhere else (??)

### Books Page

### Read Panel

Appears on books page.

![screen shot 2018-10-11 at 5 20 57 pm](https://user-images.githubusercontent.com/148752/46840895-11045180-cd7a-11e8-9d29-4f2a0b857ced.png)

### Definition List

Definition markup can be used to generate a definition list
See <https://www.w3.org/MarkUp/html3/deflists.html>

![screen shot 2018-10-11 at 5 23 36 pm](https://user-images.githubusercontent.com/148752/46841001-70626180-cd7a-11e8-886c-713ff38b6bfb.png)

### WidgetBox

Widget boxes are used for layout.
They consist of a header, a hint and a component (which might be a list or another component on this page)

The screenshot shows a WidgetBox with an unordered list and a WidgetBox containing a ListsLists.
![screen shot 2018-10-19 at 3 32 17 pm](https://user-images.githubusercontent.com/148752/47246697-3dd8ea00-d3b4-11e8-8c87-920b35fcf05e.png)

### NavEdition

Appears at the top of book pages. Will probably be merged in future with another component once identified.

![screen shot 2018-10-23 at 6 03 09 pm](https://user-images.githubusercontent.com/148752/47399581-fcb34380-d6ed-11e8-9c2b-7babc86fac17.png)

### PageHeadingSearchBox

A form within the page that allows searching the site.

![screen shot 2018-11-16 at 3 58 36 pm](https://user-images.githubusercontent.com/148752/48653227-90f48b80-e9b8-11e8-983d-4ad68fc44404.png)

Seen on <http://openlibrary.org/subjects/romance>

Must appear at the top of the page.

#### searchInsideForm

A PageHeadingSearchBox must contain a searchInsideForm

![screen shot 2019-02-08 at 5 56 07 pm](https://user-images.githubusercontent.com/148752/52514918-d47f2000-2bca-11e9-9273-35fe92d9901b.png)

Other examples:

- <http://openlibrary.org/lists>

### Throbber

Used when loading the carousel for changing covers for a book. Possibly reusable for other things?

![Screenshot 2019-12-06 at 3 24 50 PM](https://user-images.githubusercontent.com/148752/70363262-97aca580-183c-11ea-8a66-9c2015bda78a.png)

### SubNav

A list of navigation links (tabs) that appear under the title e.g. [Recent Changes](https://openlibrary.org/recentchanges). When one is selected it should be bolded.

<img width="626" alt="Screen Shot 2020-03-28 at 10 50 05 AM" src="https://user-images.githubusercontent.com/148752/77829855-eaf37e00-70e1-11ea-94b0-f0773830b9b3.png">
(Note the title "Recent Changes" should not be considered part of the component.

<img width="481" alt="Screen Shot 2020-03-28 at 10 51 16 AM" src="https://user-images.githubusercontent.com/148752/77829876-0f4f5a80-70e2-11ea-8dc3-734c423f8a39.png">
