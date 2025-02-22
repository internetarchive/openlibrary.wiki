import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";

// https://vitepress.dev/reference/site-config
const vitePressOptions = {
  title: "Open Library Docs", // Used in page title (like the tab) and metadata
  description: "A new docs experience for Open Library",
  lang: 'en-US',
  // head: [['link', { rel: 'icon', href: '/favicon.ico' }]], // TODO: add favicon
  base: process.env.NODE_ENV === "production" ? "/openlibrary/" : "", // We need the "/openlibrary/" because that's where github pages deploys
  ignoreDeadLinks: "localhostLinks", // set to true if you want to ignore all dead links
  srcExclude: ["_Sidebar.md"], // Ignore the sidebar so we don't get dead link reports
  lastUpdated: true, // Show last updated date in footer
  vite: { build: { chunkSizeWarningLimit: 2000 } }, // To avoid warnings in development
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [{ text: "Home", link: "/" }],
    logo: "https://openlibrary.org/static/images/openlibrary-logo-tighter.svg",
    search: { provider: "local" },
    siteTitle:  "Docs", // Used in the navbar on top left

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/internetarchive/openlibrary",
      },
    ],
  },
}

const vitePressSidebarOptions = {
  collapsed: true, // Otherwise the sidebar will be a mile long
  useFolderLinkFromIndexFile: true, // The index.md in each folder will show if you click on that folder
  useFolderTitleFromIndexFile: true, // The title of the index.md will be shown as the folder name
  excludeFilesByFrontmatterFieldName: "exclude", // Files that have the `exclude` frontmatter field will be excluded from sidebar
  useTitleFromFileHeading: true, // The first h1 in each file will be used as the title for the sidebar
  excludePattern: ["_Sidebar.md"], // Hide files from the sidebar
};

export default defineConfig(withSidebar(vitePressOptions, vitePressSidebarOptions));
