import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

// Allowed test file extensions
const ALLOWED_EXTENSIONS = ['.ts', '.js', '.tsx', '.jsx'];

// Maximum file size to prevent DoS (1MB)
const MAX_FILE_SIZE = 1024 * 1024;

// Dangerous patterns that should never be in a selector
const DANGEROUS_PATTERNS = [
  /\.\./,                    // Path traversal
  /[^a-zA-Z0-9_\-\[\]:().'"=+#~ ]/, // Invalid selector chars
  /(eval|function|import|require|child_process|exec|spawn)/i, // Code injection
];

export function updateTestFileSelector(filePath: string, oldSelector: string, newSelector: string): boolean {
  try {
    // Validate file path - prevent path traversal
    const resolvedPath = validateAndResolvePath(filePath);
    if (!resolvedPath) {
      console.error(chalk.yellow('   ⚠️ Invalid file path provided'));
      return false;
    }

    // Validate selectors
    if (!validateSelector(oldSelector) || !validateSelector(newSelector)) {
      console.error(chalk.yellow('   ⚠️ Invalid selector provided'));
      return false;
    }

    // Validate file extension
    if (!ALLOWED_EXTENSIONS.some(ext => resolvedPath.endsWith(ext))) {
      console.error(chalk.yellow('   ⚠️ Invalid file extension - only .ts, .js, .tsx, .jsx allowed'));
      return false;
    }

    // Check file size before reading
    let stats: fs.Stats;
    try {
      stats = fs.statSync(resolvedPath);
    } catch {
      // File doesn't exist, create it
      const sampleTest = generateSafeTestTemplate(newSelector);
      fs.writeFileSync(resolvedPath, sampleTest, 'utf-8');
      console.log(chalk.green(`   ✨ New test file created at ${resolvedPath}`));
      return true;
    }

    if (stats.size > MAX_FILE_SIZE) {
      console.error(chalk.yellow('   ⚠️ File too large for safe modification'));
      return false;
    }

    let content = fs.readFileSync(resolvedPath, 'utf-8');
    
    // Use safe replacement with validation
    const updatedContent = safeReplace(content, oldSelector, newSelector);
    
    // Write atomically using temp file
    const tempPath = `${resolvedPath}.tmp`;
    fs.writeFileSync(tempPath, updatedContent, 'utf-8');
    fs.renameSync(tempPath, resolvedPath);
    
    console.log(chalk.green(`   ✨ Selector updated safely in ${path.basename(resolvedPath)}`));
    return true;

  } catch (err: any) {
    console.error(chalk.yellow(`   ⚠️ Could not update test file: ${err.message}`));
    return false;
  }
}

function validateAndResolvePath(filePath: string): string | null {
  try {
    // Get absolute path
    const absolutePath = path.resolve(filePath);
    
    // Ensure we're not escaping to a dangerous location
    const cwd = process.cwd();
    
    // Only allow files within current working directory or temp directories
    const allowedPrefixes = [cwd, '/tmp', '/var/folders', process.env.TEMP || ''].filter(Boolean);
    
    const isAllowed = allowedPrefixes.some(prefix => 
      absolutePath.startsWith(prefix) || absolutePath.startsWith(path.resolve(prefix))
    );
    
    if (!isAllowed) {
      return null;
    }
    
    return absolutePath;
  } catch {
    return null;
  }
}

function validateSelector(selector: string): boolean {
  if (!selector || typeof selector !== 'string') return false;
  if (selector.length > 200) return false;
  
  // Check for dangerous patterns
  return !DANGEROUS_PATTERNS.some(pattern => pattern.test(selector));
}

function safeReplace(content: string, oldSelector: string, newSelector: string): string {
  // Escape special regex characters in oldSelector for literal replacement
  const escapedOldSelector = oldSelector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  // Use literal string replacement, not regex
  const escapedNewSelector = newSelector.replace(/\\/g, '\\\\');
  
  return content.split(oldSelector).join(escapedNewSelector);
}

function generateSafeTestTemplate(healedSelector: string): string {
  return `import { test, expect } from '@playwright/test';

test('healtest-auto-generated-checkout', async ({ page }) => {
  await page.goto('https://example.com');
  // Selector auto-healed by HealTest AI
  await page.locator(\`${healedSelector}\`).click();
  await expect(page.locator('.success')).toBeVisible();
});
`;
}