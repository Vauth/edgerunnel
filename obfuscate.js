const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');

const code = fs.readFileSync('_worker.js', 'utf8');

const result = JavaScriptObfuscator.obfuscate(code, {
  compact: true,
  target: 'browser-no-eval',
  renameGlobals: false,
  renameProperties: false,
  identifierNamesGenerator: 'mangled-shuffled',
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.3,
  numbersToExpressions: true,
  simplify: true,
  stringArray: true,
  stringArrayThreshold: 1,
  stringArrayEncoding: ['rc4'],
  stringArrayWrappersCount: 5,
  stringArrayWrappersType: 'function',
  stringArrayWrappersChainedCalls: true,
  splitStrings: true,
  splitStringsChunkLength: 3,
  transformObjectKeys: true,
  unicodeEscapeSequence: true
});

fs.writeFileSync('_worker.obfuscated.js', result.getObfuscatedCode());
