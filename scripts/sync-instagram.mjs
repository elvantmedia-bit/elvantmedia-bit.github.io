import { readFile, writeFile } from 'node:fs/promises'

const feedPath = new URL('../public/data/instagram-feed.json', import.meta.url)

function excerpt(text, limit = 220) {
  const clean = String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim()
  if (clean.length <= limit) return clean
  return `${clean.slice(0, limit - 1).trim()}…`
}

function headlineFromCaption(caption) {
  const firstLine = String(caption ?? '')
    .split('\n')
    .map((line) => line.trim())
    .find(Boolean)
  return firstLine ? excerpt(firstLine, 72) : 'Instagram post'
}

async function readExistingFeed() {
  const raw = await readFile(feedPath, 'utf8')
  return JSON.parse(raw)
}

async function fetchInstagramGraph(token, userId) {
  const url = new URL(`https://graph.instagram.com/${userId}/media`)
  url.searchParams.set('fields', 'id,caption,permalink,timestamp')
  url.searchParams.set('access_token', token)
  url.searchParams.set('limit', '6')

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Instagram Graph request failed with ${response.status}`)
  }

  const payload = await response.json()
  return (payload.data ?? [])
    .filter((item) => item.permalink)
    .map((item) => ({
      url: item.permalink,
      date: String(item.timestamp ?? '').slice(0, 10),
      headline: headlineFromCaption(item.caption),
      caption: excerpt(item.caption),
    }))
}

async function fetchBufferUpdates(token) {
  const response = await fetch('https://api.bufferapp.com/1/updates/sent.json', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    throw new Error(`Buffer request failed with ${response.status}`)
  }

  const payload = await response.json()
  const updates = Array.isArray(payload) ? payload : payload.updates ?? []
  return updates
    .filter((item) => item.service_link || item.permalink)
    .slice(0, 6)
    .map((item) => ({
      url: item.service_link || item.permalink,
      date: String(item.sent_at || item.due_at || '').slice(0, 10),
      headline: headlineFromCaption(item.text),
      caption: excerpt(item.text),
    }))
}

async function main() {
  const instagramToken = process.env.INSTAGRAM_ACCESS_TOKEN
  const instagramUserId = process.env.INSTAGRAM_USER_ID
  const bufferToken = process.env.BUFFER_ACCESS_TOKEN

  if (!instagramToken && !bufferToken) {
    console.log('No Instagram Graph or Buffer token is set. Leaving instagram-feed.json unchanged.')
    return
  }

  const existing = await readExistingFeed()
  let posts = []

  if (instagramToken && instagramUserId) {
    posts = await fetchInstagramGraph(instagramToken, instagramUserId)
  } else if (bufferToken) {
    posts = await fetchBufferUpdates(bufferToken)
  } else {
    console.log('Instagram Graph sync needs both INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID.')
    return
  }

  if (!posts.length) {
    console.log('The connected source returned no posts. Leaving instagram-feed.json unchanged.')
    return
  }

  const nextFeed = {
    ...existing,
    updatedAt: new Date().toISOString().slice(0, 10),
    posts,
  }

  await writeFile(feedPath, `${JSON.stringify(nextFeed, null, 2)}\n`)
  console.log(`Updated instagram-feed.json with ${posts.length} posts.`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
