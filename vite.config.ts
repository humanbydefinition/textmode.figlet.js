import { defineTextmodeLibrary } from '@textmode/build';

const globalName = 'TextmodeFiglet';
const legacyGlobals = [
	'FigletPlugin',
	'TextmodeFigFont',
	'FigFontParser',
	'FigLayoutEngine',
	'FigSmushRules',
	'FIGFONT_REQUIRED_CODEPOINTS',
];

export default defineTextmodeLibrary({
	globalName,
	plugins: [
		{
			name: 'textmode-figlet-umd-globals',
			outputOptions(output) {
				if (output.format !== 'umd') return;

				// Match the UMD wrapper's browser branch before installing legacy aliases.
				return {
					...output,
					footer: `
		(function () {
			if (typeof window === 'undefined' ||
				(typeof exports === 'object' && typeof module !== 'undefined') ||
				(typeof define === 'function' && define.amd)) return;

			for (const name of ${JSON.stringify(legacyGlobals)}) {
				if (!(name in window)) window[name] = window.${globalName}[name];
			}
		})();
					`,
				};
			},
		},
	],
});
