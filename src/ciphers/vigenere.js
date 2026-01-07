export function vigenereEncrypt(text,key){
 key=key.toUpperCase();let r="",j=0;
 for(let c of text.toUpperCase()){
  if(c>='A'&&c<='Z'){r+=String.fromCharCode(((c.charCodeAt(0)-65+(key[j++%key.length].charCodeAt(0)-65))%26)+65);}
 }
 return r;
}
export function vigenereDecrypt(text,key){
 key=key.toUpperCase();let r="",j=0;
 for(let c of text.toUpperCase()){
  if(c>='A'&&c<='Z'){r+=String.fromCharCode(((c.charCodeAt(0)-65-(key[j++%key.length].charCodeAt(0)-65)+26)%26)+65);}
 }
 return r;
}