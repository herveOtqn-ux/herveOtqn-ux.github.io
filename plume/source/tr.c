#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
#define B 21
static float w[1<<B],g[1<<B];
static inline uint32_t ci(uint32_t h,uint32_t c){return ((h^(c*0x9E3779B1u))*0x85EBCA6Bu)>>(32-B);}
int main(){FILE*f=fopen("train.bin","rb");fseek(f,0,2);long n=ftell(f);rewind(f);uint8_t*d=malloc(n);fread(d,1,n,f);
 long cap=1<<22,m=0;long*o=malloc(cap*sizeof(long));for(long p=0;p<n;){o[m++]=p;p+=4+4*d[p+3];}
 fprintf(stderr,"%ld ex\n",m);uint32_t r=1;
 for(int ep=0;ep<5;ep++){float lr=0.12f/(1+ep*.6f);double ls=0;long ok=0;
  for(long i=m-1;i>0;i--){r=r*1664525u+1013904223u;long j=r%(i+1);long t=o[i];o[i]=o[j];o[j]=t;}
  for(long i=0;i<m;i++){uint8_t*e=d+o[i];int y=e[1],K=e[2],F=e[3];uint32_t h[40];int nf=0;for(int k=0;k<F;k++){uint32_t x;memcpy(&x,e+4+4*k,4);r=r*1664525u+1013904223u;if((r>>24)<30)continue;h[nf++]=x;}
   float z[8],mx=-1e9;for(int c=0;c<K;c++){z[c]=0;for(int k=0;k<nf;k++)z[c]+=w[ci(h[k],c)];if(z[c]>mx)mx=z[c];}
   float s=0;int b=0;for(int c=0;c<K;c++){if(z[c]>z[b])b=c;}for(int c=0;c<K;c++){z[c]=expf(z[c]-mx);s+=z[c];}
   ok+=b==y;ls-=log(z[y]/s+1e-9);
   for(int c=0;c<K;c++){float gr=z[c]/s-(c==y);if(fabsf(gr)<1e-4)continue;for(int k=0;k<nf;k++){uint32_t q=ci(h[k],c);g[q]+=gr*gr;float st=lr/sqrtf(g[q]+1e-6f);w[q]-=st*gr;float l=st*3e-4f;w[q]=w[q]>l?w[q]-l:w[q]<-l?w[q]+l:0;}}}
  fprintf(stderr,"ep%d loss %.4f acc %.4f\n",ep,ls/m,(double)ok/m);}
 int8_t*q=malloc(1<<B);long nz=0;for(int i=0;i<1<<B;i++){float x=roundf(w[i]*16);if(fabsf(w[i])<0.07)x=0;if(x>127)x=127;if(x<-127)x=-127;q[i]=x;nz+=x!=0;}
 fprintf(stderr,"nz %ld\n",nz);fwrite(q,1,1<<B,fopen("wei.bin","wb"));}
