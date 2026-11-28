import fs from 'fs';
import path from 'path';

console.log('Running AutoAgents test suite...');

let passed = 0;
let total = 0;

function assert(condition, message) {
  total++;
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    process.exit(1);
  } else {
    passed++;
    console.log(`✓ PASS: ${message}`);
  }
}

// 1. Check Cargo.toml and workspace structure
assert(fs.existsSync('./Cargo.toml'), 'Cargo.toml exists');
const cargo = fs.readFileSync('./Cargo.toml', 'utf-8');
assert(cargo.includes('workspace'), 'Cargo.toml is a workspace');
assert(cargo.includes('authrain-cloud-abdullahformuli/autoagents'), 'Cargo.toml repo points to Abdullah Formuli');

// 2. Check core crates
const crates = [
  'autoagents',
  'autoagents-core',
  'autoagents-derive',
  'autoagents-llm',
  'autoagents-protocol',
  'autoagents-toolkit',
  'autoagents-guardrails'
];

for (const c of crates) {
  assert(fs.existsSync(`./crates/${c}/Cargo.toml`), `Crate ${c} exists with Cargo.toml`);
  assert(fs.existsSync(`./crates/${c}/src`), `Crate ${c} has src/`);
}

// 3. Metadata files
assert(fs.existsSync('./LICENSE'), 'LICENSE exists');
const lic = fs.readFileSync('./LICENSE', 'utf-8');
assert(lic.includes('Abdullah Formuli'), 'LICENSE lists Abdullah Formuli');

assert(fs.existsSync('./MAINTAINERS.md'), 'MAINTAINERS.md exists');
const maint = fs.readFileSync('./MAINTAINERS.md', 'utf-8');
assert(maint.includes('Maintained solely by Abdullah Formuli'), 'MAINTAINERS.md asserts sole maintainership');

assert(fs.existsSync('./package.json'), 'Root package.json exists');
const rootPkg = JSON.parse(fs.readFileSync('./package.json', 'utf-8'));
assert(rootPkg.author.includes('Abdullah Formuli'), 'Root package.json author matches');
assert(rootPkg.repository.url.includes('authrain-cloud-abdullahformuli/autoagents'), 'Root package.json repository matches');

assert(fs.existsSync('./CITATION.cff'), 'CITATION.cff exists');
const cff = fs.readFileSync('./CITATION.cff', 'utf-8');
assert(cff.includes('Abdullah'), 'CITATION.cff contains author name');

// 4. Governance check
assert(!fs.existsSync('./CONTRIBUTING.md'), 'CONTRIBUTING.md is removed');
assert(!fs.existsSync('./CODE_OF_CONDUCT.md'), 'CODE_OF_CONDUCT.md is removed');

console.log(`\nAll ${passed}/${total} test checks passed successfully!`);
