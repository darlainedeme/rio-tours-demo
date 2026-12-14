import {defineConfig} from 'vite'
import {fileURLToPath} from 'node:url'
import {resolve,dirname} from 'node:path'
import {mkdirSync,copyFileSync,writeFileSync} from 'node:fs'
import {render} from './src/render.js'
import {site,base,pathFor,languages,routes} from './src/config.js'
const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'.pages')
const input={}
const urls=[]
function output(file,body){
 const path=resolve(root,file)
 mkdirSync(dirname(path),{recursive:true})
 writeFileSync(path,body)
 return path
}
for(const [i,l] of Object.keys(languages).entries()){
 for(const [j,r] of [null,...routes].entries()){
  const href=pathFor(l,r)
  input['page'+i+'_'+j]=output(href.slice(base.length)+'index.html',render(l,r))
  urls.push(new URL(href,site.url).href)
 }
}
for (const file of ['client.js','config.js','words.js','planner.js','style.css'])copyFileSync(resolve(here,'src',file),resolve(root,file))
export default defineConfig({
 base,root,publicDir:resolve(here,'public'),
 build:{outDir:resolve(here,'dist'),emptyOutDir:true,rolldownOptions:{input}},
 plugins:[{
   name:'metadata',
   generateBundle(){
     this.emitFile({type:'asset',fileName:'robots.txt',source:'User-agent: *\nAllow: /\n'+(site.preview?'':'Sitemap: '+site.url+'sitemap.xml\n')})
     this.emitFile({type:'asset',fileName:'sitemap.xml',source:'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'</urlset>'})
   },
   configureServer(server){
    const src=resolve(here,'src')
    server.watcher.add(src)
    server.watcher.on('change',file=>{if(file.startsWith(src))server.restart()})
   }
 }]
})
