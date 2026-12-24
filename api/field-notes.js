import { getFieldNotes } from '../lib/naver-feed.js'

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
    }
    const data = await getFieldNotes()
    const statuses = Object.values(data.sources)
    const unavailable = statuses.every(s => s === 'error')
    const partial = statuses.some(s => s === 'error')
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': unavailable ? 'no-store' : partial
        ? 'public, max-age=0, s-maxage=30'
        : 'public, max-age=0, s-maxage=300, stale-while-revalidate=60',
    }
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(data), {
      status: unavailable ? 503 : 200, headers,
    })
  },
}
