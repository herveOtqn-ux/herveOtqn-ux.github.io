/* Décompression (sans dépendance) */
function inflate(src,size){
  const out=new Uint8Array(size);let o=0,p=2,bb=0,bn=0;
  const bits=n=>{while(bn<n){bb|=src[p++]<<bn;bn+=8}const v=bb&((1<<n)-1);bb>>>=n;bn-=n;return v};
  const tab=L=>{let mx=0;for(const l of L)if(l>mx)mx=l;const c=new Uint16Array(17),nx=new Uint16Array(17);for(const l of L)c[l]++;c[0]=0;let code=0;for(let b=1;b<=mx;b++){code=(code+c[b-1])<<1;nx[b]=code}const t=new Uint32Array(1<<mx);for(let i=0;i<L.length;i++){const l=L[i];if(!l)continue;let k=nx[l]++,r=0;for(let j=0;j<l;j++){r=r<<1|k&1;k>>=1}for(let j=r;j<1<<mx;j+=1<<l)t[j]=i<<4|l}return{t,m:mx}};
  const sym=h=>{while(bn<h.m){bb|=(src[p++]||0)<<bn;bn+=8}const e=h.t[bb&((1<<h.m)-1)],l=e&15;bb>>>=l;bn-=l;return e>>4};
  const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  let fin;do{fin=bits(1);const ty=bits(2);let l,d;
    if(ty===0){p-=bn>>3;bb=0;bn=0;const n=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+n),o);o+=n;p+=n;continue}
    if(ty===1){const a=new Uint8Array(288);a.fill(8,0,144);a.fill(9,144,256);a.fill(7,256,280);a.fill(8,280);l=tab(a);d=tab(new Uint8Array(30).fill(5))}
    else{const hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,c=new Uint8Array(19);for(let i=0;i<hc;i++)c[OR[i]]=bits(3);const h=tab(c),a=new Uint8Array(hl+hd);for(let i=0;i<hl+hd;){const s=sym(h);if(s<16)a[i++]=s;else{let v=0,n;if(s===16){v=a[i-1];n=3+bits(2)}else n=s===17?3+bits(3):11+bits(7);while(n--)a[i++]=v}}l=tab(a.subarray(0,hl));d=tab(a.subarray(hl))}
    for(;;){const s=sym(l);if(s<256)out[o++]=s;else if(s===256)break;else{let n=LB[s-257]+bits(LX[s-257]);const q=sym(d);let f=o-DB[q]-bits(DX[q]);while(n--)out[o++]=out[f++]}}
  }while(!fin);return out;
}
