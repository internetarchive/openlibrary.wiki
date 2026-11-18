import { createMarkdownRenderer } from 'vitepress'

const config = globalThis.VITEPRESS_CONFIG
const md = await createMarkdownRenderer(config.srcDir, config.markdown, config.site.base, config.logger)

// repoBase: when set, links like `](../path)` (relative to the source file's folder in the main repo)
// are rewritten to point at that GitHub URL, since they would otherwise break on the wiki.
export default (url: string, repoBase?: string) => ({
    async load() {
        let text = await (await fetch(url)).text()
        if (repoBase) {
            text = text.replaceAll('](../', `](${repoBase}`)
        }
        return {
            contentRendered: md.render(text)
        }
    }
})
