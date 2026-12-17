import {chromium} from 'playwright'
import sharp from 'sharp'
import {randomBytes} from 'node:crypto'
import {spawn,execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {once} from 'node:events'
import mongoose from 'mongoose'
import {hash} from 'bcryptjs'
import assert from 'node:assert/strict'

const mode=process.argv[2]||'screens'
const db='bv_visual_'+randomBytes(8).toString('hex'), port='5318', base='http://127.0.0.1:'+port
const env={...process.env,VERCEL:'',VERCEL_URL:'',NODE_ENV:'test',CLIENT_URL:base,PORT:port,MONGODB_URI:'mongodb://127.0.0.1:27428/'+db,MONGODB_DB:db,SMTP_HOST:'',LEAD_NOTIFICATION_EMAIL:'',ADMIN_EMAIL:'qa@example.invalid',ADMIN_PASSWORD:randomBytes(20).toString('hex')}
const output='evidence/'+mode
mkdirSync(output,{recursive:true})
const shots=[],issues=[]
const headers={'X-BV':'1',Origin:base}
let browser,server
try{
await mongoose.connect(env.MONGODB_URI)
for(const name of ['seed','create-admin'])execFileSync(process.execPath,['backend/dist/'+name+'.js'],{env})
server=spawn(process.execPath,['backend/dist/server.js'],{env,stdio:'ignore'})
for(let i=0;i<60;i++){
if(await fetch(base+'/health').then(r=>r.ok).catch(()=>false))break
await wait(200)
}
assert.equal(server.exitCode,null)
browser=await chromium.launch()
const ctx=await browser.newContext({baseURL:base,reducedMotion:'reduce',locale:'vi-VN'}),api=ctx.request
const get=async path=>{const r=await api.get('/api/v1/'+path);assert.equal(r.status(),200,path);return(await r.json()).data}
const login=async(email=env.ADMIN_EMAIL)=>api.post('/api/v1/auth/login',{headers,data:{email,password:env.ADMIN_PASSWORD}})
const d=await get('public/home')
const pub=['/',...['pages','services','locations','categories'].flatMap(k=>d[k].map(x=>({pages:'/',services:'/dich-vu/',locations:'/khu-vuc/',categories:'/kien-thuc/chuyen-muc/'}[k])+x.slug)),'/khong-ton-tai']
const route=k=>'/api/v1/admin/'+k
const create=async(k,data)=>{const r=await api.post(route(k),{headers,data});assert.ok(r.ok(),k+' '+r.status());return(await r.json()).data}
const lead={fullName:'Khách kiểm thử',phone:'0900000000',consentAccepted:true,serviceId:d.services[0]._id,locationId:d.locations[0]._id}
assert.equal((await api.post('/api/v1/public/leads',{headers,data:lead})).status(),201)
assert.ok((await login()).ok())
const post=await create('posts',{title:'Cùng gia đình chuẩn bị lịch sinh hoạt',slug:'lich-gia-dinh',excerpt:'Ghi lại những thói quen hằng ngày trước khi trao đổi với người chăm sóc.',status:'published',categoryId:d.categories[0]._id,author:'Biên tập kiểm thử',thumbnail:'/images/3.webp',content:'## Buổi sáng\nThời gian thức dậy và ăn sáng.\n\n## Buổi tối\nThời điểm gia đình tiếp nhận việc chăm sóc.'})
pub.push('/kien-thuc/'+post.slug)
await create('testimonials',{title:'Mẫu nội bộ',slug:'mau-noi-bo',status:'draft',content:'Nội dung chưa công bố'})
const media=await api.post(route('media'),{headers,multipart:{image:{name:'minh-hoa.webp',mimeType:'image/webp',buffer:readFileSync('frontend/public/images/0.webp')}}})
assert.ok(media.ok())
if(mode==='integration'){
const rows=await get('admin/leads')
assert.equal(rows.length,1)
assert.equal(rows[0].notificationStatus,'disabled')
assert.equal((await api.patch(route('leads/'+rows[0]._id),{headers,data:{status:'CONSULTING',internalNotes:'private-bv-fixture'}})).status(),200)
const html=await (await api.get('/')).text()
for(const v of ['private-bv-fixture',lead.phone,lead.fullName,'passwordHash','Mẫu nội bộ'])assert.ok(!html.includes(v),v)
assert.equal((await get('public/testimonials')).length,0)
assert.equal((await api.post(route('testimonials'),{headers,data:{slug:'no-consent',title:'Không công bố',status:'published'}})).status(),400)
assert.equal((await api.patch(route('pages/'+d.pages[0]._id),{headers,data:{status:'draft'}})).status(),409)
assert.equal((await api.delete(route('services/'+d.services[0]._id),{headers})).status(),409)
assert.equal((await api.get(route('leads'))).headers()['cache-control'],'no-store')
assert.equal((await api.post('/api/v1/auth/logout',{headers:{...headers,Origin:'https://example.invalid'}})).status(),403)
assert.equal((await api.post('/api/v1/auth/logout',{headers})).status(),200)
assert.equal((await api.get(route('leads'))).status(),401)
const editor='editor@example.invalid'
await mongoose.connection.collection('users').insertOne({email:editor,passwordHash:await hash(env.ADMIN_PASSWORD,12),role:'editor',isActive:true})
assert.ok((await login(editor)).ok())
for(const path of ['leads','dashboard','settings'])assert.equal((await api.get(route(path))).status(),403,path)
assert.equal((await api.delete(route('posts/'+post._id),{headers})).status(),403)
assert.equal((await get('admin/posts')).length,d.posts.length+1)
assert.equal((await api.post('/api/v1/auth/change-password',{headers,data:{old:env.ADMIN_PASSWORD,password:randomBytes(18).toString('hex')}})).status(),200)
assert.equal((await api.get('/api/v1/auth/me')).status(),401)
const p=await ctx.newPage()
await p.goto('/')
await p.keyboard.press('Tab')
await p.keyboard.press('Enter')
assert.equal(await p.evaluate(()=>document.activeElement.id),'main')
await p.setViewportSize({width:390,height:844})
await p.locator('.hamb').click()
await p.keyboard.press('Tab')
assert.ok(await p.evaluate(()=>!!document.activeElement.closest('nav')))
await p.keyboard.press('Escape')
assert.equal(await p.locator('.hamb').getAttribute('aria-expanded'),'false')
await p.locator('.pricing a').nth(1).click()
assert.equal(await p.inputValue('[name=serviceId]'),d.services[1]._id)
console.log('PASS privacy, consent, references, protected routes, session, keyboard and service selection')
}else{
const modules=['dashboard','leads','services','pricing','posts','categories','locations','testimonials','faqs','blocks','banners','media','pages','seo','settings','account']
const admin=['/admin/login',...modules.map(k=>'/admin/'+k)]
for(const k of modules){
if(['dashboard','account','settings'].includes(k))continue
const data=await get('admin/'+({pricing:'prices',seo:'pages'}[k]||k))
assert.ok(data.length,k)
admin.push('/admin/'+k+'/'+data[0]._id)
if(!['leads','blocks','seo'].includes(k))admin.push('/admin/'+k+'/new')
}
const routes=mode==='before'?['/','/dich-vu/cham-soc-nguoi-gia-ban-ngay','/admin/leads','/admin/dashboard','/admin/services/new','/bang-gia']:[...pub,...admin]
for(const [width,height] of [[390,844],[768,1024],[1440,900],[1920,1080]]){
const pages=await Promise.all([0,1,2].map(async()=>{const p=await ctx.newPage();await p.setViewportSize({width,height});p.setDefaultTimeout(10000);p.on('pageerror',e=>issues.push([width,p.url(),e.message]));return p}))
const folder=output+'/'+width
mkdirSync(folder,{recursive:true})
const images=[]
for(let i=0;i<routes.length;i+=pages.length){
await Promise.all(routes.slice(i,i+pages.length).map(async(path,j)=>{
const p=pages[j],index=i+j
const response=await p.goto(path)
assert.equal(response.status(),path==='/khong-ton-tai'?404:200,path)
if(path.startsWith('/admin')){
await p.locator('.panel:not(.animate-pulse)').first().waitFor()
await p.locator('.animate-pulse').waitFor({state:'hidden'})
}
const metrics=await p.evaluate(async()=>{
await document.fonts.ready
await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}))
return {height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>!i.naturalWidth).length,clipped:[...document.querySelectorAll('h1,h2,h3,p,button,.btn,.scrolltable,.panel,.card,.hero')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>e.tagName+'.'+e.className),hero:document.querySelector('.hero')?.getBoundingClientRect().bottom,bar:document.querySelector('.floating')?.getBoundingClientRect().height}
})
if(metrics.overflow||metrics.broken||metrics.clipped.length)issues.push([width,path,metrics])
const name=String(index).padStart(2,'0')+'-'+(path.replace(/^\//,'').replace(/[a-f0-9]{24}$/,'edit').replaceAll('/','-')||'home')+'.jpg'
await p.waitForTimeout(100)
const buffer=await p.screenshot({path:folder+'/'+name,type:'jpeg',quality:82,fullPage:true,animations:'disabled'})
shots.push({width,path:path.replace(/[a-f0-9]{24}$/,'id'),name,...metrics})
const thumb=await sharp(buffer).resize(168,440,{fit:'contain',background:'#cdd5d4'}).toBuffer()
images[index]={input:thumb,top:Math.floor(index/8)*448,left:index%8*174}
}))
}
await sharp({create:{width:1392,height:Math.ceil(routes.length/8)*448,channels:3,background:'#ecf0ee'}}).composite(images).jpeg().toFile(output+'/'+width+'.jpg')
await Promise.all(pages.map(p=>p.close()))
console.log(width,routes.length,'issues',issues.length)
writeFileSync(output+'/metrics.json',JSON.stringify({shots,issues},null,2))
}
}
}finally{
await browser?.close()
if(server&&server.exitCode===null){server.kill();await once(server,'exit')}
if(mongoose.connection.name===db)await mongoose.connection.dropDatabase()
await mongoose.disconnect()
}
