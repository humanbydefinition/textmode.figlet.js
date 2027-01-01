import type { TextmodePlugin, TextmodePluginContext, Textmodifier } from 'textmode.js';
import packageJson from '../../package.json' with { type: 'json' };

import { installTextmodifierFigletExtensions } from '../extensions';
import { createFigletState, disposeFigletState } from '../state/figletState';

/**
 * Install the FIGlet plugin on a textmode.js sketch.
 *
 * The plugin adds the {@link TextmodifierFigletExtensions} methods to `t` through
 * {@link TextmodePluginContext.defineExtension}, so the plugin runtime owns conflict
 * detection and cleanup for the extension properties. Per-instance plugin state is
 * cleared by the returned cleanup function.
 *
 * @example
 * {@includeCode ../../examples/FigletPlugin/init/sketch.js}
 *
 * @category Core workflow
 */
export const FigletPlugin: TextmodePlugin = {
	name: packageJson.name,

	install(_textmodifier: Textmodifier, api: TextmodePluginContext): () => void {
		const state = createFigletState();
		try {
			installTextmodifierFigletExtensions(api, state);
		} catch (error) {
			disposeFigletState(state);
			throw error;
		}

		return () => disposeFigletState(state);
	},
};
