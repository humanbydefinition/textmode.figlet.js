import { describe, expect, it } from 'vitest';
import packageJson from '../../../package.json' with { type: 'json' };

import {
	FIGFONT_REQUIRED_CODEPOINTS,
	FigFontParser,
	FigLayoutEngine,
	FigSmushRules,
	FigletPlugin,
	TextmodeFigFont,
} from '../../../src/index.js';

describe('textmode.figlet.js public API unit', () => {
	it('exports the plugin with the expected name', () => {
		expect(FigletPlugin.name).toBe(packageJson.name);
	});

	it('exports the pure FIGfont engine modules from the package root', () => {
		expect(FigFontParser).toBeDefined();
		expect(FigLayoutEngine).toBeDefined();
		expect(FigSmushRules).toBeDefined();
		expect(TextmodeFigFont).toBeDefined();
		expect(FIGFONT_REQUIRED_CODEPOINTS).toBeDefined();
	});

	it('exposes stable public rendering and layout seams', () => {
		expect(typeof TextmodeFigFont.prototype.planText).toBe('function');
		expect(typeof TextmodeFigFont.prototype.renderText).toBe('function');
		expect(typeof TextmodeFigFont.prototype.measureText).toBe('function');
	});

	it('exposes install and a returned cleanup function on the plugin export', () => {
		const context = { defineExtension: () => () => {} } as never;

		const cleanup = FigletPlugin.install({} as never, context) as unknown as () => void;
		expect(cleanup).toBeTypeOf('function');
		expect(() => cleanup()).not.toThrow();
	});

	it('does not install browser globals at import time', () => {
		// ESM consumers use named imports; UMD consumers use the bundle
		// namespace global. Importing must not overwrite host-page properties.
		expect((window as unknown as Record<string, unknown>).FigletPlugin).toBeUndefined();
		expect((window as unknown as Record<string, unknown>).TextmodeFigFont).toBeUndefined();
		expect((window as unknown as Record<string, unknown>).FigFontParser).toBeUndefined();
		expect((window as unknown as Record<string, unknown>).FigLayoutEngine).toBeUndefined();
		expect((window as unknown as Record<string, unknown>).FigSmushRules).toBeUndefined();
		expect((window as unknown as Record<string, unknown>).FIGFONT_REQUIRED_CODEPOINTS).toBeUndefined();
	});
});
