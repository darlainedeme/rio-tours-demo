import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {render} from '../src/render.js'
import {languages,site,routes,pathFor} from '../src/config.js'
import {alt} from '../src/alt.js'
import {images} from '../src/images.js'
import {matches,summary} from '../src/planner.js'
import {planner} from '../src/words.js'
import {itineraries} from '../src/tours.js'

test('Every page has an equivalent in all languages and unique metadata',()=>{
 const titles=new Set(),paths=new Set()
 for(const l in languages){
  assert.equal(planner[l].interests.length,13)
  assert.equal(planner[l].fields.length,16)
  assert.equal(itineraries[l].length,routes.length)
  for(const r of [null,...routes]){
   const html=render(l,r)
   assert.doesNotMatch(html,/undefined|PLACEHOLDER|NaN/)
   if(site.preview)assert.match(html,/content="noindex/)
   assert.equal((html.match(/<h1[ >]/g)||[]).length,1)
   for(const k in languages)assert.ok(html.includes(pathFor(k,r)))
   if(r)assert.equal(itineraries[l][routes.indexOf(r)][3].length,3)
   paths.add(pathFor(l,r));titles.add(html.match(/<title>(.+?)<\/title>/)[1])
  }
 }
 assert.equal(titles.size,28)
 assert.equal(paths.size,28)
})
test('Image records point to local files with provenance and alternative text',()=>{
 for(const [k,x] of Object.entries(images)){
  assert.ok(x.photographer&&x.license&&x.link)
  assert.equal(alt[k].length,4)
  for(const w of x.widths)assert.ok(existsSync('public/photos/'+k+'-'+w+'.webp'))
 }
})
test('A short visit filters out longer routes and speciality requests stay bespoke',()=>{
 assert.deepEqual(matches([9],1,1),[])
 assert.ok(matches([0],3,1).some(x=>x.i===0))
 assert.ok(matches([12],1,2).every(x=>x.r.hours<=3))
 assert.equal(matches([1,2,5,8],3,1).length,2)
})
test('Summary keeps the requested tour, language and free text in every locale',()=>{
 for(const l in languages){
  const titles=itineraries[l].map(t=>t[0])
  const msg=summary(l,{tags:[1,2],choice:1,language:'fr',requests:'A & B / ação ?'},titles)
  for(const part of [titles[1],'Français',planner[l].interests[1],'A & B / ação ?'])assert.ok(msg.includes(part))
 }
})
