// html-to-image as a module: import { toPng } from '.../html-to-image.esm.js'
import './dist/html-to-image.js';
const h = globalThis.htmlToImage;
export const { toSvg, toCanvas, toPixelData, toPng, toJpeg, toBlob, getFontEmbedCSS } = h;
export default h;
