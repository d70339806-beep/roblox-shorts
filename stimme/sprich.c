/* Kleine Huelle um SVOX Pico: Text von argv[3], PCM (16 kHz, mono, s16) auf stdout */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "picoapi.h"
#include "picoapid.h"
#define MEM 2500000
#define CK(x) do{int r_=(x);if(r_){fprintf(stderr,"Pico-Fehler %d: %s\n",r_,#x);return 1;}}while(0)
int main(int c,char**v){if(c<4)return 2;pico_System s=0;pico_Resource a=0,b=0;pico_Engine e=0;char an[64],bn[64];void*m=malloc(MEM);
CK(pico_initialize(m,MEM,&s));CK(pico_loadResource(s,(pico_Char*)v[1],&a));CK(pico_loadResource(s,(pico_Char*)v[2],&b));
CK(pico_getResourceName(s,a,an));CK(pico_getResourceName(s,b,bn));CK(pico_createVoiceDefinition(s,(pico_Char*)"V"));
CK(pico_addResourceToVoiceDefinition(s,(pico_Char*)"V",(pico_Char*)an));CK(pico_addResourceToVoiceDefinition(s,(pico_Char*)"V",(pico_Char*)bn));CK(pico_newEngine(s,(pico_Char*)"V",&e));
pico_Char*t=(pico_Char*)v[3];int n=strlen(v[3])+1;while(n>0){pico_Int16 st=0,g=0,ty=0;CK(pico_putTextUtf8(e,t,n>30000?30000:n,&st));n-=st;t+=st;int r;do{char o[256];r=pico_getData(e,o,128,&g,&ty);if(g>0)fwrite(o,1,g,stdout);if(r!=PICO_STEP_BUSY&&r!=PICO_STEP_IDLE)return 1;}while(r==PICO_STEP_BUSY);}
return 0;}
