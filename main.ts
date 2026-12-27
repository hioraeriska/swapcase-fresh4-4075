import fs from 'node:fs';
const [n]=fs.readdirSync('/input');
fs.writeFileSync('/output/'+n.slice(0,-2)+'out',fs.readFileSync('/input/'+n).map(c=>((c|32)-97>>>0)<26?c^32:c))