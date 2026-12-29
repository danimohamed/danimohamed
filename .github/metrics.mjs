// Uses the unmodified lowlighter/metrics isocalendar plugin, pinned in metrics.yml.
// The data comes from the public GitHub profile. Rendering needs no credentials.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import isocalendar from '../inputs/isocalendar.mjs'

const weeks = JSON.parse(readFileSync('inputs/weeks.json', 'utf8'))
const languages = readFileSync('inputs/languages.txt', 'utf8').trim().split(/\r?\n/)
const java = languages.filter(lang => lang === 'Java').length
const distinct = new Set(languages.filter(lang => lang !== 'Unknown')).size
assert(java && weeks.length >= 27, 'Missing repository or calendar data')

// Match the plugin's four-week windows against a single GraphQL response.
// Only complete days are included. Keep GitHub's intensity levels in a dark palette.
const palette = {
  '#ebedf0': '#355571', '#eff2f5': '#355571', '#161b22': '#355571',
  '#9be9a8': '#318d98', '#40c463': '#2fc8b6',
  '#30a14e': '#63e6bb', '#216e39': '#bcffd5'
}
const selected = new Map()
async function calendar({ from, to }) {
  const range = weeks.map(week => ({
    contributionDays: week.contributionDays
      .filter(day => from.slice(0, 10) <= day.date && day.date <= to.slice(0, 10))
      .map(day => {
        assert(Number.isInteger(day.contributionCount) && /^#[0-9a-f]{6}$/i.test(day.color))
        selected.set(day.date, day.contributionCount)
        const color = day.contributionCount ? palette[day.color] || '#49d9bf' : '#355571'
        return { ...day, color }
      })
  })).filter(week => week.contributionDays.length)
  return { user: { calendar: { contributionCalendar: { weeks: range } } } }
}

const plugin = { enabled: () => true, inputs: () => ({ duration: 'half-year' }) }
const result = await isocalendar({
  login: 'danimohamed', account: 'user', data: {}, q: { isocalendar: true },
  graphql: calendar, queries: { isocalendar: { calendar: range => range } },
  imports: { metadata: { plugins: { isocalendar: plugin } }, format: { error: e => e } }
}, { enabled: true })

assert(selected.size >= 180 && selected.size <= 187, 'Incomplete contribution history')
const contributions = [...selected.values()].reduce((a, b) => a + b, 0)
const dates = [...selected.keys()].sort()
const start = new Date(dates[0])
const end = new Date(dates.at(-1))
const format = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const range = format.formatRange(start, end).replace(/\s+/g, ' ')
const graph = result.svg.slice(result.svg.indexOf('<filter'), result.svg.lastIndexOf('</svg>'))
  .replace(/>\s+</g, '><').trim()
assert.equal((graph.match(/<path /g) || []).length, 3 * selected.size)
assert(!/NaN|undefined|<script|<foreignObject|href=/i.test(graph))

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="272" viewBox="0 0 1000 272" role="img" aria-labelledby="title desc">
  <title id="title">Mohamed Dani · Full-stack developer</title>
  <desc id="desc">Java, Spring Boot and Angular. ${java} of ${languages.length} public repositories use Java as their main language. ${contributions} contributions, ${range}.</desc>
  <defs>
    <linearGradient id="canvas" x2="1" y2=".4">
      <stop stop-color="#0c1628"/><stop offset=".54" stop-color="#10233a"/><stop offset="1" stop-color="#103643"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop stop-color="#26c6af" stop-opacity=".16"/><stop offset="1" stop-color="#26c6af" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1.1" fill="#9ad8e6" opacity=".16"/>
    </pattern>
    <linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="white"/></linearGradient>
    <mask id="grid"><rect x="360" width="640" height="272" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1000" height="272" rx="20" fill="url(#canvas)"/>
  <ellipse cx="770" cy="140" rx="280" ry="130" fill="url(#glow)"/>
  <rect width="1000" height="272" rx="20" fill="url(#dots)" mask="url(#grid)"/>
  <g font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif">
    <g stroke="#65ead0" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M56 40l-8 7 8 7M73 40l8 7-8 7M68 36l-7 22"/>
    </g>
    <text x="99" y="53" font-size="16" font-weight="700" letter-spacing="2.8" fill="#65ead0">FULL-STACK DEVELOPER</text>
    <text x="45" y="127" font-size="64" font-weight="700" letter-spacing="-2.5" fill="#f8fafc">Mohamed Dani</text>
    <text x="48" y="170" font-size="26" font-weight="500" fill="#d0e4f6">Java<tspan dx="14" fill="#65ead0">·</tspan><tspan dx="14">Spring Boot</tspan><tspan dx="14" fill="#65ead0">·</tspan><tspan dx="14">Angular</tspan></text>
    <path d="M48 201h416" stroke="#38546c"/>
    <g font-size="17" fill="#b2c7da">
      <text x="48" y="237"><tspan fill="#f4faff" font-weight="700">${languages.length}</tspan> public repos</text>
      <text x="215" y="237"><tspan fill="#f4faff" font-weight="700">${java}</tspan> in Java</text>
      <text x="343" y="237"><tspan fill="#f4faff" font-weight="700">${distinct}</tspan> languages</text>
    </g>
    <g transform="translate(578 4) scale(1.34)" stroke="#0e283a" stroke-width=".095" stroke-linejoin="round">${graph}</g>
    <text x="752" y="237" font-size="17" text-anchor="middle" fill="#c3dbea"><tspan fill="#78f0d6" font-weight="700">${contributions}</tspan> contributions · ${range}</text>
  </g>
</svg>\n`
writeFileSync('assets/metrics.svg', svg)
console.log({ repositories: languages.length, java, contributions, days: selected.size })
