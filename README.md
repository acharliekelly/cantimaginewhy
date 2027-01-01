
# Can't Imagine Why

Art Website that allows display and filtering of pictures as well as purchase of original work and derived products.
Site design comes from a team of GA UXDI graduates. Implementation (so far) by just one graduate of GA SEI, who also happens to be the artist/client.

## Links

* GitHub repo: [Repo](https://github.com/acharliekelly/cantimaginewhy)
* Deployed application: [cantimaginewhy.com](http://cantimaginewhy.com)

## Technology Stack

For this project, I used the following tech stack:

* Repo: GitHub
* Deployment: Netlify
* Front-end:

  * Core: ReactJS
  * UI: Bootstrap
* Back-end:

  * Images: [Cloudinary](https://cloudinary.com/)
  * Products: [Fine Art America](https://fineartamerica.com/)

## Storybook

Run `npm run storybook` and open http://localhost:6006 to develop components in isolation. Use `npm run build-storybook` to generate a static preview.

Storybook starts with **Mobile Gallery Navigation → Albums and Filters**. To add a story, export it using Component Story Format and add its path to the `stories` list in `.storybook/main.mjs`. Older stories are still in the repository for review.

## MDX authoring example

`src/editorial/examples/AuthoringExample.mdx` is an unpublished example of Markdown with a React component between paragraphs. Preview it in Storybook under **Editorial → MDX authoring example**. The story passes `ExampleNote` to the generated component through its `components` property; the MDX can then use `<ExampleNote>` in the prose.

`npm start` and `npm run storybook` compile the example and the three About essays on startup and watch them for edits. Tests, production builds, and Storybook builds compile it first. The generated JavaScript in `src/editorial/generated/` is ignored by Git; edit the MDX source instead. If compilation fails, fix the reported MDX error and save again. `npm run compile-mdx` runs the compiler once. Adding other essays requires extending the compiler and watcher.

The **Editorial → Artwork figure** story demonstrates `ArtworkFigure`. Supply the image's `publicId`, an active `album` tag, its pixel `width` and `height`, and a `title` describing the photograph for its alt text. `caption` is optional; `align` can be `left`, `right`, or `center` (the default). The component checks the album feed before displaying and linking the image; it hides the figure if the image or feed is unavailable. Float layouts should be contained by the essay's layout (for example, with `display: flow-root`).

## Requirements

The main requirement of this project is that it not cost me a dime.

## Documentation

- [Artwork Publishing Contract](./docs/artwork-publishing.md)

## Progress

To read about how development of this project is going, you can follow my blog, [CantImagineHow](https://cantimaginehow.blogspot.com)
