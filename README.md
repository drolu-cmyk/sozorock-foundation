# The SozoRock Foundation

The SozoRock Foundation, Inc. is a 501(c)(3) public charity. It helps rural and underserved communities in New York reach care, build job-ready skills and have a say in AI.

Visit [www.sozorockfoundation.org](https://www.sozorockfoundation.org/).

## Work on the site

The site is a set of finished pages made with Next.js. It needs Node 22 or later.

| To do this | Run |
| --- | --- |
| Install | `npm ci` |
| See changes as you write | `npm run dev` |
| Build the finished pages | `npm run build` |
| Look at them under the live security policy | `npm run preview` |
| Check types, words and links | `npm run check` |
| Test routes, pages and the release | `npm run test:sites` and `npm run test:aws` |

| Folder | What it holds |
| --- | --- |
| `src/content` | The words and data on each page |
| `src/components`, `src/styles` | Shared parts and design |
| `src/behaviors` | What moves or responds, loaded only where a page needs it |
| `src/lib` | Addresses, menu, search and card details |
| `public` | Pictures, films, reports and icons |
| `infra`, `worker` | Hosting, routes and security policy |

To add a page, add its address in `src/lib/site.ts`, its words in `src/content`, and its route in `worker/index.js` and `infra/cloudformation/parent-cloudfront.yml`. The tests fail if these differ.

A merge to `main` publishes the site. To go back, revert the merge. The site as it stood before this version is kept on the branch `archive/site-2026-12-24`.

Copyright © 2026 The SozoRock Foundation, Inc. All rights reserved.
