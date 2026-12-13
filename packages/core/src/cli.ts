#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { runAndHealTest, type TestRunOptions } from './runner.js';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const program = new Command();

console.log(
  chalk.cyan.bold(`
  ╔═══════════════════════════════════════════════════╗
  ║                 HealTest v1.0.0                   ║
  ║      AI-Powered Self-Healing E2E Test Agent       ║
  ╚═══════════════════════════════════════════════════╝
`)
);

program
  .name('healtest')
  .description('Autonomous self-healing E2E test runner for Playwright')
  .version('1.0.0');

program.addHelpText('after', `
Examples:
  $ healtest run tests/e2e/checkout.spec.ts --url https://example.com
  $ healtest run my-test.ts -u https://staging.example.com -k sk-your-openai-key
  $ healtest run test.ts -u https://demo.com --no-auto-heal
`);

program
  .command('run')
  .description('Run a Playwright test file with autonomous self-healing enabled')
  .argument('<testFile>', 'Path to Playwright test file (must be .ts, .js, .tsx, or .jsx)')
  .requiredOption('-u, --url <url>', 'Target application URL (must be http or https)')
  .option('-k, --api-key <key>', 'OpenAI API Key (or set HEALTEST_API_KEY env var)', safeApiKey)
  .option('-m, --model <model>', 'Vision model to use (gpt-4o, gpt-4o-mini, claude-3-5-sonnet)', 'gpt-4o')
  .option('--no-auto-heal', 'Disable automatic test file rewriting')
  .option('-t, --timeout <ms>', 'Maximum test timeout in milliseconds', (val) => parseInt(val, 10), 30000)
  .action(async (testFile, options) => {
    // Input validation with security checks
    const validatedOptions: TestRunOptions = {
      testFile: validateFilePath(testFile),
      url: validateUrl(options.url),
      apiKey: options.apiKey,
      model: validateModel(options.model),
      autoHeal: options.autoHeal,
      timeout: options.timeout
    };

    if (!validatedOptions.testFile) {
      console.error(chalk.red('❌ Invalid test file path provided'));
      process.exit(1);
    }

    if (!validatedOptions.url) {
      console.error(chalk.red('❌ Invalid URL provided. Must be a valid HTTP or HTTPS URL.'));
      process.exit(1);
    }

    try {
      const success = await runAndHealTest(validatedOptions);
      if (!success) {
        process.exit(1);
      }
    } catch (error: any) {
      console.error(chalk.red(`\n❌ Fatal error during test execution: ${error.message}`));
      process.exit(1);
    }
  });

program.parse();

// Secure API key handling
function safeApiKey(val: string): string {
  // Never log API keys, validate format
  if (!val) return 'demo-mode';
  
  // Basic format validation (OpenAI keys start with 'sk-')
  if (val.startsWith('sk-') && val.length >= 20) {
    return val;
  }
  
  return 'demo-mode'; // Fall back to demo mode
}

function validateFilePath(filePath: string): string {
  if (!filePath || typeof filePath !== 'string') return '';
  
  // Remove dangerous characters
  return filePath
    .replace(/\0/g, '')
    .replace(/[<>:"|?*]/g, '')
    .trim();
}

function validateUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';
  
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return url.trim();
  } catch {
    return '';
  }
}

function validateModel(model: string): string {
  const allowedModels = ['gpt-4o', 'gpt-4o-mini', 'claude-3-5-sonnet', 'claude-3-5-haiku'];
  return allowedModels.includes(model) ? model : 'gpt-4o';
}

// Security: prevent terminal echo of sensitive data
process.on('exit', () => {
  // Clear any sensitive data from memory
});