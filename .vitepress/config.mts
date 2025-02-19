import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";

// https://vitepress.dev/reference/site-config
const vitePressOptions = {
  title: "Open Library Docs",
  description: "A new docs experience for Open Library",
  base: process.env.NODE_ENV === 'production' ? '/openlibrary/' : '',
  ignoreDeadLinks: 'localhostLinks', // set to true if you want to ignore all dead links
  srcExclude: ["_Sidebar.md"], // Ignore the sidebar so we don't get dead link reports
  lastUpdated: true, // Show last updated date in footer
  vite: { build: { chunkSizeWarningLimit: 2000 } }, // To avoid warnings in development
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [{ text: "Home", link: "/" }],
    search: { provider: "local" },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/internetarchive/openlibrary",
      },
    ],
  },
}

const vitePressSidebarOptions = {
  collapsed: true,
  useFolderLinkFromIndexFile: true,
  excludeFilesByFrontmatterFieldName: "exclude",
  useTitleFromFileHeading: true,
};

export default defineConfig(withSidebar(vitePressOptions, vitePressSidebarOptions));
