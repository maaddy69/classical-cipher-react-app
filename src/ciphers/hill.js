export function hillEncrypt(text,key){
 const k=key.split(' ').map(Number);
 text=text.toUpperCase().replace(/[^A-Z]/g,'');
 if(text.length%2)text+='X';let r="";
 for(let i=0;i<text.length;i+=2){
  let a=text.charCodeAt(i)-65,b=text.charCodeAt(i+1)-65;
  r+=String.fromCharCode(((k[0]*a+k[1]*b)%26)+65,((k[2]*a+k[3]*b)%26)+65);
 }
 return r;
}