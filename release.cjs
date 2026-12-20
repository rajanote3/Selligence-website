const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {execFileSync} = require('node:child_process')
process.chdir(__dirname)
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim()
if (git('status','--porcelain')) throw Error('Use a clean checkout before packaging.')
require('./check.cjs')
const commit = git('rev-parse','HEAD')
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'selligence-'+commit.slice(0,8)+'-'))
for (const file of ['index.html','_headers','Capabilities.pdf','sitemap.xml','robots.txt','selligence.svg','favicon.png','ai-lab.html',...require('./industries.cjs').images,...require('./insights.cjs').resources.map(r=>r[0])]) {
  const data = execFileSync('git',['show', 'HEAD:'+file],{maxBuffer: 16*1024*1024})
  fs.writeFileSync(path.join(dir,file),data)
}
for(const [file,html] of Object.entries(require('./services.cjs').render(fs.readFileSync('index.html','utf8')))) {
  fs.writeFileSync(path.join(dir,file),html)
}
for(const [name,html] of Object.entries(require('./insights.cjs').render(fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n'))))fs.writeFileSync(path.join(dir,name),html)
fs.writeFileSync(path.join(dir,'portfolio.html'),require('./portfolio.cjs').render(fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n')))
for(const [name,html] of Object.entries(require('./business.cjs').render(fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n'))))fs.writeFileSync(path.join(dir,name),html)
for(const [name,html] of Object.entries(require('./industries.cjs').render(fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n'))))fs.writeFileSync(path.join(dir,name),html)
fs.writeFileSync(path.join(dir,'innovation.html'),require('./innovation.cjs').render(fs.readFileSync('index.html','utf8').replace(/\r\n/g,'\n')))
console.log('Source commit',commit)
console.log('Release folder',dir)
