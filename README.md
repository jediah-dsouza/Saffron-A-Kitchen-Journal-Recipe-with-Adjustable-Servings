# Saffron — A-Kitchen-Journal-Recipe-with-Adjustable-Servings

A small, dependency-free recipe page with a keyboard-friendly serving stepper. Ingredient amounts scale from a two-serving base recipe and the new yield is announced to screen readers.

## Run locally

Requires Node.js 18 or later. From this directory, run:

```sh
node server.mjs
```

Then open `http://localhost:3000`. No package install is needed. Run `npm run build` to assemble the publishable static site in `dist/`, and `npm test` to check quantity scaling and serving controls.

## Keyboard and screen-reader use

Start at the visually revealed skip link, then tab through the wordmark and serving controls in visual order. The minus and plus buttons change the yield by one; they communicate when a limit has been reached without dropping keyboard focus. Use the skip link to jump directly to the recipe workspace. The ingredient list uses standard list semantics, the method is an ordered list, and a polite status message confirms every serving change (for example, “Recipe now makes 3 servings. Ingredient quantities have been updated.”). Updated amounts are ordinary readable text in their ingredient rows. Focus rings remain visible, and motion is reduced when the operating system requests it.

## Narrow-screen layout

At narrow widths, including 320px, the ingredients and method deliberately stay side by side inside one compact two-column recipe workspace rather than stacking into two distant full-width sections. Ingredient names wrap within their own column, amounts remain short, and method copy uses a compact type scale; both columns share the page's single vertical scroll. There are no nested scroll panes or horizontally scrolling ingredient rows, so you can follow quantities and instructions in parallel without repeatedly scrolling back and forth between separate sections. The recipe workspace and its text columns use `minmax(0, …)` sizing, a reduced gutter, and wrapping labels to fit the viewport instead of introducing horizontal page overflow.
