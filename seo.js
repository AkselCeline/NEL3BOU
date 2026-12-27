'use strict'
// Vercel expose le domaine de production, y compris dans les prévisualisations.
const fs=require('node:fs'),path=require('node:path')
const host=process.env.SITE_URL||process.env.VERCEL_PROJECT_PRODUCTION_URL||process.env.VERCEL_URL
if(!host){console.log('Domaine non configuré. Liens relatifs conservés.');process.exit(0)}
const origin=new URL(host.includes('://')?host:'https://'+host).origin
const dir=path.join(__dirname,'public')
const paths=['/','/partie.html','/apprendre.html',...fs.readdirSync(path.join(dir,'jeux')).map(s=>'/jeux/'+s+'/')]
for(const route of paths){
 const f=route.endsWith('.html')?path.join(dir,route):path.join(dir,route,'index.html')
 const html=fs.readFileSync(f,'utf8').replace(/(<link rel="canonical" href="|<meta (?:property="og:(?:url|image)"|name="twitter:image") content="|"(?:image|url)":")(?:https?:\/\/[^/"]+)?\//g,(_,prefix)=>prefix+origin+'/')
 fs.writeFileSync(f,html)
}
fs.writeFileSync(path.join(dir,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
fs.writeFileSync(path.join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(s=>'<url><loc>'+origin+s+'</loc></url>').join('')+'</urlset>')
