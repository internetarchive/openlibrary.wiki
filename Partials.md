# Lazy Loading Components and Partials

## What are Partials?

In Open Library, we often use an approach called "Lazy Loading" when we want to enable the web page to render quickly with only the essential components it needs for its initial display.

However, as the patron scrolls down the page, we may then want to load additional content "on the fly". When this happens, we need some way to load additional html for these components, and we use the **Partials** pattern to accomplish this.

On our backend, we have a series of `openlibrary.org/partials` endpoints that allow javascript to request HTML from the server on a per-component basis:
https://github.com/internetarchive/openlibrary/blob/0ff31cdd2ee1e8421340a353cd09270dde50ec2c/openlibrary/plugins/openlibrary/partials.py#L315-L351

For instance, we might say, "please fetch us the html for a related books carousel" or we might even say, please fetch us the html for one specific list that has changed, that we now want to swap out".

In order to implement a new partial, we'll need to add a new backend handler, such as the "LazyCarouselPartial" https://github.com/internetarchive/openlibrary/blob/0ff31cdd2ee1e8421340a353cd09270dde50ec2c/openlibrary/plugins/openlibrary/partials.py#L280-L312 which is responsible for returning the actual HTML, and then we'll need a javascript method for fetching the partial:

e.g. the check-ins example fetches the `/reading-goal/partials.json` https://github.com/internetarchive/openlibrary/blob/master/openlibrary/plugins/openlibrary/js/check-ins/index.js#L590-L624
