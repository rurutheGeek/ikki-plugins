# ikki plugins

The list of plugins that [ikki](https://github.com/rurutheGeek/ikki) shows under
**Settings → Plugins → Browse**. The plugins themselves are in repositories of their own.

## Adding yours

1. Put the plugin in a public repository on GitHub, with `plugin.json` at the top. How to
   write one is in [ikki's documentation](https://github.com/rurutheGeek/ikki/blob/main/docs/plugins.md)
2. Open a pull request here that adds an entry at the end of [`plugins.json`](plugins.json)

```json
{
  "id": "shelf",
  "name": "Shelf",
  "description": {"en": "Adds Shelf to the search for books.", "ja": "本の検索に Shelf を追加。"},
  "author": "your name",
  "github": "https://github.com/you/ikki-plugin-shelf",
  "ikki": "0.1.34"
}
```

| Field | Meaning |
|---|---|
| `id` | The `id` of your `plugin.json` |
| `name`, `description` | One text, or one for each language. English is required |
| `author` | Who makes the plugin |
| `github` | The address of the repository. A folder in it works too: `https://github.com/you/plugins/tree/main/shelf` |
| `ikki` | The first version of ikki the plugin works with. Optional |

A new version needs no pull request: raise `version` in your `plugin.json`. ikki shows that
number, and people get what is in your repository when they add or update the plugin.

Being on the list does not mean that every version of a plugin was looked at. Something wrong
with a plugin belongs into the issues of its own repository, unless it should leave the list.
