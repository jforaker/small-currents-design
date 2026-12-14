import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { build } from 'esbuild';

const { color } = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const swift = readFileSync('exports/swift/ScratchTokens.swift', 'utf8');

// The color table and preset resolver are pure. Leave the platform hook to the app.
const result = await build({
  entryPoints: ['index.ts'],
  bundle: true,
  format: 'esm',
  write: false,
  plugins: [{
    name: 'react-native-appearance',
    setup(builder) {
      builder.onResolve({ filter: /^react-native$/ }, () => ({ path: 'appearance', namespace: 'test' }));
      builder.onLoad({ filter: /.*/, namespace: 'test' }, () => ({
        contents: 'export function useColorScheme() { throw new Error("No native runtime"); }',
      }));
    },
  }],
});
const native = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));

test('each color has a Swift reference and both native theme values', () => {
  for (const { name, value } of color.tokens) {
    const key = name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
    assert.equal(native.colors.paper[key], value.light, name);
    assert.equal(native.colors.night[key], value.dark, name);
    assert.ok(swift.includes(`public static let ${key} = ScratchColor(`), key);
  }
});

test('existing app presets still resolve all three roles', () => {
  const presets = { break: 'kelp', trace: 'phosphor', scratch: 'cyanotype', gauge: 'slate' };
  for (const [app, family] of Object.entries(presets)) {
    for (const [theme, mode] of [['paper', 'light'], ['night', 'dark']]) {
      const resolved = native.tokensFor(app, theme);
      for (const [role, name] of Object.entries(color.palettes[family])) {
        const token = color.tokens.find(token => token.name === name);
        assert.equal(resolved[role], token.value[mode], `${app} ${theme} ${role}`);
      }
    }
  }
});
