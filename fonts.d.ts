/* Importing a font file gives its address (see app/fonts.ts). */
declare module "*.woff2" {
  const url: string;
  export default url;
}
