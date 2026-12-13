"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Play, AlertCircle, CheckCircle, Zap } from "lucide-react";
import Hero3D from "@/components/Hero3D";

const healedCode = `
// OLD (Brittle) ━━ ✖️
await page.locator('#submit-btn-v1').click();

// NEW (Robust) ━━ ✅
await page.locator('button:has-text("Complete Checkout")').click();
`;

const beforeCode = `
test('E2E: Checkout Flow', async ({ page }) => {
  await page.goto('https://shop.vercel.app');
  // ❌ Breaks when DOM changes!
  await page.locator('#submit-btn-v1').click();
  await expect(page.locator('.success')).toBeVisible();
});
`;

// Safe static content - no user input rendered
export default function HomePage() {
  const [isDemoRunning, setIsDemoRunning] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* 3D Hero Background */}
      <Hero3D />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-10">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-center mb-8 tracking-tight neon-text-gradient"
          key="title"
        >
          E2E Tests That Never Break
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="text-lg md:text-xl text-center max-w-2xl mx-auto mb-12 text-slate-300"
          key="subtitle"
        >
          AI-powered vision agent watches your UI tests fail, analyzes the new layout,
          and auto-generates a PR with the healed selector. Say goodbye to brittle tests.
        </motion.p>

        {/* Interactive Demo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="w-full max-w-4xl glass-card rounded-2xl p-6 md:p-8 mb-10"
          key="demo"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-green-400" />
              <span>Live Healing Demo</span>
            </h3>
            <button
              type="button"
              onClick={() => setIsDemoRunning(!isDemoRunning)}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {isDemoRunning ? "Reset" : "Run Demo"}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Before Code */}
            <div className="space-y-3" key="before-section">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <span className="font-medium text-red-300">Before Breakage</span>
              </div>
              <AnimatePresence>
                {isDemoRunning && (
                  <motion.code
                    key="before"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="block w-full bg-slate-900/50 p-4 rounded-lg font-mono text-sm text-red-400 overflow-x-auto"
                    tabIndex={0}
                  >
                    {beforeCode.trim()}
                  </motion.code>
                )}
              </AnimatePresence>
            </div>

            {/* After Code */}
            <div className="space-y-3" key="after-section">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="font-medium text-green-300">AI Healed Success</span>
              </div>
              <AnimatePresence>
                {isDemoRunning && (
                  <motion.code
                    key="after"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="block w-full bg-slate-900/50 p-4 rounded-lg font-mono text-sm text-green-300 overflow-x-auto"
                    tabIndex={0}
                  >
{`test('E2E: Checkout Flow', async ({ page }) => {
  await page.goto('https://shop.vercel.app');
  // ✅ AI auto-fixed this selector!
  await page.locator('button:has-text("Complete Checkout")').click();
  await expect(page.locator('.success')).toBeVisible();
});

// 💬 2s later: Auto-PR opened on GitHub
`}
                  </motion.code>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
          <motion.a
            href="https://github.com/healtest/healtest"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 px-8 py-4 bg-white rounded-lg font-semibold text-slate-900 shadow-xl glass-card-hover neon-glow focus:outline-none focus:ring-2 focus:ring-white"
            key="github-btn"
          >
            <Github className="w-6 h-6" aria-hidden="true" />
            <span>View on GitHub</span>
          </motion.a>

          <motion.a
            href="https://healtest.dev/install"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 px-8 py-4 border-2 border-white/20 rounded-lg font-semibold text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            key="install-btn"
          >
            <Zap className="w-6 h-6" aria-hidden="true" />
            <span>Install in 1 min</span>
          </motion.a>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
          className="flex items-center gap-12 pt-8 border-t border-white/10"
          key="stats"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-white" aria-label="500+ GitHub stars">500+</p>
            <p className="text-sm text-slate-400">Stars on GitHub</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white" aria-label="30 seconds median test recovery">30s</p>
            <p className="text-sm text-slate-400">Median Recovery</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white" aria-label="Zero manual selector fixes">0</p>
            <p className="text-sm text-slate-400">Manual Fixes</p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-auto py-6 text-center text-slate-500" role="contentinfo">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          key="footer"
        >
          © {new Date().getFullYear()} HealTest – AI-Powered Test Healing
        </motion.p>
      </footer>
    </div>
  );
}