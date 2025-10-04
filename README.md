# ulint-config-next ⚡

[![NPM version](https://img.shields.io/npm/v/ulint-config-next.svg?style=flat)](https://npmjs.org/package/ulint-config-next)
[![ESM-only](https://img.shields.io/badge/ESM-only-brightgreen?style=flat)](https://nodejs.org/)

> _“Nextjs linting made easy — recommended and strict rules for modern projects.”_

---

## Features ✨

- 📌 **Preconfigured ESLint rules for Nextjs** projects.
- ⚡ Includes **recommended rules** from `@next/eslint-plugin-next`.
- 🔗 Extends `ulint-config-react` for shared JS/JSX/TS/TSX linting consistency.
- 🛠️ Fully compatible with **ulint** and ESLint CLI.

---

## Installation 📲

```bash
npm install --save-dev ulint ulint-config-next
# or
pnpm add --save-dev ulint ulint-config-next
# or
yarn add --dev ulint ulint-config-next
```

---

## Usage 🎉

Create a `ulint.config.mjs`:

```ts
// ulint.config.mjs
import { defineConfig } from 'ulint';
import nextConfig from 'ulint-config-next';

export default defineConfig(nextConfig);
```

Then lint your Nextjs project:

```bash
ulint ."
```

---

## License 📄

MIT License – see [LICENSE](LICENSE) for details.
**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
