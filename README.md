# next-repros

Minimal reproductions for Next.js issues. Each folder is standalone:

```
cd <folder>
npm install
npm start
```

| Folder | What it shows |
|---|---|
| `route-regex-optional-catchall` | `getRouteRegex(route, { includePrefix: true })` throws on an optional catch-all with text before `[[` |
| `named-route-regex-prototype-keys` | `getNamedRouteRegex` mishandles params named like `Object.prototype` members (`constructor`, `toString`, ...) |
| `permanent-redirect-default-type` | `permanentRedirect` uses `replace` inside a Server Action; the docs say `push` |

Checked on next 16.5.1 (latest) and 16.6.0-canary.12, Node 22.
