export function keywordEncrypt(t,k){
 k=[...new Set(k.toUpperCase())].join('');
 let a='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 let c=k+[...a].filter(x=>!k.includes(x)).join('');
 return t.toUpperCase().replace(/[A-Z]/g,x=>c[a.indexOf(x)]);
}
export function keywordDecrypt(t,k){
 k=[...new Set(k.toUpperCase())].join('');
 let a='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 let c=k+[...a].filter(x=>!k.includes(x)).join('');
 return t.toUpperCase().replace(/[A-Z]/g,x=>a[c.indexOf(x)]);
}