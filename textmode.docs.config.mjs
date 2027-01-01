import { defineDocs } from '@textmode/docs';

export default defineDocs({
	typedoc: {
		externalSymbolLinkMappings: {
			'textmode.js': {
				'TextmodePluginContext.defineExtension':
					'https://code.textmode.art/api/textmode.js/namespaces/plugins/interfaces/TextmodePluginContext#defineextension',
			},
		},
		categoryOrder: [
			'Core workflow',
			'FIGfont resources',
			'Layout & rendering',
			'Cell styling',
			'Font loading & selection',
			'Text rendering',
			'Text measurement',
			'Font data',
			'Layout defaults',
			'Rendering & measurement',
			'Resource cleanup',
			'*',
		],
	},
});
