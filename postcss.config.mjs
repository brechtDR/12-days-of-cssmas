import postcssImport from 'postcss-import';
import cssnano from 'cssnano';

export default (ctx) => ({
  plugins: [
    postcssImport(),
    ...(ctx.env === 'production'
      ? [
          cssnano({
            preset: [
              'default',
              {
                // Preserve modern CSS math functions (sibling-index, mod, abs, cos, sin),
                // percentage zeros in animation-range/oklch/shape, nested selectors,
                // intentional custom-property fallback overrides (e.g. Day 4 @function),
                // and scroll/trigger animation longhand properties.
                calc: false,
                convertValues: false,
                discardDuplicates: false,
                mergeLonghand: false,
                mergeRules: false,
              },
            ],
          }),
        ]
      : []),
  ],
});
