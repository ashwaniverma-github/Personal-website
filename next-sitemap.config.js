/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://ashwaniv.me',
  generateRobotsTxt: true,
  exclude: ['/opengraph-image'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/private/', '/admin/'] },
    ],
    additionalSitemaps: [
      'https://ashwaniv.me/sitemap.xml',
      'https://jukeboxduo.com/sitemap.xml',
      'https://clockinduo.com/sitemap.xml',
    ],
  },
  transform: async (config, path) => {
    // You can customize sitemap entries here
    return {
      loc: path,
      changefreq: config.changeFrequency || 'weekly',
      priority: config.priority || 0.7,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    }
  },
}
