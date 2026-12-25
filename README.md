# library

The external libraries, fonts, engines and assets used by the apps and games in [jackrosejr/start](https://github.com/jackrosejr/start), kept in one place. Put together for Jack Orville Rose Jr. Each item keeps its own license.

## Use a file

GitHub Pages serves this repository, so every file has a web address:

```
https://jorj1989c.github.io/library/<path>
```

A plain script:

```html
<script src="https://jorj1989c.github.io/library/libraries/three.js/r128/build/three.min.js" crossorigin></script>
```

three.js as a module, with its add-ons:

```html
<script type="importmap">{"imports":{
  "three": "https://jorj1989c.github.io/library/libraries/three.js/r180/build/three.module.min.js",
  "three/addons/": "https://jorj1989c.github.io/library/libraries/three.js/r180/examples/jsm/"
}}</script>
```

A font:

```html
<link rel="stylesheet" href="https://jorj1989c.github.io/library/fonts/bungee/font.css">
```

[See every font](https://jorj1989c.github.io/library/fonts/preview.html).

Addresses on github.com and raw.githubusercontent.com do not work for scripts, because GitHub serves those files as plain text.

## How the apps use it

The apps in jackrosejr/start load `games/shared/libs.js`, which reads `library.json` here. If it answers, the app takes its libraries from this repository. If not, it uses the copy in its own folder. So:

- Don't rename or remove folders under `libraries/`, and keep `library.json`.
- Add a new version in a new folder, beside the old one.
- `libraries/as-bundled/` holds the exact builds some apps need. Don't replace them with an official release.

## What is here

| Name | Type | License | Folder |
| --- | --- | --- | --- |
| three.js | Library | MIT | [`libraries/three.js/`](libraries/three.js/) |
| EZ-Tree | Library | MIT | [`libraries/ez-tree-1.1.0/`](libraries/ez-tree-1.1.0/), [`textures/ez-tree-bark-and-leaves/`](textures/ez-tree-bark-and-leaves/) |
| alphaTab | Library | MPL-2.0 | [`libraries/alphatab-1.9.0/`](libraries/alphatab-1.9.0/) |
| JSZip | Library | MIT or GPL-3.0 | [`libraries/jszip-3.10.1/`](libraries/jszip-3.10.1/) |
| mp4-muxer | Library | MIT | [`libraries/mp4-muxer-5.2.2/`](libraries/mp4-muxer-5.2.2/) |
| docx | Library | MIT | [`libraries/docx-9.21.0/`](libraries/docx-9.21.0/) |
| @tonejs/midi | Library | MIT | [`libraries/tonejs-midi-2.0.28/`](libraries/tonejs-midi-2.0.28/) |
| jsPDF | Library | MIT | [`libraries/jspdf-2.5.1/`](libraries/jspdf-2.5.1/) |
| SheetJS | Library | Apache-2.0 | [`libraries/sheetjs-0.18.5/`](libraries/sheetjs-0.18.5/) |
| chess.js | Library | BSD 2-Clause | [`libraries/chess.js-1.4.0/`](libraries/chess.js-1.4.0/) |
| FFmpeg AAC encoder | Library | LGPL-2.1 (inside an MPL-2.0 package) | [`libraries/mediabunny-aac-encoder-1.66.8/`](libraries/mediabunny-aac-encoder-1.66.8/) |
| lamejs | Library | LGPL-3.0 | [`libraries/lamejs-1.2.1/`](libraries/lamejs-1.2.1/) |
| Mediabunny | Library | MPL-2.0 | [`libraries/mediabunny-1.66.8/`](libraries/mediabunny-1.66.8/) |
| meshoptimizer | Library | MIT | [`libraries/meshoptimizer-1.3.0/`](libraries/meshoptimizer-1.3.0/) |
| N8AO | Library | CC0 1.0 | [`libraries/n8ao-2.1.2/`](libraries/n8ao-2.1.2/) |
| Phaser | Library | MIT | [`libraries/phaser-3.90.0/`](libraries/phaser-3.90.0/) |
| PptxGenJS | Library | MIT | [`libraries/pptxgenjs-4.0.1/`](libraries/pptxgenjs-4.0.1/) |
| three-mesh-bvh | Library | MIT | [`libraries/three-mesh-bvh-0.10.1/`](libraries/three-mesh-bvh-0.10.1/) |
| abcjs | Library | MIT | [`libraries/abcjs-6.7.3/`](libraries/abcjs-6.7.3/) |
| Algebrite | Library | MIT | [`libraries/algebrite-1.4.0/`](libraries/algebrite-1.4.0/) |
| AMD FidelityFX Super Resolution 1 | Library | MIT | [`libraries/amd-fsr1/`](libraries/amd-fsr1/) |
| camera-controls | Library | MIT | [`libraries/camera-controls-3.1.2/`](libraries/camera-controls-3.1.2/) |
| Capacitor | Library | MIT | [`libraries/capacitor-core-9.2.1/`](libraries/capacitor-core-9.2.1/) |
| DjVu.js | Library | GPL-2.0 or later | [`libraries/djvu.js-0.5.4/`](libraries/djvu.js-0.5.4/) |
| DOMPurify | Library | MPL-2.0 or Apache-2.0 | [`libraries/dompurify-3.5.2/`](libraries/dompurify-3.5.2/) |
| flv.js | Library | Apache-2.0 | [`libraries/flv.js-1.6.2/`](libraries/flv.js-1.6.2/) |
| html-to-image | Library | MIT | [`libraries/html-to-image-1.11.11/`](libraries/html-to-image-1.11.11/) |
| html2canvas | Library | MIT | [`libraries/html2canvas-1.4.1/`](libraries/html2canvas-1.4.1/) |
| jsfxr | Library | Unlicense (public domain) | [`libraries/jsfxr-1.4.1/`](libraries/jsfxr-1.4.1/) |
| marked | Library | MIT | [`libraries/marked-18.4.4/`](libraries/marked-18.4.4/) |
| nipplejs | Library | MIT | [`libraries/nipplejs-1.0.4/`](libraries/nipplejs-1.0.4/) |
| p5.brush | Library | MIT | [`libraries/p5.brush-3.3.2/`](libraries/p5.brush-3.3.2/) |
| p5.js | Library | LGPL-2.1 | [`libraries/p5-2.4.0/`](libraries/p5-2.4.0/) |
| Pizzicato.js | Library | MIT | [`libraries/pizzicato-0.6.4/`](libraries/pizzicato-0.6.4/) |
| postprocessing | Library | Zlib | [`libraries/postprocessing-6.39.6/`](libraries/postprocessing-6.39.6/) |
| Socket.IO | Library | MIT | [`libraries/socket.io-client-4.8.4/`](libraries/socket.io-client-4.8.4/) |
| stats-gl | Library | MIT | [`libraries/stats-gl-4.2.3/`](libraries/stats-gl-4.2.3/) |
| three-gpu-pathtracer | Library | MIT | [`libraries/three-gpu-pathtracer-0.0.31/`](libraries/three-gpu-pathtracer-0.0.31/) |
| Tone.js | Library | MIT | [`libraries/tone-15.1.22/`](libraries/tone-15.1.22/) |
| Tuna.js | Library | MIT | [`libraries/tuna-1.1.3/`](libraries/tuna-1.1.3/) |
| Wad | Library | MIT | [`libraries/web-audio-daw-4.13.4/`](libraries/web-audio-daw-4.13.4/) |
| webm-muxer | Library | MIT | [`libraries/webm-muxer-5.1.4/`](libraries/webm-muxer-5.1.4/) |
| ZzFX | Library | MIT | [`libraries/zzfx-1.4.0/`](libraries/zzfx-1.4.0/) |
| Godot Engine | Engine | MIT | [`engines/godot-4.7.2-web/`](engines/godot-4.7.2-web/) |
| Pyodide | Engine | MPL-2.0 | [`engines/pyodide-314.0.8/`](engines/pyodide-314.0.8/) |
| 7-Zip (WebAssembly) | Engine | LGPL | [`engines/emulatorjs/data/compression/`](engines/emulatorjs/data/compression/) |
| EmulatorJS | Engine | GPL-3.0 | [`engines/emulatorjs/`](engines/emulatorjs/) |
| libretro emulator cores | Engine | Mixed; some are non-commercial only (see its notices file) | [`engines/emulatorjs/data/cores/`](engines/emulatorjs/data/cores/) |
| NumPy | Engine | BSD 3-Clause | [`engines/pyodide-with-numpy-scipy/`](engines/pyodide-with-numpy-scipy/) |
| OpenBLAS | Engine | BSD 3-Clause | [`engines/pyodide-with-numpy-scipy/`](engines/pyodide-with-numpy-scipy/) |
| SciPy | Engine | BSD 3-Clause | [`engines/pyodide-with-numpy-scipy/`](engines/pyodide-with-numpy-scipy/) |
| UnRAR (WebAssembly) | Engine | Not stated in the repo | [`engines/emulatorjs/data/compression/`](engines/emulatorjs/data/compression/) |
| Lemo-Opuscar | Style | Code MIT; style documents CC BY-NC 4.0 (non-commercial) | [`styles/`](styles/) |
| Kokoro-82M | Speech | Apache-2.0 | [`speech-code-only/kokoro-js-1.2.0/`](speech-code-only/kokoro-js-1.2.0/) |
| HeadTTS | Speech | MIT | [`speech-code-only/headtts-1.3.0/`](speech-code-only/headtts-1.3.0/) |
| Kitten TTS | Speech | MIT | [`speech-code-only/kitten-tts-webgpu-0.1.1/`](speech-code-only/kitten-tts-webgpu-0.1.1/) |
| Piper TTS | Speech | MIT | [`speech-code-only/piper-tts-web-1.0.5/`](speech-code-only/piper-tts-web-1.0.5/) |
| ambientCG | Texture | CC0 1.0 | [`textures/`](textures/) |
| Poly Haven | Texture | CC0 1.0 | [`textures/`](textures/), [`models/poly-haven/`](models/poly-haven/) |
| TextureCan | Texture | CC0 1.0 | [`textures/ez-tree-bark-and-leaves/charlie-west/`](textures/ez-tree-bark-and-leaves/charlie-west/) |
| Khronos sample car models | 3D model | Car Concept CC BY 4.0; Toy Car CC0 | [`models/cars/`](models/cars/) |
| Adrian Kennard court cards | 3D model | CC0 1.0 | [`models/court-cards/`](models/court-cards/) |
| Cesium Milk Truck model | 3D model | CC BY 4.0 | [`models/cars/`](models/cars/) |
| Godot demo truck models | 3D model | MIT | [`models/cars/`](models/cars/) |
| KayKit vehicle models | 3D model | CC0 1.0 | [`models/cars/`](models/cars/) |
| Kenney car models | 3D model | CC0 1.0; Starter Kit Racing models are MIT | [`models/cars/`](models/cars/) |
| Quaternius car models | 3D model | CC0 1.0 | [`models/cars/`](models/cars/) |
| MakeHuman | People and motion | CC0 1.0 | [`people/`](people/) |
| CMU motion capture | People and motion | Free to use in products; the motion data may not be resold by itself | [`people/ready-to-use-glb/`](people/ready-to-use-glb/), [`people/wanderkith-format/motion.json`](people/wanderkith-format/motion.json) |
| MuldjordKit | Sound | CC BY 4.0; credit Lars Muldjord | [`sound/instruments-chalktab/`](sound/instruments-chalktab/), [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| Salamander Grand Piano | Sound | CC BY 3.0; credit Alexander Holm | [`sound/instruments-chalktab/`](sound/instruments-chalktab/), [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| FreePats | Sound | CC0 1.0 | [`sound/instruments-chalktab/`](sound/instruments-chalktab/), [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| Karoryfer Samples | Sound | CC0 1.0 | [`sound/instruments-chalktab/`](sound/instruments-chalktab/), [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| VSCO 2 CE | Sound | CC0 1.0 | [`sound/instruments-chalktab/`](sound/instruments-chalktab/), [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| GeneralUser GS soundfont | Sound | GeneralUser GS License 2.0 (free for music use) | [`sound/soundfonts/GeneralUser-GS.sf2`](sound/soundfonts/GeneralUser-GS.sf2) |
| Fluid R3 soundfont | Sound | MIT | [`sound/soundfonts/FluidR3Mono_GM.sf3`](sound/soundfonts/FluidR3Mono_GM.sf3) |
| Freesound recordings | Sound | CC0, except rain-light and city, which are CC BY | [`sound/freesound-rain-walk/`](sound/freesound-rain-walk/) |
| Neural Amp Modeler and captures | Sound | MIT | [`sound/neural-amp-modeler/`](sound/neural-amp-modeler/) |
| Sonivox soundfont | Sound | Apache-2.0 | [`sound/soundfonts/`](sound/soundfonts/) |
| TimGM6mb soundfont | Sound | GPL-2.0 | [`sound/soundfonts/TimGM6mb.sf2`](sound/soundfonts/TimGM6mb.sf2) |
| tonejs-instruments | Sound | CC BY 3.0; credit Nicholaus P. Brosowsky | [`sound/instruments-backing-tracks/`](sound/instruments-backing-tracks/) |
| OpenStreetMap | Data | ODbL 1.0; credit OpenStreetMap contributors | [`data/openstreetmap/`](data/openstreetmap/) |
| Copernicus elevation data | Data | Copernicus terms; credit required | [`data/copernicus-and-openstreetmap-nuuk/`](data/copernicus-and-openstreetmap-nuuk/) |
| d3-celestial | Data | BSD 3-Clause | [`data/d3-celestial/`](data/d3-celestial/) |
| King James Bible text | Data | Public domain in most countries | [`data/king-james-bible/`](data/king-james-bible/) |
| pvlib altitude table | Data | BSD 3-Clause | [`data/pvlib-altitude/`](data/pvlib-altitude/) |
| SCOWL/Hunspell US English words | Data | MIT and BSD (dictionary-en) | [`data/hunspell-us-english/`](data/hunspell-us-english/) |
| State of Hawaiʻi elevation bands | Data | Not stated in the repo | [`data/openstreetmap/hawaii-trails/`](data/openstreetmap/hawaii-trails/) |
| US Census county outlines (us-atlas) | Data | ISC (package); Census data is public domain | [`data/us-atlas-counties/`](data/us-atlas-counties/) |
| Webster-style dictionary text | Data | Not stated in the repo | [`data/webster-style-dictionary/`](data/webster-style-dictionary/) |
| Noto Emoji | Font | SIL Open Font License 1.1 | [`fonts/noto-emoji/`](fonts/noto-emoji/) |
| Hershey fonts | Font | Public domain | [`fonts/hershey-single-stroke/`](fonts/hershey-single-stroke/) |

There are also 168 font families in [`fonts/`](fonts), each with its license.

## Good to know

- Libraries are the browser builds from npm, at the version the apps use where they name one. Textures are 512 pixels wide (skies up to 2,048). Fonts have Latin letters in regular, bold and the weights the apps use.
- Credit is required for the CC BY sounds and models, OpenStreetMap and Copernicus. GPL and non-commercial items limit how you can share a product that includes them.
- p5.js asks a CDN once for translated error messages and works without them. The Ammo, Rapier and Jolt physics add-ons and the VR controller models for three.js load their engine from a CDN.
