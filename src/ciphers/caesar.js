export const caesarEncrypt = (t,s)=>t.toUpperCase().replace(/[A-Z]/g,c=>String.fromCharCode(((c.charCodeAt(0)-65+s)%26)+65));
export const caesarDecrypt = (t,s)=>caesarEncrypt(t,26-s);