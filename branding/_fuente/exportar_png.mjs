import sharp from '../../node_modules/sharp/lib/index.js';
import {readdirSync,mkdirSync} from 'fs'; import {join} from 'path';
const S='../02-logo/svg',O='../02-logo/png';
for(const d of readdirSync(S)){ if(d.startsWith('09')) continue; mkdirSync(join(O,d),{recursive:true});
  for(const f of readdirSync(join(S,d))){ if(f.includes('adaptable')) continue; const src=join(S,d,f),b=f.replace('.svg','');
    const go=(w,n)=>sharp(src,{density:600,limitInputPixels:false}).resize({width:w}).png({compressionLevel:9}).toFile(join(O,d,n));
    if(d.startsWith('07')) for(const w of [16,32,48,180,192,512]) await go(w,`${b}-${w}.png`);
    else if(d.startsWith('06')) await go(1024,b+'.png'); else await go(/simbolo|sello/.test(b)?1200:2400,b+'.png'); } }
