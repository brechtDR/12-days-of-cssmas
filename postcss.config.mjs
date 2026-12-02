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
