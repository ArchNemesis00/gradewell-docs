# Contributing

All changes go through a pull request, including small corrections.

## Set up the project

You need Git, [Node.js](https://nodejs.org/) 22.19 or later, and Python 3.10 or later.

```bash
git clone https://github.com/ArchNemesis00/gradewell-docs.git
cd gradewell-docs
npm ci
pip install -r examples/requirements.txt
npm start
```

The site opens at <http://localhost:3000/gradewell-docs/>, and most changes appear when you save a
file. After you change the OpenAPI file, restart the server.

## Make a change

1. Create a branch with a short name that describes the change, such as `add-webhook-guide`.
2. Edit the files. To find the right one, see the table in the next section.
3. Run the checks with `npm run check`.
4. Open a pull request and fill in the template. The same checks run on GitHub.
5. After a review, merge the pull request. The site is published automatically.

## Where things are

| To change | Edit |
| --- | --- |
| A guide or reference page | `docs/` |
| An API reference page | `openapi/gradewell.yaml`. The pages in `docs/api/` are generated, and Git ignores them |
| A code example | `examples/`. Pages import their code from there |
| The navigation | `sidebars.ts` |
| A style rule | `.vale/styles/Gradewell/` |

## Checks

| Command | What it finds |
| --- | --- |
| `npm run lint:prose` | Wording that breaks the style guide |
| `npm run lint:markdown` | Formatting mistakes in Markdown files |
| `npm run lint:api` | Mistakes in the OpenAPI file, such as examples that don't match their schema |
| `npm run test:examples` | Code examples that no longer work with the API |
| `npm run build` | Broken links and pages that can't be built |

## Style

The docs follow the [Google developer documentation style guide](https://developers.google.com/style),
with these additions:

- Write for a developer who is new to AI evaluation. Explain a term where it first appears.
- Start each guide with what the reader achieves, followed by what they need.
- Give one action in each step, and say what the reader sees when it worked.
- Put the reason for a failure and its fix together.
- Use one name for each thing. The names are in `docs/concepts.md`.

Vale checks the parts of the style guide that a tool can check. A reviewer checks the rest.
