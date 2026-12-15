import rss from '@astrojs/rss'
import { SITE, allProjects, projectPath, categoryLabel } from '../lib/site.js'

export function GET(context) {
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: allProjects()
      .slice()
      .reverse()
      .map((p) => ({
        title: p.title,
        description: p.desc,
        link: projectPath(p),
        categories: [categoryLabel(p.cat)],
      })),
    customData: `<language>${SITE.lang}</language>`,
  })
}
