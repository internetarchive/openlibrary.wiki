import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { nextTick, onMounted, watch } from "vue";
import { useData, useRoute } from "vitepress";
import GoodFirstIssues from "./components/GoodFirstIssues.vue";
import "./style.css";

let counter = 0;

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Globally register the Good First Issues browser so any markdown page
    // can drop in <GoodFirstIssues /> without a per-page import.
    app.component("GoodFirstIssues", GoodFirstIssues);
  },
  setup() {
    const { isDark } = useData();
    const route = useRoute();

    async function renderMermaidBlocks() {
      await nextTick();
      const blocks = Array.from(
        document.querySelectorAll<HTMLElement>("div.language-mermaid:not([data-done])"),
      );
      if (blocks.length === 0) return;

      // Lazy-load the library only when a page contains diagrams.
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({ startOnLoad: false, theme: isDark.value ? "dark" : "neutral" });

      for (const block of blocks) {
        block.dataset.done = "true";
        // After a re-render (e.g. dark mode toggle), the source lives in data-source.
        const source =
          block.dataset.source ??
          block.querySelector("pre > code")?.textContent?.trim() ??
          "";
        if (source === "") continue;
        block.dataset.source = source;
        const holder = document.createElement("div");
        holder.className = "mermaid-diagram";
        block.replaceChildren(holder);
        try {
          const { svg } = await mermaid.render(`ol-mermaid-${++counter}`, source);
          holder.innerHTML = svg;
        } catch (error) {
          console.error("Mermaid diagram failed to render:", error);
          holder.textContent = "Invalid Mermaid diagram. Check the browser console for details.";
        }
      }
    }

    function resetRenderedBlocks() {
      for (const block of document.querySelectorAll<HTMLElement>("div.language-mermaid[data-done]")) {
        delete block.dataset.done;
      }
    }

    onMounted(() => void renderMermaidBlocks());
    watch(() => route.path, () => void renderMermaidBlocks());
    watch(isDark, () => {
      resetRenderedBlocks();
      void renderMermaidBlocks();
    });
  },
} satisfies Theme;
