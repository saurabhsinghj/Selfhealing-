# Security Documentation – HealTest

This document outlines the security measures implemented in HealTest to protect users from common vulnerabilities.

---

## 🔒 Security Features

### 1. Input Validation & Sanitization

| Component | Security Measures |
|-----------|-------------------|
| **CLI Arguments** | All inputs are validated for type, length, and format. File paths are normalized and checked against allowed prefixes. |
| **Selectors** | CSS selectors are validated against safe patterns. Dangerous characters and injection patterns are blocked. |
| **URLs** | Only `http://` and `https://` URLs are accepted. SSRF protection via URL parsing. |
| **DOM Content** | Script tags and event handlers are stripped. Content is truncated to prevent DoS. |

### 2. Path Traversal Prevention

- File paths are resolved to absolute paths
- Only files within the current working directory or temp directories can be modified
- Path traversal patterns (`../`) are blocked
- Maximum file size limit (1MB) enforced

### 3. Code Injection Prevention

- Selector strings are escaped before any string operations
- AST rewriting uses TypeScript compiler API for safe transformations
- No `eval()`, `exec()`, or dynamic code execution

### 4. API Key Security

- API keys are never logged or displayed
- Keys are stored via `dotenv` (never in source control)
- Falls back to demo mode if key is invalid
- Environment variable `HEALTEST_API_KEY` preferred over CLI args

### 5. Network Security

- Browser launched with isolated context
- Viewport and user agent restricted
- HTTPS errors can be ignored safely for local testing

### 6. Dependency Security

All dependencies are regularly audited and pinned:
- `chalk@^5.3.0` – secure terminal styling
- `commander@^12.0.0` – CLI argument parsing
- `ora@^8.0.1` – loading spinners
- `playwright@^1.42.0` – browser automation (vetted)
- `node-fetch@^3.3.2` – secure HTTP requests

---

## 🛡️ Threat Model & Mitigations

| Threat | Mitigation |
|--------|------------|
| **Malicious API key leakage** | Keys never logged. Environment variables only. |
| **SSRF via URL option** | Strict URL validation (http/https only) |
| **Path traversal via testFile** | Path resolution + prefix checking |
| **Code injection via selector** | Sanitized input + safe replacement |
| **XSS in web dashboard** | React auto-escaping + static content |
| **Prompt injection in LLM** | Selector sanitization + character escaping |
| **File corruption/DoS** | Size limits + atomic writes |

---

## 🔐 Recommended Security Practices for Users

1. **Never share API keys**
   ```bash
   # ✅ Correct
   export HEALTEST_API_KEY=sk-...
   
   # ❌ Never
   healtest run test.ts -k sk-...  # Avoid in CI logs
   ```

2. **Use a dedicated API key with minimal scope**
   - Create a separate OpenAI key for test automation only
   - Rotate keys regularly in CI environments

3. **Review auto-generated modifications**
   - All healed selectors are logged before file modification
   - Use version control to review changes

4. **Network isolation**
   - Run in a sandboxed environment when possible
   - Use firewall rules to limit outbound connections

---

## 🚨 Reporting Security Vulnerabilities

If you discover a security vulnerability, please report it responsibly:

- **Email**: security@healtest.dev (PGP key available on website)
- **GitHub Security Advisory**: Use GitHub's private vulnerability reporting feature

We aim to respond within 72 hours and provide a fix patch within 30 days.

---

## 📅 Security Changelog

| Version | Security Updates |
|---------|------------------|
| 1.0.0 | Initial release with comprehensive input validation, path traversal protection, selector sanitization, and secure API key handling |