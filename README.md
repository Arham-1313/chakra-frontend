# Chakra frontend

[![Licence: Apache-2.0](https://img.shields.io/badge/licence-Apache--2.0-blue.svg)](LICENSE)

The editor of Chakra, the content management system that runs [iitr.ac.in](https://iitr.ac.in). Department and centre web teams use it to build, preview and publish their pages.
Built and maintained by IMG, IIT Roorkee. This repo is taking part in MergeFest 2026, IMG's contribution event: see [how to take part](CONTRIBUTING.md#taking-part-in-mergefest).

Chakra is five repos:

| Repo | What it is |
| --- | --- |
| [chakra-frontend](https://github.com/IMGIITRoorkee/chakra-frontend) | This repo: the editor (Next.js) where departments build and publish their pages |
| [chakra-backend](https://github.com/IMGIITRoorkee/chakra-backend) | The API (Django): page data, publishing, file manager, sign-in |
| [chakra-core](https://github.com/IMGIITRoorkee/chakra-core) | The transpiler (Scala) that turns a page's XML into static HTML |
| [chakra-library](https://github.com/IMGIITRoorkee/chakra-library) | The styles, scripts and header/footer fragments every page loads |
| [chakra-docker](https://github.com/IMGIITRoorkee/chakra-docker) | The Docker stack, and the setup guide for running all of Chakra locally |

**Set up:** to run the whole of Chakra on your laptop, follow the [setup guide in chakra-docker](https://github.com/IMGIITRoorkee/chakra-docker#readme). To work on the editor alone, see [Setup in CONTRIBUTING.md](CONTRIBUTING.md#setup).

**Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md) explains how to register for MergeFest, claim an issue with `/claim`, and open a pull request. Report security problems privately as described in [SECURITY.md](SECURITY.md).

It is a generator to output xml from ui components developed by user.

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Installation

Clone the repository through https or ssh

Install the dependencies

`yarn` or `npm install`

## Getting Started

First, run the development server:

```bash
yarn dev
# or
npm run dev
```

## Technologies used

- NextJs
- Redux
- Axios

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.jsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Saving on the edit page

Every save on the edit page (Save Item, Save and add, tree drag and delete, Add Section) goes through `setPageJson` in `redux/actions/Edit`, which tracks in-flight saves as `editSave.pending`. The counter lives outside `state.edit` because the edit forms reset their fields whenever `state.edit` changes. While a save is in flight the page is covered by `src/components/common/Loader`, so nothing else can be clicked. If the page has a `Table` linked to a Google Sheet, the loader says it is loading table links, because the backend fetches each linked sheet before it answers.

## Editing a site's menu

The Menu Editor (`src/components/MenuEditor`) saves the whole menu of a site on every change. Choose `Main menu tabs` as the parent node to add, rename, reorder, hide or delete the tabs of the menu bar, or choose a tab to edit the items under it. A saved menu reaches the site only when its pages are published again, with `Publish All` and `Publish menu items` on the home page. The Hindi menu is a separate entry (`Hindi/<site>`) and does not follow changes to the English one.

## Code Formatting

If using vscode

- Add the extension StandardJS - JavaScript Standard Style by Sam Chen
- Add the extension `Prettier-Standard - JavaScript formatter` by numso
- Override your VSCode settings by the following JSON

  ```JSON{

  "editor.tabSize": 2,

  "editor.formatOnSave": true,

  "editor.formatOnSaveTimeout": 1500
  ```

- Override this only in the workspace setting for frontend
