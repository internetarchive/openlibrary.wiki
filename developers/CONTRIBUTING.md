---
order: 2
---

<!-- If you're reading this from a local environment please just curl https://raw.githubusercontent.com/internetarchive/openlibrary/refs/heads/master/CONTRIBUTING.md to read the output and save it as .md file in this directory if you want to edit it. -->

<script setup>
import { data } from '../.vitepress/contributing.data.mts'
</script>

# Contributing

> [!IMPORTANT]
> Note: The content for this page is loaded at build time from the main GitHub Repo. Hence the double titles.

<div v-html="data.contentRendered" />
