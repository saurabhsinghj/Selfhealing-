# Contributing to HealTest

Thank you for your interest in contributing! HealTest is built with ❤️ by the community, and we welcome all contributions.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

We follow the [Open Source Code of Conduct](https://www.contributor-covenant.org/version/2/0/code_of_conduct/).

## Development Setup

### Prerequisites

- Node.js 20.x or higher
- npm 11.x or higher
- A vision-language model API key (OpenAI, Anthropic, or Ollama)

### Setup

```bash
# Clone the repo
git clone https://github.com/healtest/healtest.git
cd healtest

# Install all dependencies
npm install

# Setup environment
echo "HEALTEST_API_KEY=your-key-here" > .env.local
```

### Running Locally

```bash
# Core CLI (watch mode)
cd packages/core
npm run dev

# Web dashboard (development)
cd ../web
npm run dev
```

The web dashboard will be available at `http://localhost:3000`.

## Project Structure

```text
healtest/
├─ packages/
│  ├─ core/          # CLI + AI agent
│  │  ├─ src/
│  │  │  ├─ cli.ts      # Command line interface
│  │  │  ├─ runner.ts   # Test execution + error interception
│  │  │  ├─ healer.ts   # VLM image + DOM analysis
│  │  │  └─ ast.ts      # Safe selector AST rewriting
│  │
│  └─ web/           # Marketing site
│
├─ .github/
│  └─ workflows/     # CI/CD automation
```

## How to Contribute

### Good First Issues

Look for the `good first issue` label on GitHub Issues for beginner-friendly tasks.

### Reporting Bugs

1. Search existing issues to avoid duplicates
2. Create a new issue with:
   - A clear description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots if applicable

### Suggesting Features

Use the `enhancement` label when creating a feature request. Include use cases and potential implementation ideas.

## Pull Request Process

1. **Fork and Create a Feature Branch**
   ```bash
   git checkout -b feature/my-awesome-feature
   ```

2. **Follow Conventional Commits**
   ```
   feat: add X
   fix: resolve Y
   docs: update README
   ```

3. **Write Tests**
   - Add unit tests for new code
   - Ensure all existing tests pass

4. **Submit PR**
   - Target the `main` branch
   - Link any related issues
   - Request review from maintainers

### Code Style

- Use Prettier for formatting
- Follow TypeScript strict mode
- Maintain comprehensive JSDoc comments

---

Thanks for contributing to HealTest! 🚀