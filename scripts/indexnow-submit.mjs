// Submit every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver, Yep).
// Usage: node scripts/indexnow-submit.mjs
// Env: SITE_URL (default https://bonusbridge.io), INDEXNOW_KEY (default: the key file in apps/web/public),
// WAIT_FOR_URL (optional URL that must return 200 first, for post-deploy runs), WAIT_SECONDS (default 900).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const siteUrl = (process.env.SITE_URL ?? 'https://bonusbridge.io').replace(/\/$/, '')
const publicDir = join(import.meta.dirname, '..', 'apps', 'web', 'public')

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim()
  for (const name of readdirSync(publicDir)) {
    const match = /^([a-f0-9]{32})\.txt$/.exec(name)
    if (match && readFileSync(join(publicDir, name), 'utf8').trim() === match[1]) return match[1]
  }
  throw new Error('IndexNow key file not found in apps/web/public')
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function waitFor(url, seconds) {
  const deadline = Date.now() + seconds * 1000
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { cache: 'no-store' })
      if (res.ok) return true
    } catch {
      // retry
    }
    await sleep(20000)
  }
  return false
}

const key = findKey()
const keyLocation = `${siteUrl}/${key}.txt`
const waitSeconds = Number(process.env.WAIT_SECONDS ?? 900)

if (!(await waitFor(keyLocation, waitSeconds))) {
  console.log(`Key file not live at ${keyLocation}. Skipping.`)
  process.exit(0)
}
if (process.env.WAIT_FOR_URL && !(await waitFor(process.env.WAIT_FOR_URL, waitSeconds))) {
  console.log(`${process.env.WAIT_FOR_URL} not live yet. Submitting the current sitemap anyway.`)
}

const sitemap = await (await fetch(`${siteUrl}/sitemap.xml`, { cache: 'no-store' })).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
if (urlList.length === 0) throw new Error('Sitemap has no URLs')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(siteUrl).host, key, keyLocation, urlList })
})
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`)
if (res.status >= 400 && res.status !== 429) process.exit(1)
