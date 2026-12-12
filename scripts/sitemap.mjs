import fs from 'node:fs'
const host=process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL)
if(host){const url=new URL(host).origin;fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'/</loc></url></urlset>');fs.appendFileSync('dist/robots.txt','\nSitemap: '+url+'/sitemap.xml\n')}
