module.exports = {
  tabWidth: 2,
  printWidth: 100,
  singleQuote: true,
  trailingComma: 'es5',
  bracketSameLine: true,
  tailwindAttributes: ['className'],
  plugins: [require.resolve('prettier-plugin-tailwindcss')],
};
