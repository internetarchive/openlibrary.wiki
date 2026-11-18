import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";
import { pagefindPlugin } from 'vitepress-plugin-pagefind'
import llmstxt from 'vitepress-plugin-llms'

// Files the llms.txt plugin ignores; these get no .md twin in llms.txt/llms-full.txt
const llmsIgnoreFiles = ["_Sidebar-@aom01.md", "**/Home.md", "AGENTS.md"]

// https://vitepress.dev/reference/site-config
const vitePressConfigs = {
  title: "Open Library Docs", // Used in page title (like the tab) and metadata
  description: "Documentation for openlibrary.org featuring guides and resources for developers, designers, librarians, and contributors",
  lang: 'en-US',
  head: [['link', { rel: 'icon', href: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAbUlEQVR4nO2WMQrAIBAEp/JPyQeTPFTzjE1jmyKncGB2wPJwYPVYMOadAlxAAzThfOacdHFYoPbBjTHCAooOLi2gQOZrCUSwgBwBfoT4G+JFpJEVemcVEmU3ImU3otoH9yyBIzuC0iVqloD5Bw8YAtGJMA0ovwAAAABJRU5ErkJggg==' }],
    // Matomo Tag Manager (stats for docs.openlibrary.org)
    ['script', {}, `var _mtm = window._mtm = window._mtm || [];
_mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
(function() {
  var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
  g.async=true; g.src='https://apollo.archive.org/js/container_zYNtaBxW.js'; s.parentNode.insertBefore(g,s);
})();`],
  ],
  ignoreDeadLinks: [/^https?:\/\/localhost/], // set to true if you want to ignore all dead links
  srcExclude: ["_Sidebar-@aom01.md"], // Ignore the sidebar so we don't get dead link reports
  lastUpdated: true, // Show last updated date in footer
  sitemap: {
    hostname: 'https://docs.openlibrary.org/'
  },
  vite: {
    build: { chunkSizeWarningLimit: 2000 }, // To avoid warnings in development
    plugins: [
      pagefindPlugin(),
      llmstxt({
        // Serves the raw markdown for each page (e.g. /developers/quick-start.md)
        // and generates llms.txt + llms-full.txt for bot consumption.
        ignoreFiles: llmsIgnoreFiles, // Same exclusions as the site itself; these are only used by the GitHub Wiki
      }),
    ]
    // Right now we are using the pagefindPlugin for search because the default search
    // won't index pages that are loaded at build time from external sources (e.g. GitHub)
    // This is a problem for our docker docs and contributing guide.
    // Perhaps when v2 of vitepress is out of alpha we can use the default search.
    // Until then you'll need to use the npm run docs:preview command to preview the docs with search
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [{ text: "Home", link: "/" }],
    logo: {
      light: "https://openlibrary.org/static/images/openlibrary-logo-tighter.svg",
      dark: "https://openlibrary.org/static/images/openlibrary-logo-tighter-on-dark.svg"
    },
    search: { provider: "local" },
    siteTitle: "Docs", // Used in the navbar on top left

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
  excludeByGlobPattern: ["_Sidebar-@aom01.md", "**/Home.md", "**/AGENTS.md"], // Hide files from the sidebar. Both of these are required by and only used for the GitHub Wiki
  sortMenusByFrontmatterOrder: true, // Sort menus by the order field in the frontmatter
  frontmatterOrderDefaultValue: 9999,  // shove “unordered” items to the bottom
};

export default defineConfig(withSidebar(vitePressConfigs, vitePressSidebarOptions));
