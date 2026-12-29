(()=>{const u=window.__bin;let s="";const n=32768;for(let i=0;i<u.length;i+=n)s+=String.fromCharCode.apply(null,u.subarray(i,i+n));return btoa(s)})()
