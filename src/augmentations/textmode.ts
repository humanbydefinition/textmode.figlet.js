/**
 * TypeScript augmentation for `textmode.figlet.js`.
 */
import type { FigTextAlign, FigTextBaseline, FigTextOptions, TextmodeFigFont } from '../figfont';
import type {} from 'textmode.js/addon';

/**
 * FIGlet methods added to the `textmode.js` `Textmodifier` API when
 * {@link FigletPlugin} is installed. Call these methods on the sketch
 * instance, for example `t.figText('HI', 0, 0)`.
 *
 * @category Core workflow
 *
 * @categoryDescription Font loading & selection
 * Load a file or parse its contents, then select the active font.
 *
 * @categoryDescription Text rendering
 * Position text relative to the drawing coordinates and draw it.
 *
 * @categoryDescription Text measurement
 * Measure the grid space text needs before drawing it.
 *
 * @showCategories
 */
export interface TextmodifierFigletExtensions {
	/**
	 * Load a FIGfont from a `.flf` file URL or path.
	 *
	 * @param source - The `.flf` file source.
	 * @returns A parsed FIGlet font instance.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/loadFigFont/sketch.js}
	 *
	 * @category Font loading & selection
	 */
	loadFigFont(source: string | URL): Promise<TextmodeFigFont>;

	/**
	 * Parse a FIGfont from raw `.flf` contents into a reusable font instance.
	 *
	 * @param name - Human-readable font name.
	 * @param data - Raw `.flf` file contents.
	 * @returns A parsed FIGlet font instance.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/parseFigFont/sketch.js}
	 *
	 * @category Font loading & selection
	 */
	parseFigFont(name: string, data: string): TextmodeFigFont;

	/**
	 * Get the active FIGlet font used by `figText()`.
	 *
	 * Loading or parsing a font leaves the current selection unchanged.
	 * Call `t.figFont(font)` to select the font for this sketch.
	 * Disposing a font created by this sketch clears its selection if active.
	 *
	 * @returns The active FIGlet font, or `undefined` if no font is selected.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figFont/sketch.js}
	 *
	 * @category Font loading & selection
	 */
	figFont(): TextmodeFigFont | undefined;

	/**
	 * Set the active FIGlet font used by `figText()`.
	 *
	 * @param font - The FIGlet font to use for subsequent text rendering.
	 *
	 * @category Font loading & selection
	 */
	figFont(font: TextmodeFigFont): void;

	/**
	 * Draw a FIGlet string onto the current textmode grid using the active font.
	 *
	 * Layout, wrapping, direction, and per-cell colors come from
	 * {@link FigTextOptions}; color callbacks receive a {@link FigTextCellContext}.
	 *
	 * @param text - The text to render.
	 * @param col - Target column in grid space.
	 * @param row - Target row in grid space.
	 * @param options - Optional layout overrides.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figText/sketch.js}
	 *
	 * @category Text rendering
	 */
	figText(text: string, col: number, row: number, options?: FigTextOptions): void;

	/**
	 * Measure the rendered width of a FIGlet string in grid cells before drawing it.
	 *
	 * @param text - The text to measure.
	 * @param options - Optional layout overrides.
	 * @returns Width in grid cells.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figTextWidth/sketch.js}
	 *
	 * @category Text measurement
	 */
	figTextWidth(text: string, options?: FigTextOptions): number;

	/**
	 * Measure the rendered height of a FIGlet string in grid cells before drawing it.
	 *
	 * @param text - The text to measure.
	 * @param options - Optional layout overrides.
	 * @returns Height in grid cells.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figTextHeight/sketch.js}
	 *
	 * @category Text measurement
	 */
	figTextHeight(text: string, options?: FigTextOptions): number;

	/**
	 * Measure the rendered bounds of a FIGlet string in grid cells before drawing it.
	 *
	 * @param text - The text to measure.
	 * @param options - Optional layout overrides.
	 * @returns Width and height in grid cells.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figTextBounds/sketch.js}
	 *
	 * @category Text measurement
	 */
	figTextBounds(text: string, options?: FigTextOptions): { cols: number; rows: number };

	/**
	 * Get the current horizontal FIGlet text alignment.
	 *
	 * @returns The current alignment mode.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figTextAlign/sketch.js}
	 *
	 * @category Text rendering
	 */
	figTextAlign(): FigTextAlign;

	/**
	 * Set the horizontal FIGlet text alignment used by subsequent `figText()` calls.
	 *
	 * @param align - Alignment mode for subsequent `figText()` calls.
	 *
	 * @category Text rendering
	 */
	figTextAlign(align: FigTextAlign): void;

	/**
	 * Get the current vertical FIGlet text baseline mode.
	 *
	 * @returns The current baseline mode.
	 *
	 * @example
	 * {@includeCode ../../examples/Textmodifier/figTextBaseline/sketch.js}
	 *
	 * @category Text rendering
	 */
	figTextBaseline(): FigTextBaseline;

	/**
	 * Set the vertical FIGlet text baseline mode used by subsequent `figText()` calls.
	 *
	 * @param baseline - Baseline mode for subsequent `figText()` calls.
	 *
	 * @category Text rendering
	 */
	figTextBaseline(baseline: FigTextBaseline): void;
}

declare module 'textmode.js/addon' {
	interface TextmodifierExtensions extends TextmodifierFigletExtensions {}
}
