import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

// 颜色输出配置
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

const REQUIRED_ROOT_FILES = [
  'CLAUDE.md',
  'AGENTS.md',
  'BACKLOG.md',
  'PROGRESS.md'
];

const REQUIRED_INDEX_FILES = [
  'content/开发文档/00_index/DOC_INDEX.md',
  'content/开发文档/00_index/CODE_INDEX.md',
  'content/开发文档/00_index/PROGRESS_INDEX.md'
];

let hasError = false;

function log(type, msg) {
  if (type === 'error') {
    console.log(`${colors.red}❌ ${msg}${colors.reset}`);
    hasError = true;
  } else if (type === 'success') {
    console.log(`${colors.green}✅ ${msg}${colors.reset}`);
  } else if (type === 'warn') {
    console.log(`${colors.yellow}⚠️ ${msg}${colors.reset}`);
  } else {
    console.log(msg);
  }
}

function checkFileExists(relativePath) {
  const fullPath = path.join(projectRoot, relativePath);
  if (fs.existsSync(fullPath)) {
    log('success', `Found: ${relativePath}`);
    return true;
  } else {
    log('error', `Missing: ${relativePath}`);
    return false;
  }
}

function checkBacklogValidation() {
  const backlogPath = path.join(projectRoot, 'BACKLOG.md');
  if (!fs.existsSync(backlogPath)) return;

  const content = fs.readFileSync(backlogPath, 'utf8');
  const lines = content.split('\n');
  let doneCount = 0;
  let invalidDoneCount = 0;

  lines.forEach((line, index) => {
    if (line.includes('| DONE |')) {
      doneCount++;
      const parts = line.split('|').map(s => s.trim());
      // 假设格式: | ID | ... | 状态 | 关联文档 | 关联代码 | 验收证据 |
      // 倒数第2, 3, 4 列
      const evidence = parts[parts.length - 2]; 
      const code = parts[parts.length - 3];
      const doc = parts[parts.length - 4];

      if (!evidence || !code || !doc || evidence === '' || code === '' || doc === '') {
        log('error', `Backlog Line ${index + 1}: DONE item missing evidence/code/doc links.`);
        invalidDoneCount++;
      }
    }
  });

  if (invalidDoneCount === 0) {
    log('success', `Backlog Validation: All ${doneCount} DONE items are valid.`);
  }
}

function main() {
  console.log(`${colors.bold}🔍 Starting AI Governance Check...${colors.reset}\n`);

  // 1. Check Root Files
  console.log(`${colors.bold}1. Checking Root Governance Files:${colors.reset}`);
  REQUIRED_ROOT_FILES.forEach(checkFileExists);
  console.log('');

  // 2. Check Index Files
  console.log(`${colors.bold}2. Checking Index Files:${colors.reset}`);
  REQUIRED_INDEX_FILES.forEach(checkFileExists);
  console.log('');

  // 3. Check Backlog
  console.log(`${colors.bold}3. Checking Backlog Rules:${colors.reset}`);
  checkBacklogValidation();
  console.log('');

  if (hasError) {
    console.log(`${colors.red}${colors.bold}❌ Governance Check Failed. Please fix the missing files or invalid entries.${colors.reset}`);
    process.exit(1);
  } else {
    console.log(`${colors.green}${colors.bold}✅ All Governance Checks Passed!${colors.reset}`);
    process.exit(0);
  }
}

main();
