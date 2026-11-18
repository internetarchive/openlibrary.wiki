import loadExternal from './loadExternal.mts'

const url = "https://raw.githubusercontent.com/internetarchive/openlibrary/refs/heads/master/docs/code-review-bot.md"

export default loadExternal(url, "https://github.com/internetarchive/openlibrary/blob/master/")
