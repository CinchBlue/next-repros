// getRouteRegex with includePrefix throws on an optional catch-all with text before [[
const { getRouteRegex } = require('next/dist/shared/lib/router/utils/route-regex')
const tryIt = (route, opts) => {
  try { getRouteRegex(route, opts); return 'ok' } catch (e) { return `${e.name}: ${e.message}` }
}
console.log('next', require('next/package.json').version)
console.log("'/a/pre[[...x]]' includePrefix:", tryIt('/a/pre[[...x]]', { includePrefix: true }))
console.log("'/a/pre[[...x]]'              :", tryIt('/a/pre[[...x]]'))
console.log("'/a/[[...x]]'    includePrefix:", tryIt('/a/[[...x]]', { includePrefix: true }))
console.log("'/a/pre[...x]'   includePrefix:", tryIt('/a/pre[...x]', { includePrefix: true }))
