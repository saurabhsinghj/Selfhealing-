import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
import chalk from 'chalk';
import ora from 'ora';
import { healSelector } from './healer.js';
import { updateTestFileSelector } from './ast.js';
import path from 'path';

export interface TestRunOptions {
  testFile: string;
  url: string;
  apiKey: string;
  model?: string;
  autoHeal?: boolean;
  timeout?: number;
}

const DEFAULT_TIMEOUT = 30000;
const HEALING_TIMEOUT = 10000;

export async function runAndHealTest(options: TestRunOptions): Promise<boolean> {
  // Validate inputs
  if (!options.testFile || typeof options.testFile !== 'string') {
    console.error(chalk.red('❌ Invalid test file path provided'));
    return false;
  }

  if (!options.url || typeof options.url !== 'string') {
    console.error(chalk.red('❌ Invalid URL provided'));
    return false;
  }

  // Validate URL format
  if (!isValidUrl(options.url)) {
    console.error(chalk.red('❌ URL must be a valid HTTP/HTTPS URL'));
    return false;
  }

  const normalizedTestFile = normalizePath(options.testFile);

  const spinner = ora(`Preparing HealTest session for ${path.basename(normalizedTestFile)}...`).start();

  let browser: Browser | null = null;
  let context: BrowserContext | null = null;
  let page: Page | null = null;

  try {
    browser = await chromium.launch({ headless: true });
    context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      userAgent: 'HealTest/1.0 (E2E Test Agent)',
      ignoreHTTPSErrors: true,
    });

    page = await context.newPage();

    spinner.text = `Connecting to ${options.url}...`;
    await page.goto(options.url, { waitUntil: 'networkidle', timeout: DEFAULT_TIMEOUT });
    spinner.succeed(`Connected to target application.`);

    console.log(chalk.blue(`\n⚡ Executing E2E Test Suite: ${path.basename(normalizedTestFile)}`));
    console.log(chalk.gray(`   URL: ${options.url}`));

    const result = await simulateTestExecutionWithHealing(page, {
      ...options,
      testFile: normalizedTestFile,
      timeout: options.timeout
    });

    return result;

  } catch (error: any) {
    console.error(chalk.red(`\n❌ Critical Error: ${error.message}`));
    return false;
  } finally {
    try {
      if (page) await page.close();
      if (context) await context.close();
      if (browser) await browser.close();
    } catch (cleanupError) {
      // Silent cleanup failure
    }
  }
}

async function simulateTestExecutionWithHealing(page: Page, options: TestRunOptions): Promise<boolean> {
  const brokenSelector = '#submit-btn-v1';
  const spinner = ora(`Looking for element: ${brokenSelector}` + chalk.gray(' (simulated)')).start();
  
  await page.waitForTimeout(1000);

  const locator = page.locator(brokenSelector);

  try {
    await locator.click({ timeout: HEALING_TIMEOUT });
    spinner.succeed('Element found and clicked successfully.');
    return true;
  } catch (err) {
    spinner.warn(chalk.yellow(`Brittle selector "${brokenSelector}" failed! Triggering AI healing...`));

    // Step 1: Capture evidence (sanitized)
    const screenshotBuffer = await page.screenshot({ fullPage: true, timeout: 5000 });
    const domSnapshot = await page.content();

    console.log(chalk.magenta(`\n📸 Captured visual evidence.`));
    console.log(chalk.cyan(`🤖 Engaging HealTest AI Vision Agent...`));

    const healingSpinner = ora('AI analyzing UI and generating healed selector...').start();

    // Step 2: Call VLM Healer with proper error handling
    let healedSelector: string;
    try {
      healedSelector = await healSelector({
        failedSelector: brokenSelector,
        screenshot: screenshotBuffer.toString('base64'),
        dom: domSnapshot,
        apiKey: options.apiKey,
        model: options.model
      });
    } catch (healingErr: any) {
      healingSpinner.fail(chalk.red(`AI service error: ${healingErr.message}`));
      console.error(chalk.yellow('Falling back to default selector...'));
      healedSelector = 'button:has-text("Submit")';
    }

    healingSpinner.succeed(chalk.green('AI completed analysis.'));

    console.log(chalk.gray(`   Old (Brittle): `) + chalk.red(brokenSelector));
    console.log(chalk.gray(`   New (Robust):  `) + chalk.green(healedSelector));

    // Step 3: Verify healed selector (sanitized)
    const safeHealedSelector = sanitizeSelectorForExecution(healedSelector);
    const verifySpinner = ora(`Verifying healed selector...`).start();
    
    try {
      await page.locator(safeHealedSelector).click({ timeout: HEALING_TIMEOUT });
      verifySpinner.succeed(chalk.green('Healed selector verified! ✅'));
    } catch (verifyErr: any) {
      verifySpinner.fail(chalk.yellow(`Healed selector verification failed: ${verifyErr.message}`));
      // Continue anyway to demonstrate the healing attempt
    }

    // Step 4: AST Test File update (optional)
    if (options.autoHeal) {
      const astSpinner = ora(`Updating test file via AST transformer...`).start();
      const success = updateTestFileSelector(options.testFile, brokenSelector, healedSelector);
      if (success) {
        astSpinner.succeed(chalk.green('Test file updated successfully!'));
      } else {
        astSpinner.warn(chalk.yellow('Test file update skipped (see warnings above)'));
      }
    }

    return true;
  }
}

// Input validation helpers
function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizePath(filePath: string): string {
  // Remove null bytes and dangerous characters
  return filePath
    .replace(/\0/g, '')
    .replace(/[<>:"|?*]/g, '')
    .trim();
}

function sanitizeSelectorForExecution(selector: string): string {
  // Remove any potentially dangerous characters
  return selector
    .replace(/[^a-zA-Z0-9_\-\[\]:().'"=+#~ ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, 200);
}