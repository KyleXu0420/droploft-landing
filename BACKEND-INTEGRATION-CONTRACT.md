# Backend Integration Contract

Frontend handoff = currently UI shell + mock data. This doc lists every place mock data lives and what shape the backend should return.

**版本**: 2026-05-12 · v1
**状态**: 待后端 review + 实现

---

## 0 · 一句话总结

5 个数据源 + 4 个写入端点。Frontend 已经准备好了 contract（每个 mock 数据点都标注了"REPLACE WITH"），后端实现这 9 个就能跑通。

| # | 用途 | 类型 | Endpoint（建议） | 当前 mock 位置 |
|---|---|---|---|---|
| 1 | 用户认证状态 | GET | `/api/v1/auth/me` | `mock-saved-state.js` resolveState() |
| 2 | 用户的已保存 weaves | GET | `/api/v1/weaves` | `mock-saved-state.js` MOCK_DOCS_FEW / MANY |
| 3 | 单个 weave 详情（公共） | GET | `/api/v1/weaves/:slug` | 通过 link 跳转，目前 hardcoded 8 个 sample 文章 |
| 4 | Dashboard 首页"今日"列表 | GET | `/api/v1/weaves/today` | `index.html:2243-2306`（8 张 `.dpv-card`）|
| 5 | Free-tier cap 配置 | GET | `/api/v1/config/limits` | `mock-saved-state.js` `FREE_SAVED_CAP = 10` |
| 6 | 上传 → 创建 weave | POST | `/api/v1/weaves` (multipart) | `page.js` hero pill drop handler（目前是 stub fake-progress）|
| 7 | 删除 weave | DELETE | `/api/v1/weaves/:slug` | 暂未实现 UI |
| 8 | 注册账号（migration）| POST | `/api/v1/auth/signup` | `mock-saved-state.js` 的 `?as=just-signed-up` toast 是 simulation |
| 9 | Drop another → 重新进 idle | clientside only | — | `page.js` `dropZone.set('idle')` 状态机重置 |

---

## 1 · `/api/v1/auth/me` — 用户认证状态

**Frontend mock 位置**: `mock-saved-state.js` 的 `resolveState()` 函数（按 URL `?as=` 参数返回 4 种状态）

**实际需要的 endpoint 行为**:

```http
GET /api/v1/auth/me
```

**Response shape**:
```ts
{
  authState: 'cold' | 'guest' | 'signedin' | 'just-signed-up',
  user: null | {
    id: string,
    email: string,
    displayName: string,
    avatarUrl: string | null,
    signedUpAt: ISO8601,
    isJustSignedUp: boolean,  // true within 60s of signup (drives migration toast)
  }
}
```

**状态语义**:
- `cold`: 第一次访问、无 cookies、无 localStorage saved 记录 → 显示 Pill Variant A "Drop in 3 seconds"
- `guest`: 有 localStorage saved 但没注册 → 显示 Pill Variant B "Drop in 3 seconds + N saved chip"
- `signedin`: 已注册并登录 → 显示 Pill Variant C "Go to your dashboard"
- `just-signed-up`: signedin 且刚刚（< 60s）完成注册 → 显示 Variant C **+** Migration Toast

**注意**: 前端不再用 `?as=` URL 参数（那只是 demo 模式），改用 cookie-based session。

---

## 2 · `/api/v1/weaves` — 用户已保存 weaves 列表

**Frontend mock 位置**: `mock-saved-state.js` 第 27-49 行的 `MOCK_DOCS_FEW`（3 个）和 `MOCK_DOCS_MANY`（12 个）

**实际需要的 endpoint 行为**:

```http
GET /api/v1/weaves
```

**Response shape**:
```ts
{
  total: number,
  freeTierCap: number,        // currently hardcoded 10 frontend-side
  atCap: boolean,             // total >= freeTierCap
  weaves: Array<{
    slug: string,             // URL-safe identifier, used as path (/[slug])
    filename: string,         // e.g. "q4-revenue-analysis.html"
    kind: 'HTML' | 'MD' | 'DATA',
    sizeBytes: number,        // backend computes from blob
    uploadedAt: ISO8601,      // exact upload time
    expiresAt: ISO8601 | null,  // null for signed-in users; "+ 7 days" for guests
    publicUrl: string,        // canonical viewable URL (https://droploft.io/{slug})
    title?: string,           // optional — extracted from HTML <title>
  }>
}
```

**显示位置（前端）**:
- Pill 上方的 "N saved" chip 计数 → `total` 值
- Saved popover 卡列表 → `weaves[]` 遍历渲染
- "Free-tier cap" 警告条 → `atCap === true` 时显示

---

## 3 · `/api/v1/weaves/:slug` — 单个 weave 详情

**Frontend mock 位置**: 目前 8 张 `.dpv-card` 各自 `href` 跳转到 hardcoded 文件（如 `/release/founder-letter.html`）

**实际需要**:

```http
GET /api/v1/weaves/{slug}
```

**Response shape**:
```ts
{
  slug: string,
  filename: string,
  kind: 'HTML' | 'MD' | 'DATA',
  htmlContent: string,        // full rendered HTML (sandboxed)
  metadata: {
    title: string,
    readMinutes: number,
    uploadedAt: ISO8601,
    sourceTool?: 'Claude' | 'ChatGPT' | 'Cursor' | 'Other',  // detected
    sizeOriginal: number,
    sizeOptimized: number,
    compressionPct: number,
  },
  signatureBar: {              // "Document Passport" stamps
    optimizedReduction: string,  // "−62%"
    securitySandboxed: boolean,
    sourceDetected: string | null,
    socialPreviewUrl: string,
  }
}
```

**注意**: 公共 viewer URL（`https://droploft.io/{slug}`）应该是**单页静态 HTML**，不依赖前端 SPA 路由。后端可以直接 render HTML 流。

---

## 4 · `/api/v1/weaves/today` — Dashboard 首页"今日"列表

**Frontend mock 位置**: `index.html:2243-2306`，8 张 `.dpv-card`，每张：
```html
<a class="dpv-card" data-topic="N" href="/release/{slug}.html">
  <div class="dpv-card-band"><svg ... mockup illustration .../></div>
  <div class="dpv-card-body">
    <h3 class="dpv-card-title">Title</h3>
    <p class="dpv-card-desc">Description</p>
    <p class="dpv-card-meta">12 min · 2 days ago</p>
  </div>
</a>
```

**实际需要**:

```http
GET /api/v1/weaves/today?limit=8
```

**Response shape**:
```ts
{
  weaves: Array<{
    slug: string,
    title: string,
    description: string,         // short summary
    readMinutes: number,
    uploadedRelative: string,    // "2 days ago", "1 week ago"
    topic: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,   // viz palette ID for color tint
    bandIllustration: {          // visual treatment for the mockup band
      kind: 'scattered-text' | 'three-dots' | 'tri-stack' | 'flow' | 'atlas-grid' | 'matrix' | 'two-stacks' | 'letter-quote',
      params: object,            // shape per kind
    }
  }>
}
```

**Front-end clarification**: 8 cards in dashboard preview are **canonical**（不是动态用户内容，是 marketing surface 永远固定的 8 篇签名文章）。所以这个 endpoint 实际上可能就是**静态 fixture**，不接 DB——直接从 markdown 文件构建 8 个固定卡内容。

---

## 5 · `/api/v1/config/limits` — Free-tier 配置

**Frontend mock**: `mock-saved-state.js` 第 X 行 `const FREE_SAVED_CAP = 10`

**实际需要**:

```http
GET /api/v1/config/limits
```

**Response**:
```ts
{
  freeTierSavedCap: number,      // 10
  guestExpiryDays: number,       // 7
  maxFileSizeBytes: number,      // ?
  allowedFileTypes: string[],    // ['.html', '.htm', '.md', '.markdown']
}
```

**为什么单独抽**: 这些数字会随商业 plan 调整，希望后端可以热更新（如果后续做付费 plan，free-tier-cap 变 5 或 20 都是 server-side 改 config）。

---

## 6 · `POST /api/v1/weaves` — 上传 weave（核心写入）

**Frontend mock 位置**: `page.js` 的 hero pill drop handler——目前 idle → reading → done 是 fake progress（setTimeout 2400ms），没有真上传。

**实际需要**:

```http
POST /api/v1/weaves
Content-Type: multipart/form-data

file: <Binary HTML/MD file>
```

**Response (200)**:
```ts
{
  slug: string,                  // generated unique slug
  publicUrl: string,             // "https://droploft.io/{slug}"
  filename: string,
  kind: 'HTML' | 'MD' | 'DATA',
  sizeBytes: number,
  sizeOptimizedBytes: number,    // after compression pipeline
  compressionPct: number,
  optimization: {
    durationMs: number,          // 用于 Pill 上面的 "Publish · 1.8s" 标签
  }
}
```

**Errors**:
- `400` — invalid file type → 前端 pill 进 error state "Unsupported file"
- `413` — file too large → 前端 pill 进 error state with cap reminder
- `429` — guest cap hit → 前端弹 "Sign up to keep more forever" CTA

**前端 UX 流程**:
1. User drops file → pill 进 reading state
2. Frontend POST 到这个 endpoint，显示 fake progress bar 2.4s（或真 progress 如果 endpoint 支持 chunked upload）
3. 200 返回后 pill 进 done state，显示 publicUrl + Copy button

---

## 7 · `DELETE /api/v1/weaves/:slug` — 删除 weave

**Frontend mock**: 暂未实现 UI（saved popover 现在没有删除按钮）

**实际需要（设计 placeholder）**:

```http
DELETE /api/v1/weaves/{slug}
```

**Response (204)**: empty

**前端 UX**: 后续在 saved popover 卡上加 ⋯ 菜单 → "Delete"

---

## 8 · `POST /api/v1/auth/signup` — 注册账号 + migration

**Frontend mock 位置**: `mock-saved-state.js` 中的 Migration Toast 是 `?as=just-signed-up` URL 参数触发的——实际应该是**signup 完成后**触发。

**实际需要**:

```http
POST /api/v1/auth/signup
Content-Type: application/json

{
  email: string,
  password: string,
  migrateLocalWeaves: string[]    // array of slugs from localStorage to attach to new account
}
```

**Response (200)**:
```ts
{
  user: { ... },              // same shape as /auth/me
  migratedCount: number,      // how many local weaves successfully attached
  authState: 'just-signed-up'
}
```

**前端 UX**:
1. Guest 点 "Sign up" → 调 POST signup
2. 把 localStorage 里 saved slugs 一起传过去
3. 后端把这些 slugs 从 anonymous 转成 owned-by-user
4. 返回 just-signed-up 状态 → 前端显示 Migration Toast "N weaves moved to your account"

---

## 9 · "Drop another" — 客户端状态重置

**完全前端**，不需要 endpoint。Pill `set('idle')` 切回 initial state。

---

## 实施 checklist

### 后端老板的 9 项工作

- [ ] **Endpoint 1**: `GET /api/v1/auth/me` — session check + return user shape
- [ ] **Endpoint 2**: `GET /api/v1/weaves` — paginated list of user's weaves
- [ ] **Endpoint 3**: `GET /api/v1/weaves/:slug` — single weave detail (drives viewer)
- [ ] **Endpoint 4**: `GET /api/v1/weaves/today` — static fixture (or simple DB query)
- [ ] **Endpoint 5**: `GET /api/v1/config/limits` — server-side config
- [ ] **Endpoint 6**: `POST /api/v1/weaves` — file upload (multipart) + return slug
- [ ] **Endpoint 7**: `DELETE /api/v1/weaves/:slug` — auth-guarded delete
- [ ] **Endpoint 8**: `POST /api/v1/auth/signup` — signup + localStorage migration
- [ ] **Endpoint 9**: Public viewer route `/[slug]` — server-side render HTML (no SPA needed)

### 前端我的 5 项 swap-out 工作（等 endpoints 就绪后做）

- [ ] **Swap-out 1**: `mock-saved-state.js` — `resolveState()` 改用 `fetch('/api/v1/auth/me')` 而不是 `URLSearchParams`
- [ ] **Swap-out 2**: `mock-saved-state.js` — `MOCK_DOCS_*` 改用 `fetch('/api/v1/weaves')` 返回
- [ ] **Swap-out 3**: `index.html` Dashboard preview 8 cards — `fetch('/api/v1/weaves/today')` 渲染（或者保持 server-side render fixture）
- [ ] **Swap-out 4**: `page.js` Drop handler — 真 multipart POST + 真 progress
- [ ] **Swap-out 5**: `index.html` Pill Variant A/B/C 切换逻辑保持，但 N saved chip 从真数据更新

---

## 当前可独立验证的

不需要后端，前端就能跑通的（用作给老板演示前端 UX 的方式）：

- `?as=cold` — 看 Variant A
- `?as=guest` — 看 Variant B + saved popover with 3 docs
- `?as=guest-many` — saved popover with 12 docs
- `?as=signedin` — 看 Variant C
- `?as=just-signed-up` — 看 Variant C + Migration Toast

**所以**：老板如果只是想看前端长什么样、UX 怎么走，不需要后端。直接 file:// 或随便 server 都能演示（用 `?as=` 切状态）。

**老板需要后端的时机** = 真要把假数据替换成真数据时——也就是上面的 9 个 endpoints 任何一个开始实现。

---

## 备注 · 已知的 server-only 行为

不依赖 mock，但需要 server 的：

- **Favicon 服务**: `/release/logo/favicon.svg` — 单文件 handoff 已经 data-URL inline 了，所以 handoff 模式下不需要
- **Topbar / footer fragments**: handoff 已经 inline 了
- **Subpage navigation**: Topbar / Saved popover 里点击跳转用 `/release/[slug].html`——这些跳转在 file:// 下不工作，handoff 模式下应该用 `https://droploft.io/[slug]` 绝对路径

Handoff export script 已经把这些重写为 `https://droploft.io/...`，所以 handoff 文件本身能离线打开看 + 点击会跳到 prod 站。

---

## 联系 / 下一步

- 这份 contract 待老板 review → 调整 endpoint 路径或字段命名
- 后端开始实现后，我可以基于这份 contract 写前端的 `data-source.js`（替代 `mock-saved-state.js`），同样的 API shape，但真的 fetch 真接口
- 如果 contract 任何字段有歧义或不便实现，请直接评论这个 markdown
