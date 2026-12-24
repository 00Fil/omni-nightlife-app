import{r as U}from"./Plus.es-D1m2oeR8.js";const ot={aura:"Aura",waves:"Onde",liquid:"Liquido",mesh:"Maglia",beams:"Fasci",eclipse:"Eclissi"},nt={smooth:"Liscia",reeded:"Cannettato",rings:"Anelli",tiles:"Tessere",sand:"Sabbia"},at={super:"Supercerchio",flower:"Fiore",clover:"Quadrifoglio",drop:"Goccia",arch:"Arco",wave:"Onda"},he={anybody:{label:"Anybody",family:"Anybody Variable",widths:[50,150],weights:[100,900]},archivo:{label:"Archivo",family:"Archivo Variable",widths:[62,125],weights:[100,900]},unbounded:{label:"Unbounded",family:"Unbounded Variable",widths:null,weights:[200,900]},syne:{label:"Syne",family:"Syne Variable",widths:null,weights:[400,800]},bricolage:{label:"Bricolage",family:"Bricolage Grotesque Variable",widths:[75,100],weights:[200,800]},martian:{label:"Martian Mono",family:"Martian Mono Variable",widths:[75,112],weights:[100,800]},fraunces:{label:"Fraunces",family:"Fraunces Variable",widths:null,weights:[100,900]},bodoni:{label:"Bodoni",family:"Bodoni Moda Variable",widths:null,weights:[400,900]}},G={ground:"#04060f",lights:["#1536ff","#2f7dff","#9fd4ff","#6b4dff"],flow:"aura",scale:50,soft:60,speed:35,seed:12,texture:"smooth",relief:50,pitch:40,grain:45,shape:"super",bend:46,glass:55,face:"anybody",weight:800,width:118,upper:!1,tracking:-3},Fe={notte:{name:"Blu notte",look:G},eclissi:{name:"Eclissi",look:{...G,ground:"#060606",lights:["#ff5a1f","#ffb27a","#fff3e4"],flow:"eclipse",scale:54,soft:46,speed:28,seed:4,texture:"sand",relief:34,pitch:10,grain:46,bend:0,face:"archivo",weight:300,width:125,tracking:-4}},velluto:{name:"Velluto",look:{...G,ground:"#12040a",lights:["#6d0a28","#d3204c","#ff9a86","#3a0518"],flow:"waves",scale:38,soft:72,speed:26,seed:31,texture:"reeded",relief:58,pitch:46,grain:38,shape:"arch",bend:60,face:"fraunces",weight:360,width:100,tracking:-3}},acido:{name:"Acido",look:{...G,ground:"#050a06",lights:["#0c6b4a","#49e07a","#c8ff2e"],flow:"waves",scale:58,soft:74,speed:44,seed:17,texture:"tiles",relief:92,pitch:22,grain:14,shape:"flower",bend:42,face:"unbounded",weight:800,width:100,tracking:-5}},laser:{name:"Laser",look:{...G,ground:"#020309",lights:["#00d8ff","#2456ff","#ff3fd0"],flow:"beams",scale:52,soft:34,speed:48,seed:9,texture:"smooth",grain:50,shape:"super",bend:78,face:"martian",weight:700,width:112,upper:!0,tracking:-6}},cromo:{name:"Cromo",look:{...G,ground:"#0b0c0e",lights:["#4a525c","#8d97a3","#eef2f6","#2a3038"],flow:"waves",scale:64,soft:66,speed:34,seed:21,texture:"reeded",relief:74,pitch:72,grain:30,shape:"drop",bend:50,face:"archivo",weight:850,width:68,upper:!0,tracking:-2}},orchidea:{name:"Orchidea",look:{...G,ground:"#0c0418",lights:["#9d3dff","#ff62c4","#4d29ff","#ffc4ee"],flow:"mesh",scale:48,soft:66,speed:34,seed:55,texture:"rings",relief:44,pitch:52,grain:44,shape:"clover",bend:48,face:"syne",weight:800,width:100,tracking:-4}},polvere:{name:"Polvere",look:{...G,ground:"#0a0908",lights:["#e8dccb","#b0532a","#35507a","#e59a5c"],flow:"aura",scale:62,soft:52,speed:26,seed:41,texture:"sand",relief:88,pitch:34,grain:60,shape:"wave",bend:40,face:"anybody",weight:640,width:72,upper:!0,tracking:-1}},alba:{name:"Alba",look:{...G,ground:"#fbeee4",lights:["#ff8a63","#ffc79e","#c9b3ff","#ffe9c9"],flow:"mesh",scale:46,soft:78,speed:24,seed:64,texture:"smooth",grain:52,shape:"super",bend:34,glass:70,face:"bricolage",weight:700,width:100,tracking:-4}},ghiaccio:{name:"Ghiaccio",look:{...G,ground:"#edf2f8",lights:["#a9c8f2","#7fa6ff","#ffffff","#d3cbff"],flow:"aura",scale:58,soft:70,speed:22,seed:18,texture:"reeded",relief:46,pitch:38,grain:24,shape:"super",bend:58,glass:74,face:"bodoni",weight:480,width:100,tracking:-2}}},it=Fe.notte.look,pe=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,ke=t=>t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055,ge=t=>{const o=parseInt(t.slice(1),16);return[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255]},Se=t=>"#"+t.map(o=>Math.round(Math.min(1,Math.max(0,o))*255).toString(16).padStart(2,"0")).join("");function H(t){const[o,n,e]=ge(t).map(pe),i=Math.cbrt(.4122214708*o+.5363325363*n+.0514459929*e),a=Math.cbrt(.2119034982*o+.6806995451*n+.1073969566*e),s=Math.cbrt(.0883024619*o+.2817188376*n+.6299787005*e);return[.2104542553*i+.793617785*a-.0040720468*s,1.9779984951*i-2.428592205*a+.4505937099*s,.0259040371*i+.7827717662*a-.808675766*s]}function ze([t,o,n]){const e=(t+.3963377774*o+.2158037573*n)**3,i=(t-.1055613458*o-.0638541728*n)**3,a=(t-.0894841775*o-1.291485548*n)**3;return[4.0767416621*e-3.3077115913*i+.2309699292*a,-1.2684380046*e+2.6097574011*i-.3413193965*a,-.0041960863*e-.7034186147*i+1.707614701*a]}const qe=t=>ze(t).map(o=>Math.min(1,ke(Math.max(0,o)))),Ge=t=>Se(qe(t)),se=(t,o,n)=>{const e=H(t),i=H(o);return Ge([e[0]+(i[0]-e[0])*n,e[1]+(i[1]-e[1])*n,e[2]+(i[2]-e[2])*n])},ce=t=>{const[o,n,e]=ge(t).map(pe);return .2126*o+.7152*n+.0722*e};function j(t,o){const[n,e]=[ce(t),ce(o)].sort((i,a)=>a-i);return(n+.05)/(e+.05)}const X="#ffffff",J="#08080a",ee=t=>j(X,t)>=j(J,t)?X:J;function Ue(t,o=5.2){const n=ee(t.ground);return t.lights.map(e=>{if(j(n,e)>=o)return e;let i=0,a=1;for(let s=0;s<12;s++){const r=(i+a)/2;j(n,se(t.ground,e,r))>=o?i=r:a=r}return se(t.ground,e,i)})}function rt(t,o=!1){const n=o?Ue(t):t.lights,e=[[50,34,78,56],[18,70,70,52],[84,74,66,50],[30,12,54,42],[74,24,50,40]];return n.map((i,a)=>{const[s,r,f,g]=e[a];return`radial-gradient(${f}% ${g}% at ${s}% ${r}%, ${i}${a?"b8":"e6"} 0%, ${i}00 100%)`}).reverse().join(", ")}const le=120,Y=(t,o,n)=>1/(Math.abs(t)**n+Math.abs(o)**n)**(1/n),xe=t=>2+(t/100)**1.7*14;function ve(t,o,n=0){const e=o/100,i=xe(o),a=[];for(let l=0;l<le;l++){const c=l/le*Math.PI*2-Math.PI/2,m=p=>p<0?-1:1;let u=Math.cos(c),h=Math.sin(c);if(t==="super"||t==="arch"){const p=t==="arch"?h<0?2.1:4+e*14:i;u=m(u)*Math.abs(u)**(2/p),h=m(h)*Math.abs(h)**(2/p),t==="arch"&&h<0&&(u=m(u)*Math.abs(Math.cos(c))**(2/2.1))}else{let p=1;t==="flower"&&(p=1-(.04+e*.2)*(1-Math.abs(Math.cos(4*c+n/2))**.7)),t==="clover"&&(p=Y(u,h,3.2)*(1-(.06+e*.3)*(.5+.5*Math.cos(4*c)))),t==="wave"&&(p=Y(u,h,6)*(1-(.012+e*.05)*(.5-.5*Math.cos(24*c+n)))),t==="drop"&&(p=Y(u,h,2.6)*(1-(.03+e*.14)*(.5+.24*Math.cos(2*c+.7+n)+.17*Math.cos(3*c-1.1-n*.7)+.09*Math.cos(5*c+2.3+n*1.3)))),u*=p,h*=p}a.push([u,h])}const s=a.map(([l])=>l),r=a.map(([,l])=>l),[f,g]=[Math.min(...s),Math.max(...s)],[w,y]=[Math.min(...r),Math.max(...r)];return a.map(([l,c])=>[(l-f)/(g-f),(c-w)/(y-w)])}const K=t=>Math.round(t*1e3)/10,st=(t,o,n=0)=>`polygon(${ve(t,o,n).map(([e,i])=>`${K(e)}% ${K(i)}%`).join(",")})`,ct=(t,o,n=0)=>`M${ve(t,o,n).map(([e,i])=>`${K(e)} ${K(i)}`).join("L")}Z`,Pe=`#version 300 es
in vec2 at;
void main(){ gl_Position = vec4(at, 0., 1.); }`,be=`
float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 grad(vec2 c, float t){
  float a = hash(c + seed) * 6.2831853 + t * (.5 + hash(c * 1.7 + 3.1));
  return vec2(cos(a), sin(a));
}
float noise(vec2 p, float t){
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(
    mix(dot(grad(i, t), f), dot(grad(i + vec2(1, 0), t), f - vec2(1, 0)), u.x),
    mix(dot(grad(i + vec2(0, 1), t), f - vec2(0, 1)), dot(grad(i + vec2(1), t), f - vec2(1)), u.x),
    u.y);
}`,Ie=t=>`#version 300 es
precision highp float;
out vec4 color;
uniform vec2 uSize;
uniform vec2 uWide;
uniform vec2 uCore;
uniform vec2 uAt;
uniform vec3 uGround;
uniform vec3 uLight[5];
uniform vec3 uShape;
uniform float uTime;
float seed;
${be}
float fbm(vec2 p, float t){
  float v = .62 * noise(p, t);
  p = mat2(.8, .6, -.6, .8) * p * 2.03 + 4.1;
  v += .3 * noise(p, t * 1.2);
  p = mat2(.8, .6, -.6, .8) * p * 2.03 + 4.1;
  return v + .14 * noise(p, t * 1.4);
}
vec3 ramp(float x, float soft){
  float w = mix(.1, .78, soft);
  x = clamp(x, 0., 1.) * 5.;
  vec3 c = uGround;
  for (int i = 0; i < 5; i++) c = mix(c, uLight[i], smoothstep(float(i) + .5 - w, float(i) + .5 + w, x));
  return c;
}
vec3 flow(vec2 p, float t, float scale, float soft){
${t}
}
void main(){
  seed = uShape.z;
    vec3 c = flow((gl_FragCoord.xy / uSize * 2. - 1.) * uWide - uAt, uTime, uShape.x, uShape.y);
  color = vec4(c.x, c.yz + .5, 1.);
}`,De={aura:`
  vec2 q = p * mix(1.5, .75, scale);
  q += .34 * vec2(noise(q * 1.15, t), noise(q * 1.15 + 19., t * .9));
  vec3 c = uGround;
  for (int i = 4; i >= 0; i--) {
    float f = float(i);
    float a = t * (.17 + .045 * f) + f * 2.399 + seed;
    vec2 m = vec2(sin(a), cos(a * 1.23 + f)) * uCore * vec2(.62, .66) * mix(1.4, .75, scale);
    float d = length(q - m) / (mix(.26, .66, soft) * (1.12 - .1 * f));
    c = mix(c, uLight[i], exp(-d * d * 1.25) * .94);
  }
  return c;`,waves:`
  vec2 q = p * mix(2.7, .85, scale);
  float n = noise(q * .6 + vec2(0., t * .04), t) * 1.25 + .4 * noise(q * 1.35 + 8., t * 1.1);
  float y = q.y * 1.15 + q.x * .42 * sin(seed) + n;
  vec3 c = ramp(.5 + .5 * sin(y * 2.3 + t * .3), soft);
  float fold = sin(y * 4.6 + n * 3.2 + t * .22);
  c.x += fold * mix(.1, .035, soft) * smoothstep(.05, .5, abs(c.x - uGround.x) + .1);
  return c;`,liquid:`
  vec2 q = p * mix(2.5, .75, scale);
  vec2 a = vec2(fbm(q, t), fbm(q + 5.2, t * .9));
  vec2 b = vec2(fbm(q + 2.7 * a + 1.7, t * .8), fbm(q + 2.7 * a + 9.2, t * .7));
  float v = fbm(q + 2.9 * b, t);
  vec3 c = ramp(v * 1.35 + .5, soft);
  c = mix(c, uLight[0], clamp(dot(a, a) * 1.9, 0., .5));
  c.x += b.y * .16;
  return c;`,mesh:`
  vec2 q = p / uCore * mix(1.7, .72, scale);
  q += .3 * vec2(noise(q * 1.2 + 3., t), noise(q * 1.2 + 11., t));
  float k = mix(3.4, 1.15, soft);
  vec3 c = vec3(0.);
  float w = 0.;
  for (int i = 0; i < 6; i++) {
    float f = float(i);
    vec2 m = .95 * vec2(sin(t * (.11 + .03 * f) + f * 2.1 + seed), cos(t * (.13 + .02 * f) + f * 1.7 + seed * 1.3));
    float g = pow(dot(q - m, q - m) + .015, -k);
    c += g * (i < 5 ? uLight[min(i, 4)] : uGround);
    w += g;
  }
  return c / w;`,beams:`
  vec2 d = p - vec2(0., uCore.y * 1.12);
  float r = length(d);
  float a = atan(abs(d.x), -d.y);
  float k = mix(11., 3.4, scale);
  float n = noise(vec2(a * k, t * .22), t * .6) + .5 * noise(vec2(a * k * 2.3 + 7., t * .3), t);
  float beam = smoothstep(-.06, mix(.24, .78, soft), n);
  float far = r / (uCore.y * 2.);
  float hue = .5 + .5 * sin(a * k * 1.2 + t * .25 + n * 2.);
  vec3 c = mix(mix(uLight[0], uLight[2], hue), uLight[1], smoothstep(.35, 1., far));
  vec3 base = mix(uGround, uLight[1], .2 * exp(-far * 1.6));
  c = mix(base, c, clamp(beam * exp(-far * mix(2.1, .9, scale)) * 1.5, 0., 1.));
  return mix(c, uLight[0], exp(-r * r * mix(9., 3., soft)) * .85);`,eclipse:`
  float size = mix(.14, .47, scale);
  float a = atan(p.y, p.x);
  float n = noise(vec2(cos(a), sin(a)) * 1.5 + seed, t * .8);
  float d = length(p) * (1. + .018 * n) - size;
  float glow = exp(-max(d, 0.) / mix(.07, .4, soft) * (1. - .5 * n));
  float v = glow * smoothstep(-mix(.012, .1, soft), .004, d);
  float side = .5 + .5 * sin(a + t * .16 + seed);
  vec3 c = mix(uGround, uLight[0], clamp(v * 1.25, 0., 1.));
  c = mix(c, uLight[1], smoothstep(.34, .84, v) * (.5 + .5 * side));
  return mix(c, uLight[2], smoothstep(.66, 1., v) * (.25 + .75 * side));`},Ce=`#version 300 es
precision highp float;
precision highp sampler2D;
out vec4 color;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uSize;
uniform vec2 uWide;
uniform vec2 uCore;
uniform float uBlend;
uniform vec3 uGround[2];
uniform ivec2 uTexture;
uniform vec4 uFinish[2];
uniform vec2 uInk;
uniform vec3 uVeil;
uniform vec3 uSides;
uniform vec2 uPointer;
uniform vec4 uLens;
uniform vec2 uGlass;
uniform sampler2D uRim;
uniform vec3 uGrain;
float seed;
/** Quanto lontano saltano i granelli: nel vetro poco, così nel buio non resta polvere. */
float dust = 1.;
${be}
vec3 look(int slot, vec2 p){
  vec2 at = p / uWide * .5 + .5;
  vec3 c = slot == 0 ? textureLod(uFrom, at, 0.).xyz : textureLod(uTo, at, 0.).xyz;
  return vec3(c.x, c.yz - .5);
}
float squircle(vec2 v, float n){
  v = abs(v);
  return pow(pow(v.x, n) + pow(v.y, n), 1. / n);
}
vec3 paint(int slot, vec2 p){
  int texture_ = slot == 0 ? uTexture.x : uTexture.y;
  float relief = uFinish[slot].x, pitch = uFinish[slot].y;
  // Sabbia e tessere si compongono quando la pagina va letta: sotto ai testi piccoli non restano granelli.
  if (texture_ > 2) relief *= 1. - .62 * uVeil.x;
  if (texture_ == 1) {
    float n = mix(46., 9., pitch);
    float f = fract(p.x * n) - .5;
    p.x += f * relief * mix(5., 2.4, pitch) / n * 2.2;
    vec3 c = look(slot, p);
    c.x += relief * (.075 * smoothstep(.1, .5, f) - .1 * smoothstep(-.18, -.5, f)) * (.35 + c.x);
    return c;
  }
  if (texture_ == 2) {
    float n = mix(40., 8., pitch);
    float r = length(p) + 1e-4;
    float f = fract(r * n) - .5;
    p *= 1. + f * relief * mix(5., 2.4, pitch) / n * 2. / r * min(1., r * 6.);
    vec3 c = look(slot, p);
    c.x += relief * (.07 * smoothstep(.1, .5, f) - .09 * smoothstep(-.18, -.5, f)) * (.35 + c.x);
    return c;
  }
  if (texture_ == 3) {
    float s = mix(.02, .15, pitch);
    vec2 centre = (floor(p / s) + .5) * s;
    vec3 c = look(slot, centre);
    float k = clamp(length(c - uGround[slot]) / .5, 0., 1.);
    float size = mix(1.02, mix(.12, .96, smoothstep(0., 1., k)), relief);
    float d = squircle((p - centre) / s * 2., uFinish[slot].w);
    float edge = 2.6 / (s * min(uSize.x, uSize.y));
    return mix(mix(uGround[slot], c, mix(.9, .16, relief)), c, 1. - smoothstep(size - edge, size + edge * .2, d));
  }
  if (texture_ == 4) {
    vec2 cell = floor(gl_FragCoord.xy / (uGrain.x * mix(1., 3.4, pitch)));
    vec2 jump = vec2(hash(cell + 7.7), hash(cell.yx + 31.3)) - .5;
    float far = hash(cell + 91.1);
    return look(slot, p + jump * far * far * relief * dust * 1.1);
  }
  return look(slot, p);
}
vec3 field(vec2 p){
  if (uBlend <= 0.) return paint(0, p);
  if (uBlend >= 1.) return paint(1, p);
  float grow = length(p / uCore) * .62 + noise(p * 2.1, uGrain.z) * .5;
  float m = smoothstep(grow - .34, grow + .34, uBlend * 1.75 - .34);
  return mix(paint(0, p), paint(1, p), m);
}
vec3 linear(vec3 c){
  float l = c.x + .3963377774 * c.y + .2158037573 * c.z;
  float m = c.x - .1055613458 * c.y - .0638541728 * c.z;
  float s = c.x - .0894841775 * c.y - 1.291485548 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.707614701 * s), 0., 1.);
}
/** Sotto i testi la luce resta entro un limite: il contrasto è garantito per ogni aspetto. */
vec3 rest(vec3 v, float ink){
  float y = dot(v, vec3(.2126, .7152, .0722));
  if (ink > .5) {
    float most = .125;
    return v * most * (1. - exp(-y / most)) / max(y, 1e-4);
  }
  float most = .52, dark = 1. - y;
  return v + (1. - v) * (1. - most * (1. - exp(-dark / most)) / max(dark, 1e-4));
}
void main(){
  seed = 3.;
  float unit = min(uSize.x, uSize.y);
  vec2 p = (gl_FragCoord.xy - .5 * uSize) / unit;
  float down = 1. - gl_FragCoord.y / uSize.y;
  vec2 q = p + uPointer * .05;
  vec3 c;
  if (uGlass.x > .001) {
    vec2 l = (p - uLens.xy) / uLens.zw + 1e-5;
    float d = length(l) / textureLod(uRim, vec2(atan(l.y, l.x) / 6.2831853 + .5, .5), 0.).r;
    float edge = 2.2 / (unit * min(uLens.z, uLens.w));
    float inside = 1. - smoothstep(1. - edge, 1. + edge, d);
    vec3 outer = field(q);
    outer.x -= uGlass.x * .05 * exp(-max(d - 1., 0.) * 9.);
    c = outer;
    if (inside > 0.) {
      vec2 toward = (p - uLens.xy) * pow(min(d, 1.), mix(7., 2.4, uGlass.y)) * uGlass.x;
      dust = 1. - .75 * uGlass.x;
      vec3 near = field(q - toward * .95);
      vec3 wide = field(q - toward * 1.2);
      near.yz = mix(near.yz, wide.yz, .8);
      float light = dot(normalize(l), normalize(vec2(-.5, .86)));
      float rim = smoothstep(1. - .018 / min(uLens.z, uLens.w), 1., d);
      near.x += uGlass.x * (.03 + rim * (.1 + .32 * pow(abs(light), 3.)));
      // Una goccia piena ha volume: prende luce in alto e ombra in basso.
      near.x += uGlass.x * uGlass.y * (.16 * pow(max(light, 0.), 2.) - .1 * max(-light, 0.)) * d * d * d;
      c = mix(outer, near, inside);
    }
  } else c = field(q);
  vec3 v = linear(c);
  float side = clamp(uBlend, 0., 1.);
  float away = abs(gl_FragCoord.x / uSize.x * 2. - 1.);
  float calm = clamp(uVeil.x + smoothstep(uVeil.y, uVeil.z, down) + smoothstep(uSides.x, uSides.y, away) + 1. - smoothstep(0., uSides.z, down), 0., 1.);
  if (calm > 0.) v = mix(v, rest(v, mix(uInk.x, uInk.y, side)), calm);
  v = mix(12.92 * v, 1.055 * pow(v, vec3(1. / 2.4)) - .055, step(.0031308, v));
  vec2 cell = floor(gl_FragCoord.xy / uGrain.x);
  float g = hash(cell + uGrain.y * vec2(37.3, 17.9)) + hash(cell.yx * 1.31 + uGrain.y * vec2(11.7, 53.1)) - 1.;
  float bright = dot(v, vec3(.299, .587, .114));
  float grain = mix(uFinish[0].z, uFinish[1].z, side);
  v += g * (.006 + grain * .2 * mix(.32, 1., smoothstep(0., .42, bright)) * mix(1., .5, smoothstep(.7, 1., bright)));
  color = vec4(clamp(v, 0., 1.), 1.);
}`,Oe={smooth:0,reeded:1,rings:2,tiles:3,sand:4},V=new Map;function B(t){const{ground:o,lights:n,flow:e,texture:i,scale:a,soft:s,speed:r,seed:f,relief:g,pitch:w,grain:y,bend:l}=t,c=JSON.stringify([o,n,e,i,a,s,r,f,g,w,y,l]),m=V.get(c);if(m)return m;const u={ground:H(o),lights:[0,1,2,3,4].flatMap(h=>H(n[h%n.length])),flow:e,texture:Oe[i],shape:[a/100,s/100,f*.63],finish:[g/100,w/100,y/100,xe(Math.min(l,70))],ink:ee(o)===X?1:0,speed:(r/100)**1.4*1.5};return V.size>60&&V.clear(),V.set(c,u),u}const $=256;function lt(t){const o=new Float32Array($),n=t.length,e=t.map(([r,f])=>[r*2-1,1-f*2]),i=r=>Math.atan2(e[r][1],e[r][0]);let a=0;for(let r=1;r<n;r++)i(r)>i(a)&&(a=r);let s=(a-1+n)%n;for(let r=$-1;r>=0;r--){const f=((r+.5)/$-.5)*Math.PI*2,[g,w]=[Math.cos(f),Math.sin(f)];for(let y=0;y<n;y++){const[l,c]=e[s],[m,u]=e[(s+1)%n],[h,p]=[g*c-w*l,g*u-w*m];if(h>=0&&p<=0&&g*(l+m)+w*(c+u)>0){const E=g*(u-c)-w*(m-l);o[r]=Math.abs(E)<1e-9?Math.hypot(l,c):(l*(u-c)-c*(m-l))/E;break}s=(s+1)%n}}return o}const we={all:0,from:2,to:3,side:2,beyond:3,top:1e-4},N={x:0,y:0,w:1,h:1,rim:new Float32Array($).fill(1),dome:0,amount:0},fe=1.16;function ye(t,o,n=!1){const e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",preserveDrawingBuffer:n});if(!e)return null;const i=e.getExtension("KHR_parallel_shader_compile");e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const a=l=>{const c=e.createProgram();for(const[u,h]of[[e.VERTEX_SHADER,Pe],[e.FRAGMENT_SHADER,l]]){const p=e.createShader(u);e.shaderSource(p,h),e.compileShader(p),e.attachShader(c,p)}e.bindAttribLocation(c,0,"at"),e.linkProgram(c);const m=new Map;return{program:c,state:"attesa",at(u){return m.has(u)||m.set(u,e.getUniformLocation(c,u)),m.get(u)}}},s=(l,c)=>{if(l.state!=="attesa")return l.state==="pronto";if(!c&&i&&!e.getProgramParameter(l.program,i.COMPLETION_STATUS_KHR))return!1;const m=e.getProgramParameter(l.program,e.LINK_STATUS);if(l.state=m?"pronto":"guasto",!m&&!e.isContextLost())for(const u of e.getAttachedShaders(l.program)??[])console.error("Campo di luce:",e.getShaderInfoLog(u)||e.getProgramInfoLog(l.program));return!!m},r=a(Ce),f=new Map,g=l=>{let c=f.get(l);return c||f.set(l,c=a(Ie(De[l]))),c},w=[0,1].map(()=>{const l=e.createTexture();e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.MIRRORED_REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.MIRRORED_REPEAT);const c=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,l,0),{texture:l,target:c,width:0,height:0}}),y=e.createTexture();return e.bindTexture(e.TEXTURE_2D,y),e.texImage2D(e.TEXTURE_2D,0,e.R16F,$,1,0,e.RED,e.FLOAT,N.rim),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{gl:e,failed:()=>r.state==="guasto",ready:(l,c=!1)=>{const m=g(l);return s(r,c)&&s(m,c)},draw(l,c,m){const{width:u,height:h}=t,p=Math.min(u,h),E=[u/p/2,h/p/2],_=[E[0]*fe,E[1]*fe],P=Math.min(1,Math.sqrt(o/(u*h))),[R,A]=[Math.max(2,Math.round(u*P)),Math.max(2,Math.round(h*P))];[l,c].forEach((S,z)=>{if(z&&m.mix<=0)return;const q=w[z];e.bindTexture(e.TEXTURE_2D,q.texture),(q.width!==R||q.height!==A)&&(e.texImage2D(e.TEXTURE_2D,0,e.RGB10_A2,R,A,0,e.RGBA,e.UNSIGNED_INT_2_10_10_10_REV,null),q.width=R,q.height=A),e.bindFramebuffer(e.FRAMEBUFFER,q.target),e.viewport(0,0,R,A);const{program:Q,at:F}=g(S.flow);e.useProgram(Q),e.uniform2f(F("uSize"),R,A),e.uniform2f(F("uWide"),_[0],_[1]),e.uniform2f(F("uCore"),E[0],E[1]),e.uniform2f(F("uAt"),0,(.5-m.centre)*E[1]*2),e.uniform3fv(F("uGround"),S.ground),e.uniform3fv(F("uLight"),S.lights),e.uniform3fv(F("uShape"),S.shape),e.uniform1f(F("uTime"),m.phase[z]),e.drawArrays(e.TRIANGLES,0,3)}),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,u,h),e.useProgram(r.program);const x=r.at;w.forEach((S,z)=>{e.activeTexture(e.TEXTURE0+z),e.bindTexture(e.TEXTURE_2D,S.texture)});const M=m.lens;e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,y),M.amount>.001&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,$,1,e.RED,e.FLOAT,M.rim),e.activeTexture(e.TEXTURE0),e.uniform1i(x("uRim"),2),e.uniform1i(x("uFrom"),0),e.uniform1i(x("uTo"),1),e.uniform2f(x("uSize"),u,h),e.uniform2f(x("uWide"),_[0],_[1]),e.uniform2f(x("uCore"),E[0],E[1]),e.uniform1f(x("uBlend"),m.mix),e.uniform3fv(x("uGround"),[...l.ground,...c.ground]),e.uniform2i(x("uTexture"),l.texture,c.texture),e.uniform4fv(x("uFinish"),[...l.finish,...c.finish]),e.uniform2f(x("uInk"),l.ink,c.ink),e.uniform3f(x("uVeil"),m.veil.all,m.veil.from,m.veil.to),e.uniform3f(x("uSides"),m.veil.side,m.veil.beyond,Math.max(1e-4,m.veil.top)),e.uniform2f(x("uPointer"),m.pointer[0],m.pointer[1]),e.uniform4f(x("uLens"),(M.x-.5)*u/p,(.5-M.y)*h/p,Math.max(M.w,.001)*u/p/2,Math.max(M.h,.001)*h/p/2),e.uniform2f(x("uGlass"),M.amount,M.dome),e.uniform3f(x("uGrain"),m.grain,m.noise,m.phase[0]+m.phase[1]),e.drawArrays(e.TRIANGLES,0,3)}}}const Xe=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,$e=t=>t<.5?Math.cbrt(t/4):1-Math.cbrt(2*(1-Math.min(1,t)))/2;function ft(t,o,n,e){const i=ye(t,24e4);if(!i)return null;let a=B(o),s=a,r=0,f=null,g=null;const w=new Map,y={...we};let l=.5,c=.5;const m={...y};let u=N;const h={...N,rim:N.rim.slice()},p=[0,0],E=[0,0];let _=n,P=!0,R=0,A=0,x=1,M=0,S=0,z=!1,q=!1;const Q=()=>{const d=t.clientWidth,b=t.clientHeight,L=Math.min(devicePixelRatio||1,Math.sqrt(13e5/Math.max(1,d*b)),2)*x,k=Math.max(2,Math.round(d*L)),D=Math.max(2,Math.round(b*L));(t.width!==k||t.height!==D)&&(t.width=k,t.height=D)},F=d=>w.get(d)??20,te=(d,b,T)=>{const L=performance.now();if(a===s||r<=0){if(g=null,d===a){s=a,r=0,f=null,T?.();return}s=d,r=0,f={start:L,ms:b,at:0,goal:1,half:T};return}const k=$e(r),D=d===s?1:d===a?0:r>.5?1:0,v=d===s||d===a;g=v?null:{slot:d,ms:b,half:T},f={start:L,ms:Math.max(1,Math.abs(D-k)*(v?b:Math.min(b,420))),at:k,goal:D,half:v?T:void 0}},C=()=>{R||(R=requestAnimationFrame(Le))},Le=d=>{if(R=0,i.failed())return;if(!i.ready(a.flow))return C();const b=A?Math.min(100,d-A):16;if(q&&b<30)return C();A=d;const T=s===a||i.ready(s.flow);if(f){T||(f.start=d);const v=Math.min(1,(d-f.start)/f.ms);if(r=Xe(f.at+(f.goal-f.at)*v),f.half&&(f.goal?r>=.5:r<=.5)&&(f.half(),f.half=void 0),v===1&&(f.goal?a=s:s=a,r=0,f=null,g)){const{slot:O,ms:_e,half:Ae}=g;g=null,te(O,_e,Ae)}}if(_)for(const v of new Set([a,s]))w.set(v,F(v)+b/1e3*v.speed);const L=1-Math.exp(-b/180);let k=!1;c+=(l-c)*L,Math.abs(l-c)>.001&&(k=!0);for(const v of["all","from","to","side","beyond","top"]){const O=m[v]-y[v];y[v]+=O*L,Math.abs(O)>.002&&(k=!0)}for(const v of[0,1]){const O=E[v]-p[v];p[v]+=O*L*.6,Math.abs(O)>.002&&(k=!0)}if(u.amount){for(const v of["x","y","w","h","dome"])h[v]=u[v];h.rim.set(u.rim)}const D=u.amount-h.amount;h.amount+=D*L,Math.abs(D)>.002&&(k=!0),Q(),i.draw(a,s,{mix:T?r:0,phase:[F(a),F(s)],veil:y,pointer:p,centre:c,lens:h,noise:_?Math.floor(d/70)%97:1,grain:1}),z||(z=!0,e?.()),_&&b<100&&(S++,M=M*.92+b*.08,S>50&&M>46&&(S=0,x>.4?x*=.75:M>70&&(_=!1))),q=!f&&!k,(_&&P||f||k||!T)&&C()},oe=new IntersectionObserver(([d])=>{P=d.isIntersecting,A=0,P&&C()});oe.observe(t);const I=()=>{q=!1,C()},ne=new ResizeObserver(I);ne.observe(t);const ae=d=>{d.pointerType!=="mouse"||!_||(E[0]=d.clientX/innerWidth-.5,E[1]=.5-d.clientY/innerHeight,I())},ie=()=>{P=!document.hidden,A=0,P&&C()},re=d=>{d.preventDefault(),cancelAnimationFrame(R),R=-1};return addEventListener("pointermove",ae,{passive:!0}),document.addEventListener("visibilitychange",ie),t.addEventListener("webglcontextlost",re),C(),{to(d,b=1500,T){const L=B(d);b&&z?te(L,b,T):(a=s=L,r=0,f=null,g=null,T?.()),I()},between(d,b,T){f=null,g=null,a=B(d),s=B(b),r=T,I()},veil(d){Object.assign(m,d),z||Object.assign(y,d),I()},lens(d){u=d??{...u,amount:0},I()},centre(d){Math.abs(d-l)<5e-4||(z||(c=d),l=d,I())},play(d){_=d,S=0,M=0,A=0,I()},stop(){cancelAnimationFrame(R),R=-1,oe.disconnect(),ne.disconnect(),removeEventListener("pointermove",ae),document.removeEventListener("visibilitychange",ie),t.removeEventListener("webglcontextlost",re),i.gl.isContextLost()||i.gl.getExtension("WEBGL_lose_context")?.loseContext()}}}let W=null;function Ee(){if(!W){const t=document.createElement("canvas");W={canvas:t,kit:ye(t,16e5,!0)}}return W}function ut(t){const{kit:o}=Ee();return!o||o.gl.isContextLost()||o.failed()||o.ready(t.flow)}function mt(t,o,n,e=0,i=null){const{canvas:a,kit:s}=Ee();if(!s||s.gl.isContextLost())return W=null,null;if(!s.ready(t.flow,!0))return null;const r=Math.min(1,4096/Math.max(o,n));a.width=Math.round(o*r),a.height=Math.round(n*r);const f=B(t),g=20+e;return s.draw(f,f,{mix:0,phase:[g,g],veil:i??we,pointer:[0,0],centre:.5,lens:N,noise:1,grain:Math.max(1,Math.round(Math.min(a.width,a.height)/1080))}),a}const Be=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,:;'!?&+-/()"#%€`,Me={anybody:{base:"59 60 57 59 60 45 60 58 24 25 56 23 87 58 60 60 60 56 58 49 58 57 82 57 54 49 66 62 62 61 54 51 64 62 26 60 56 48 80 69 66 58 66 59 61 59 64 62 91 62 63 55 52 49 53 54 53 52 53 48 52 52 25 19 25 19 23 13 20 50 73 27 42 36 30 30 21 63 63 57",grid:[[.169,.848,1.527],[.359,1,1.642],[.501,1.113,1.727],[.622,1.211,1.801]]},archivo:{base:"55 57 52 57 55 27 56 56 23 22 51 23 86 56 57 57 57 33 51 30 56 50 72 51 50 50 68 70 73 73 68 61 80 74 27 56 66 54 85 74 79 67 79 73 67 61 73 65 92 68 66 64 57 52 57 57 56 57 57 55 57 57 21 28 28 30 30 21 27 58 69 63 33 29 36 36 37 58 95 58",grid:[[.644,.965,1.223],[.682,1,1.284],[.73,1.066,1.362],[.785,1.198,1.454]]},unbounded:{base:"79 78 72 79 71 49 78 74 27 27 69 27 116 74 76 79 79 51 69 52 73 71 110 65 72 65 90 85 91 90 77 74 95 91 30 78 83 74 118 94 95 78 95 81 80 78 86 89 132 79 87 78 89 47 79 80 80 78 83 70 85 83 27 26 26 29 30 23 28 65 88 62 35 42 33 33 42 83 121 86",grid:[[.945,.945,.945],[1,1,1],[1.053,1.053,1.053],[1.088,1.088,1.088]]},syne:{base:"57 58 55 58 54 32 54 57 22 22 52 23 89 55 56 57 58 33 44 35 55 49 77 51 51 50 62 62 69 69 60 57 72 72 28 54 63 57 88 72 74 61 74 64 54 55 70 60 104 62 59 65 59 32 45 46 54 53 50 45 49 49 21 23 20 27 24 18 26 53 59 46 45 42 31 31 32 69 78 76",grid:[[1,1,1],[1,1,1],[1.25,1.25,1.25],[1.808,1.808,1.808]]},bricolage:{base:"50 54 52 55 52 33 55 53 19 19 49 19 82 53 56 54 54 35 49 33 52 51 77 49 52 44 61 58 62 61 53 51 64 62 20 30 58 45 77 65 66 56 66 58 57 50 62 60 89 56 54 53 59 25 53 55 56 55 59 46 60 59 21 16 14 16 16 14 20 40 67 49 30 32 26 26 25 57 90 67",grid:[[.562,.97,.97],[.633,1,1],[.738,1.045,1.045],[.774,1.06,1.06]]},martian:{base:"70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70 70",grid:[[.857,1,1.069],[.857,1,1.069],[.857,1,1.069],[.857,1,1.069]]},fraunces:{base:"44 49 41 49 42 26 47 50 23 23 49 23 78 50 49 51 49 37 38 28 50 43 67 44 45 40 61 62 63 70 58 52 69 73 32 36 67 54 79 67 73 60 74 64 55 60 66 60 89 63 60 56 59 36 53 49 54 51 55 46 52 55 17 18 18 18 18 13 22 47 87 46 25 34 31 30 26 55 59 62",grid:[[.918,.918,.918],[1,1,1],[1.083,1.083,1.083],[1.124,1.124,1.124]]},bodoni:{base:"52 60 51 60 53 34 58 58 28 29 59 31 84 58 55 60 60 42 44 34 58 55 77 56 55 46 74 63 67 70 58 56 71 74 36 42 68 57 83 73 72 61 72 70 56 63 70 74 97 73 70 55 62 43 55 52 59 50 56 50 55 56 25 20 21 20 21 20 32 55 80 53 36 52 36 36 37 63 100 71",grid:[[1,1,1],[1,1,1],[1.058,1.058,1.058],[1.115,1.115,1.115]]}},ue=new Map;function Ne(t){let o=ue.get(t);if(!o){const n=Me[t].base.split(" ").map(Number);ue.set(t,o=new Map([...Be].map((e,i)=>[e,n[i]/100])))}return o}const me=(t,o,n)=>{let e=0;for(;e<o.length-2&&t>o[e+1];)e++;const i=o[e+1]-o[e],a=i?Math.min(1,Math.max(0,(t-o[e])/i)):0;return n[e]+(n[e+1]-n[e])*a};function Ve({face:t,weight:o,width:n}){const{weights:e,widths:i}=he[t],[a,s]=i??[99,101],r=Me[t].grid.map(f=>me(n,[a,100,s],f));return me(o,[e[0],400,700,e[1]],r)}const We=(t,o)=>o.upper?t.toLocaleUpperCase("it"):t;function Z(t,o){const n=Ne(o.face),e=[...We(t,o).normalize("NFD").replace(new RegExp("\\p{M}","gu"),"")];return e.reduce((a,s)=>a+(n.get(s)??.62),0)*Ve(o)+e.length*o.tracking*.01}function He(t,o){const n=(e,i)=>{let a=-o,s=1/0;for(let r=e;r<t.length&&(a+=t[r]+o,!(a>=s));r++){const f=r+1===t.length?0:i>1?n(r+1,i-1):1/0;s=Math.min(s,Math.max(a,f))}return s};return[n(0,1),n(0,2),n(0,3)]}const dt=(t,o)=>Math.max(1,...t.trim().split(/\s+/).map(n=>Z(n,o))),je=(t,o)=>He(t.trim().split(/\s+/).slice(0,14).map(n=>Z(n,o)),Z(" ",o)),Te=U.createContext(null),ht=Te.Provider;function Ke(){const t=U.useContext(Te);if(!t)throw new Error("Fuori dalla pagina");return t}const Qe=typeof window>"u"?U.useEffect:U.useLayoutEffect,pt=()=>({width:document.documentElement.clientWidth,height:innerHeight});function gt(t){const{left:o,top:n,width:e,height:i}=t.getBoundingClientRect();return{x:o+e/2,y:n+i/2,top:n,width:e,height:i}}function xt(t){const o=U.useRef(t);o.current=t,Qe(()=>{const n=()=>o.current();return n(),addEventListener("scroll",n,{passive:!0}),addEventListener("resize",n),()=>{removeEventListener("scroll",n),removeEventListener("resize",n)}},[])}function vt(t="0px 0px -12% 0px",o){const n=U.useRef(null),e=o??n;return U.useEffect(()=>{const i=e.current;if(!i)return;const a=new IntersectionObserver(([s])=>{s.isIntersecting&&(i.dataset.in="",a.disconnect())},{rootMargin:t});return a.observe(i),()=>a.disconnect()},[e,t]),e}function bt(t,o,n){const e=U.useRef(null),{claim:i}=Ke(),a=U.useRef(n);return a.current=n,U.useEffect(()=>{const s=e.current;if(s)return i(s,{look:t,voice:o,active(r){s.toggleAttribute("data-qui",r),a.current?.(r)}})},[i,t,o]),e}const Ye=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),wt=(t,o,n)=>t+(o-t)*n,yt=(t,o,n)=>{const e=Ye((n-t)/(o-t));return e*e*(3-2*e)},Je={fraunces:"'opsz' 144",bodoni:"'opsz' 96",bricolage:"'opsz' 96"},Ze=t=>({"--display":`'${he[t.face].family}'`,"--weight":t.weight,"--stretch":`${t.width}%`,"--track":`${t.tracking*.01}em`,"--axes":Je[t.face]??"normal","--case":t.upper?"uppercase":"none"}),Et=t=>{const o=ee(t.ground);return{"--ground":t.ground,"--ink":o,"--on-ink":o===X?J:X,"--scheme":o===X?"dark":"light"}};function Mt(t,o){const[n,e,i]=je(t,o);return{...Ze(o),"--a":n.toFixed(2),"--b":e.toFixed(2),"--c":i.toFixed(2)}}const Re=t=>{const[o,n]=t.split(":");return{hour:String(Number(o)),minute:n==="00"?"":n}},et=t=>{const{hour:o,minute:n}=Re(t);return n?`${o}:${n}`:o},de=t=>t.slice(0,3),Tt=({when:t})=>`${de(t.day)} ${t.number} ${de(t.month)}`,Rt=({when:t})=>`${t.day} ${t.number} ${t.month}`,Lt=(t,o,n)=>(Re(t).hour==="1"?o:`${n} `)+et(t);export{Z as A,dt as B,Et as C,ft as D,He as E,ce as F,Se as G,J as H,se as I,it as J,et as K,at as L,nt as M,ot as N,H as O,Ge as P,qe as Q,ht as R,ze as S,Fe as T,ut as U,ct as V,Ke as a,xt as b,pt as c,st as d,Ze as e,Mt as f,rt as g,Re as h,Lt as i,Tt as j,Ye as k,Rt as l,wt as m,vt as n,ve as o,gt as p,bt as q,lt as r,yt as s,mt as t,Qe as u,ee as v,We as w,X as x,he as y,je as z};
