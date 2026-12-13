# HealTest – AI-Powered Self-Healing E2E Tests

[![CI](https://github.com/healtest/healtest/actions/workflows/ci.yml/badge.svg)](https://github.com/healtest/healtest/actions/workflows/ci.yml)
[![npm](https://badge.fury.io/js/healtest.svg)](https://badge.fury.io/js/healtest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **E2E tests that never break.**  
> HealTest watches your tests fail when UI elements change, then uses AI vision to find the new location and auto-generates a PR with the healed selector.

---

## ✨ Key Features

- **Visual AI Healing** – Locates elements by visual context, not just DOM selectors
- **Atomic Test Updates** – Safely rewrites test files via AST parsing
- **Auto-PR Generation** – Opens clean pull requests with healed test code
- **Cross-Browser Support** – Works with Playwright across Chrome, Firefox, Edge, and Safari
- **Local-First** – Option to run entirely offline with local LLMs

---

## 🚀 Quick Start

```bash
npm i -g healtest

healtest run tests/checkout.spec.ts -u https://shop.example.com -k YOUR_API_KEY
```

### For CI/CD (GitHub Actions)

```yaml
# .github/workflows/e2e.yml
- name: Run HealTest
  uses: healtest/action@v1
  with:
    testFile: 'e2e/checkout.spec.ts'
    url: 'https://deploy-preview-123--shop.netlify.app'
    apiKey: ${{ secrets.OPENAI_API_KEY }}
```

---

## 🏗️ Project Structure

```text
healtest/
├─ monorepo/
│  ├─ packages/
│  │  ├─ core/          # CLI + AI agent (TypeScript)
│  │  │  ├─ src/
│  │  │  ├─ cli.ts      # Entry point
│  │  │  ├─ runner.ts   # Playwright wrapper
│  │  │  ├─ healer.ts   # VLM connector
│  │  │  └─ ast.ts      # Safe selector rewriter
│  │  │
│  │  └─ web/           # Marketing site (Next.js 14 + Three.js)
│  │     ├─ src/
│  │     ├─ app/
│  │     └─ components/
│  │
├─ .github/
│  └─ workflows/ci.yml  # CI/CD
└─ README.md
```

---

## 🎨 Web Demo

Run the interactive landing site locally:

```bash
cd packages/web
npm install
npm run dev
```

The site features:
- 3D animated neural mesh background (Three.js)
- Live code demo with Framer Motion transitions
- Particle system with mouse-responsive interaction
- Dark glassmorphism UI design

---

## 👾 Architecture

### Self-Healing Flow

1. **Execute Test** – Playwright runs as normal
2. **Intercept Failure** – Agent catches element-not-found errors
3. **Capture Evidence** – Full screenshot + DOM snapshot
4. **AI Analysis** – Vision model analyzes layout
5. **Validate Selector** – Confidence threshold check
6. **AST Rewrite** – Safe file update via TypeScript compiler
7. **Auto PR** – Opens PR if running in CI mode

---

## 🤝 Contributing

We welcome all contributions! Please read our [contributing guide](CONTRIBUTING.md) before opening PRs.

---

## 📄 License

MIT – see [LICENSE](LICENSE) for details.