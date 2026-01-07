function build(key){
 key=key.toUpperCase().replace(/J/g,'I');
 let s=new Set(),m=[];
 for(let c of key+"ABCDEFGHIKLMNOPQRSTUVWXYZ")if(!s.has(c)){s.add(c);m.push(c);}
 return m;
}
export function playfairEncrypt(t,k){return process(t,k,1);}
export function playfairDecrypt(t,k){return process(t,k,-1);}
function process(t,k,d){
 let m=build(k);t=t.toUpperCase().replace(/J/g,'I').replace(/[^A-Z]/g,'');
 if(t.length%2)t+='X';let r="";
 for(let i=0;i<t.length;i+=2){
  let a=m.indexOf(t[i]),b=m.indexOf(t[i+1]);
  let r1=Math.floor(a/5),c1=a%5,r2=Math.floor(b/5),c2=b%5;
  if(r1===r2){r+=m[r1*5+(c1+d+5)%5]+m[r2*5+(c2+d+5)%5];}
  else if(c1===c2){r+=m[((r1+d+5)%5)*5+c1]+m[((r2+d+5)%5)*5+c2];}
  else{r+=m[r1*5+c2]+m[r2*5+c1];}
 }
 return r;
}