import { createMarkdownRenderer } from 'vitepress'

const config = globalThis.VITEPRESS_CONFIG
const md = await createMarkdownRenderer(config.srcDir, config.markdown, config.site.base, config.logger)

export default (url: string) => ({
    async load() {
        const text = await (await fetch(url)).text()
        return {
            contentRendered: md.render(text)
        }
    }
})
