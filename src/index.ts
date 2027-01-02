/**
 * @packageDocumentation
 *
 * Add FIGlet display typography to a textmode.js sketch.
 *
 * Install {@link FigletPlugin} to add FIGfont loading, selection, drawing, and
 * measurement helpers to the sketch's `Textmodifier`; call those helpers on
 * `t`. Use {@link TextmodeFigFont} when you need to inspect a parsed font, lay
 * out text, or render it without drawing to the canvas.
 *
 * ## Sketch workflow
 *
 * 1. Add {@link FigletPlugin} to the sketch's plugins.
 * 2. Load a `.flf` file with {@link TextmodifierFigletExtensions.loadFigFont}
 *    or parse raw font data with {@link TextmodifierFigletExtensions.parseFigFont}.
 * 3. Select the returned font with {@link TextmodifierFigletExtensions.figFont}.
 * 4. Draw with {@link TextmodifierFigletExtensions.figText}, or measure first
 *    with its width, height, and bounds helpers.
 *
 * {@link FigTextOptions} controls layout, wrapping, direction, and per-cell
 * colors. Use {@link TextmodeFigFont} for reusable FIGfont resources and
 * lower-level planning.
 *
 * @categoryDescription Core workflow
 * Install Figlet and use the sketch methods to load, measure and draw text.
 *
 * @categoryDescription FIGfont resources
 * Inspect a parsed font, its header and individual glyphs.
 *
 * @categoryDescription Layout & rendering
 * Set alignment, direction, wrapping and character layout.
 *
 * @categoryDescription Cell styling
 * Choose colors for each cell using a value or a callback.
 *
 * @showCategories
 */

import './augmentations';

export { FigletPlugin } from './plugin';
export type { TextmodifierFigletExtensions } from './augmentations';
export * from './figfont';

// The classic UMD build exposes legacy aliases. Module imports use named exports.
