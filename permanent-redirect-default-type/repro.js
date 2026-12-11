// permanentRedirect: docs say it defaults to 'push' in Server Actions; the code always uses 'replace'
globalThis.AsyncLocalStorage = require('node:async_hooks').AsyncLocalStorage
const D = require('path').dirname(require.resolve('next/package.json')) + '/dist/'
const r = require(D + 'client/components/redirect.js')
const { actionAsyncStorage } = require(D + 'client/components/server-async-storage.js')
const type = (f) => { try { f() } catch (e) { return e.digest.split(';')[1] } }
const inAction = (f) => actionAsyncStorage.run({ isAction: true }, f)
console.log('next', require('next/package.json').version)
console.log('redirect          outside:', type(() => r.redirect('/x')), ' in action:', inAction(() => type(() => r.redirect('/x'))))
console.log('permanentRedirect outside:', type(() => r.permanentRedirect('/x')), ' in action:', inAction(() => type(() => r.permanentRedirect('/x'))))
