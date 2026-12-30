/* AXIOM 3D — shared GLSL: noise, sky gradient, fog */
export const NOISE = /* glsl */`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
uniform highp sampler3D uN3;
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN3,(i+f+.5)/64.).r;}
float vnoise2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN3,vec3((i+f+.5)/64.,.5078125)).r;}
/* a power that can never be NaN, and a normal that can never be 0/0: one bad pixel would spread through the glow as a dark square */
float spow(float x,float y){return pow(max(x,1e-5),y);}
vec3 snorm(vec3 v,vec3 d){float l=dot(v,v);return l>1e-20?v*inversesqrt(l):d;}
float fbm(vec3 p,int o){float a=.5,s=0.,n=0.;for(int i=0;i<8;i++){if(i>=o)break;s+=a*vnoise(p);n+=a;p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s/n;}
float ridged(vec3 p,int o){float a=.5,s=0.,n=0.;for(int i=0;i<8;i++){if(i>=o)break;float v=1.-abs(vnoise(p)*2.-1.);s+=a*v*v;n+=a;p=p*2.1+vec3(3.1,1.2,7.7);a*=.5;}return s/n;}
`;
/* one sky for everything: the dome, the fog and the clouds read the same colours, so far things melt into the sky */
export const SKY = /* glsl */`
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uSkyFloor,uGlowCol,uGlowDir,uCam;uniform float uTime,uFogD,uFogH,uFogA;
vec3 skyGrad(vec3 d){float y=d.y;
  vec3 c=mix(uSkyMid,uSkyTop,smoothstep(.08,.62,y));
  c=mix(uSkyLow,c,smoothstep(-.10,.26,y));
  c=mix(uSkyFloor,c,smoothstep(-.55,-.06,y));
  float g=max(dot(d,uGlowDir),0.);c+=uGlowCol*(spow(g,6.)*.35+spow(g,28.)*.5);
  return c;}
/* distance fog + a sea of mist that gets thicker below uFogH */
vec3 applyFog(vec3 col,vec3 wp){vec3 v=wp-uCam;float d=max(length(v),1e-3);vec3 dir=v/d;
  float f=1.-exp(-d*uFogD);
  float h=1.-smoothstep(uFogH-26.,uFogH+6.,wp.y);f=max(f,h*uFogA*(1.-exp(-d*uFogD*3.2)));
  vec3 fc=skyGrad(normalize(vec3(dir.x,max(dir.y,-.03)*.6+.02,dir.z)));
  return mix(col,fc,clamp(f,0.,1.));}
`;
export const VERT_WORLD = /* glsl */`
out vec3 vW;out vec2 vUv;out vec4 vC;in vec4 color;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vUv=uv;vC=color;gl_Position=projectionMatrix*viewMatrix*w;}`;
