# Gradewell documentation

Developer documentation for Gradewell, a fictional service that tests the quality of AI-generated
answers. It's a portfolio project that shows a complete docs-as-code workflow:

- Pages in Markdown, and an API reference generated from an OpenAPI file
- Code examples that are tested against the API description
- Automatic checks on every pull request, and automatic publishing after a merge

**[Read the docs](https://archnemesis00.github.io/gradewell-docs/)**

## Good places to start

| To see | Open |
| --- | --- |
| A tutorial with tested code | [Quickstart](https://archnemesis00.github.io/gradewell-docs/quickstart) |
| A task-based guide | [Test answer quality in CI](https://archnemesis00.github.io/gradewell-docs/guides/test-in-ci) |
| Generated API reference | [Start a run](https://archnemesis00.github.io/gradewell-docs/api/create-run) |
| The source of the API reference | [`openapi/gradewell.yaml`](openapi/gradewell.yaml) |
| The automatic checks | [`.github/workflows/checks.yml`](.github/workflows/checks.yml) |
| How changes are made | [Pull requests](https://github.com/ArchNemesis00/gradewell-docs/pulls?q=is%3Apr) and [CONTRIBUTING.md](CONTRIBUTING.md) |

## How it works

```text
docs/*.md ───────────────┐
examples/* ──────────────┼─> pull request ─> checks ─> review ─> merge ─> GitHub Pages
openapi/gradewell.yaml ──┘
```

1. A change starts on a branch and becomes a pull request.
2. Four checks run in parallel: writing style, OpenAPI file, code examples, and site build.
3. After a review and a merge, the site is built and published.

## Decisions

**The API reference is generated from the OpenAPI file.** Nobody edits the reference pages by hand,
so they can't differ from the API description. The generated pages aren't stored in Git.

**Code examples are separate files, and every one is tested.** The pages import their code from
`examples/`. The tests run those files against a mock server that is built from the same OpenAPI
file and rejects requests that don't match it. If the API changes and an example doesn't, the pull
request fails.

**Style rules run as code.** Vale checks the Google developer documentation style guide, together
with rules for this project's terms and sentence length. A reviewer can then spend time on accuracy
and structure.

**A broken internal link stops the build.** This includes links to headings on other pages.

**Docusaurus is the site generator.** It has versioning and search, works with Markdown, and has a
maintained plugin for OpenAPI files.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.19 or later.

```bash
npm ci
npm start
```

To run all checks, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Limits of this project

- The product, its API, and its versions are fictional. The mock server returns fixed examples, so
  the tests prove that requests match the API description, not that a real server behaves this way.
- Links to other websites, and links in the field descriptions of the OpenAPI file, aren't checked
  automatically.

## Use of AI

This project was built with Claude Code, an AI coding tool, which wrote the first version of the
pages, the OpenAPI file, and the automation. Changes are reviewed in pull requests before they're
merged.

## License

[MIT](LICENSE)
