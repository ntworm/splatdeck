import{A as e,B as t,C as n,D as r,E as i,F as a,I as o,L as s,M as c,N as l,O as u,P as d,R as f,S as p,T as m,V as h,_ as g,a as _,b as v,c as y,d as b,f as x,g as S,h as C,i as w,j as T,k as E,l as D,m as O,n as ee,o as te,p as ne,r as re,s as ie,t as ae,u as k,v as A,w as oe,x as se,y as ce,z as le}from"./index-1aJgQakP.js";import{C as j,PackedSplats as ue,Readback as de,S as fe,SparkRenderer as pe,SplatFileType as me,SplatGenerator as he,SplatMesh as ge,_ as _e,a as ve,b as ye,c as be,d as xe,dyno as M,f as Se,g as Ce,h as we,i as Te,l as Ee,m as De,n as Oe,o as ke,p as Ae,r as je,s as Me,t as Ne,u as Pe,v as Fe,w as N,x as Ie,y as Le}from"./spark.module-Dc8otgWx.js";var Re=1.25,ze=class{lastPosition=null;lastTarget=null;lastTime=NaN;reset(){this.lastPosition=null,this.lastTarget=null,this.lastTime=NaN}step(e,t,n){let r=this.lastPosition,i=this.lastTarget;if(!r||!i)return this.keep(e,t),this.lastTime=n,!0;let a=Math.hypot(r[0]-i[0],r[1]-i[1],r[2]-i[2]),o=Math.hypot(e[0]-r[0],e[1]-r[1],e[2]-r[2]),s=n-this.lastTime;return(o>1*a?s>=.3:o>.35*a&&s>=5)&&(this.keep(e,t),this.lastTime=n,!0)}keep(e,t){this.lastPosition=[e[0],e[1],e[2]],this.lastTarget=[t[0],t[1],t[2]]}},Be=class{limit=null;trees=new WeakMap;choice=new ze;set(e){this.limit=e!==null&&Number.isFinite(e)&&e>0?Math.round(e):null}get(){return this.limit}ready(e,t){if(!e)return!1;let n=this.trees.get(e);return n===void 0?(this.trees.set(e,!1),e.createLodSplats().then(()=>{this.trees.set(e,!0),t()},()=>{}),!1):n}apply(e,t,n,r,i){let a=this.limit,o=a!==null&&r>a*Re&&this.allReady(t,i);if(e.enableLod===o&&(!o||e.lodSplatCount===a))return!1;e.enableLod=o,o?(e.lodSplatCount=a,this.choice.reset(),e.enableDriveLod=!0):e.enableDriveLod=!1;for(let e of t)e.enableLod=o,e.updateVersion();for(let e of n)e.enableLod=o;return!0}choose(e,t,n,r){e.enableLod&&(e.enableDriveLod=this.choice.step(t,n,r))}allReady(e,t){let n=!0;for(let r of e)this.ready(r.packedSplats,t)||(n=!1);return n}},Ve=10;function He(e){let t=e.getContext();if(t.isContextLost())return!0;let n=t.getExtension(`KHR_parallel_shader_compile`);return!n||(e.info.programs??[]).every(e=>t.getProgramParameter(e.program,n.COMPLETION_STATUS_KHR)!==!1)}function Ue(e){return new Promise(t=>{let n=()=>{He(e)?t():setTimeout(n,Ve)};n()})}async function We(e,t,n,r,i){let a=new Le,o=new De(2,2);try{n.updateMatrixWorld(),r.updateMatrixWorld();let s=e.getDrawingBufferSize(new fe),c=n=>{if(!(n instanceof he)||(n.frameUpdate?.({renderer:e,object:n,time:0,deltaTime:0,viewToWorld:r.matrixWorld,camera:r,renderSize:s,globalEdits:[]}),!n.generator&&!n.covGenerator))return;let{material:i}=t.current.prepareProgramMaterial(n.generator,n.covGenerator),c=new xe(o,i);c.frustumCulled=!1,a.add(c)};if(i?i.forEach(c):n.traverseVisible(c),a.children.length>0&&(e.compile(a,r),await Ue(e)),e.getContext().isContextLost())return;for(let t of e.info.programs??[])t.getUniforms()}catch{}finally{o.dispose()}}var{abs:Ge,add:P,clamp:Ke,combine:qe,combineGsplat:Je,cos:Ye,distance:Xe,div:Ze,dot:Qe,dynoBlock:$e,dynoConst:F,dynoFloat:I,dynoVec3:et,equal:tt,length:nt,lessThan:rt,lessThanEqual:it,max:at,min:ot,mix:st,mul:L,neg:ct,select:lt,sin:ut,smoothstep:dt,split:ft,splitGsplat:pt,sub:R,Gsplat:mt}=M;function ht(){return{boundsMin:et(new j),invExtent:et(new j),visible:I(1),revealAxis:et(new j(0,1,0)),revealWeight:I(0),revealEdge:I(2),revealSoftness:I(.1),revealHalfSpan:I(.5),colorRgb:et(new j(1,0,0)),colorWeight:I(0),colorPosition:et(new j),colorFalloff:I(1),waveAmplitude:I(0),waveK:I(2*Math.PI),wavePhase:I(0),assetRadius:I(1),pivot:et(new j),pulseAmount:I(0),pulseRadius:I(.5),pulsePhase:I(0),pulseWeight:I(0),noiseAmount:I(0),noiseFrequency:I(1),noisePhase:I(0),noiseWeight:I(0)}}function gt(){return{fieldCentre:et(new j),fieldRadius:I(1),fieldStrength:I(0),fieldShape:I(0),fieldWorldRadius:I(1),fieldBudget:I(.5)}}function _t(){let e=ht(),t=gt(),n=F(`float`,0),r=F(`float`,1),i=F(`float`,2),a=F(`float`,3),o=F(`float`,.5),s=F(`float`,1e-6),c=F(`vec3`,new j(.5,.5,.5)),l=F(`vec3`,new j(0,0,0)),u=F(`vec3`,new j(1,1,1)),d=F(`vec3`,new j(0,1,0)),f=F(`float`,1.31),p=F(`float`,.7),m=F(`float`,1.1),h=F(`float`,.5),g=F(`float`,1.17),_=F(`float`,.9),v=F(`float`,1.43),y=F(`float`,.8);return{modifier:$e({gsplat:mt},{gsplat:mt},({gsplat:t})=>{if(!t)throw Error(`probe modifier: missing gsplat input`);let a=pt(t).outputs,l=a.center,u=L(R(l,e.boundsMin),e.invExtent),d=Ze(P(Qe(R(u,c),e.revealAxis),e.revealHalfSpan),L(i,e.revealHalfSpan)),b=R(r,dt(R(e.revealEdge,e.revealSoftness),e.revealEdge,d)),x=P(r,L(R(b,r),e.revealWeight)),S=L(L(a.opacity,x),e.visible),C=L(e.colorWeight,R(r,dt(n,e.colorFalloff,Xe(l,e.colorPosition)))),w=st(a.rgb,e.colorRgb,C),T=ft(u).outputs.x,E=qe({vector:l,z:P(ft(l).outputs.z,L(e.waveAmplitude,ut(P(L(e.waveK,T),e.wavePhase))))}),D=L(e.assetRadius,o),O=R(l,e.pivot),ee=nt(O),te=Ke(L(L(ut(R(L(ee,e.pulseRadius),e.pulsePhase)),e.pulseAmount),L(e.assetRadius,e.pulseWeight)),ct(D),D),ne=L(Ze(O,P(ee,s)),te),re=ft(l).outputs,ie=L(re.x,e.noiseFrequency),ae=L(re.y,e.noiseFrequency),k=L(re.z,e.noiseFrequency),A=e.noisePhase,oe=L(qe({vectorType:`vec3`,x:L(ut(P(ie,A)),Ye(P(L(ae,f),L(A,p)))),y:L(ut(R(ae,L(A,m))),Ye(P(L(k,g),L(A,h)))),z:L(ut(P(k,L(A,_))),Ye(R(L(ie,v),L(A,y))))}),L(e.noiseAmount,L(e.assetRadius,e.noiseWeight))),se=L(oe,ot(Ze(D,at(nt(oe),s)),r));return{gsplat:Je({gsplat:t,center:P(P(E,ne),se),rgb:w,opacity:S})}}),worldModifier:$e({gsplat:mt},{gsplat:mt},({gsplat:e})=>{if(!e)throw Error(`field modifier: missing gsplat input`);let o=pt(e).outputs.center,c=R(o,t.fieldCentre),f=ft(c).outputs,p=nt(c),m=lt(it(p,s),d,Ze(c,P(p,s))),h=Ge(f.y),g=qe({vectorType:`vec3`,x:n,y:lt(rt(f.y,n),ct(r),r),z:n}),_=R(Ge(c),L(u,t.fieldRadius)),v=ft(_).outputs,y=P(P(nt(at(_,l)),ot(at(v.x,at(v.y,v.z)),n)),t.fieldRadius),b=nt(c),x=lt(it(b,s),d,Ze(c,P(b,s))),S=tt(t.fieldShape,n),C=tt(t.fieldShape,r),w=lt(S,p,lt(C,h,y)),T=lt(S,m,lt(C,g,x)),E=rt(w,t.fieldRadius),D=ot(Ze(w,t.fieldRadius),r),O=R(r,L(L(D,D),R(a,L(i,D))));return{gsplat:Je({gsplat:e,center:lt(E,P(o,L(T,Ke(L(L(t.fieldStrength,O),t.fieldWorldRadius),ct(t.fieldBudget),t.fieldBudget))),o)})}}),uniforms:e,fieldUniforms:t,write(n){if(n.length<48)throw RangeError(`Probe block needs 48 floats`);e.boundsMin.value.set(n[0],n[1],n[2]),e.invExtent.value.set(n[4],n[5],n[6]),e.visible.value=n[7],e.revealAxis.value.set(n[8],n[9],n[10]),e.revealWeight.value=n[11],e.revealEdge.value=n[12],e.revealSoftness.value=n[13],e.revealHalfSpan.value=n[14],e.colorRgb.value.set(n[16],n[17],n[18]),e.colorWeight.value=n[19],e.colorPosition.value.set(n[20],n[21],n[22]),e.colorFalloff.value=n[23],e.waveAmplitude.value=n[24],e.waveK.value=n[25],e.wavePhase.value=n[26],e.assetRadius.value=n[3],e.pivot.value.set(n[44],n[45],n[46]),e.pulseAmount.value=n[28],e.pulseRadius.value=n[29],e.pulsePhase.value=n[30],e.pulseWeight.value=n[31],e.noiseAmount.value=n[32],e.noiseFrequency.value=n[33],e.noisePhase.value=n[34],e.noiseWeight.value=n[35],t.fieldCentre.value.set(n[36],n[37],n[38]),t.fieldRadius.value=n[39],t.fieldStrength.value=n[40],t.fieldShape.value=n[41],t.fieldWorldRadius.value=n[42],t.fieldBudget.value=n[42]*.5}}}var vt=.85,yt=.15,bt=.4,xt=.8,St=1.8,Ct=1.9;function wt(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);return Number.isFinite(n)?n:0}var{Dyno:Tt,dynoFloat:z,dynoInt:Et,dynoSampler2DArray:Dt,dynoVec3:Ot,dynoVec4:B}=M,kt=8,At=4,V=15,jt={lineSlots:Et(kt),pulseSlots:Et(At),focusSlots:Et(V),fbmOctaves:Et(4),curlTaps:Et(12),noiseSlots:Et(4),actionSlots:Et(8),objectSlots:Et(12)},Mt=`
vec3 zeDustN(vec3 p, float t, int taps) {
  vec3 at = p * 0.7 + vec3(t * 0.05, -t * 0.04, t * 0.03);
  vec3 c = vec3(0.0);
  for (int k = 0; k < taps; k++) {
    int axis = k / 4;
    int pick = k - axis * 4;
    float way = pick < 2 ? 1.0 : -1.0;
    bool second = pick == 1 || pick == 3;
    vec3 along = axis == 0 ? vec3(1.0, 0.0, 0.0) : (axis == 1 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
    // Which potential is read, and the axis of the curl it feeds.
    int field = axis == 0 ? (second ? 2 : 1) : (axis == 1 ? (second ? 2 : 0) : (second ? 1 : 0));
    vec3 shift = field == 0 ? vec3(0.0) : (field == 1 ? vec3(31.4, 7.1, 2.9) : vec3(5.3, 47.2, 19.8));
    float n = zeNoise(at + along * (way * 0.1) + shift) * way;
    if (axis == 0) c += second ? vec3(0.0, -n, 0.0) : vec3(0.0, 0.0, n);
    else if (axis == 1) c += second ? vec3(n, 0.0, 0.0) : vec3(0.0, 0.0, -n);
    else c += second ? vec3(-n, 0.0, 0.0) : vec3(0.0, n, 0.0);
  }
  c /= 0.2;
  return c / (1.0 + length(c));
}
`,Nt=[`Noise`,`Fbm2`].map(e=>`
vec4 ze${e}4(vec3 a, vec3 b, vec3 c, vec3 d, int slots) {
  vec4 n = vec4(0.0);
  for (int k = 0; k < slots; k++) {
    float one = ze${e}(k == 0 ? a : (k == 1 ? b : (k == 2 ? c : d)));
    n = vec4(k == 0 ? one : n.x, k == 1 ? one : n.y, k == 2 ? one : n.z, k == 3 ? one : n.w);
  }
  return n;
}
`).join(``),Pt=`
float zeFbmN(vec3 p, int octaves) {
  float a = 0.5, s = 0.0;
  for (int o = 0; o < octaves; o++) { s += a * zeNoise(p); p = p * 2.03 + vec3(17.1, 9.2, 4.7); a *= 0.5; }
  return s;
}
`,H=e=>Number.isInteger(e)?`${e}.0`:`${e}`,Ft=`
vec3 zeMod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 zeMod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 zePermute(vec4 x) { return zeMod289(((x * 34.0) + 10.0) * x); }
vec4 zeTaylor(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float zeNoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = zeMod289(i);
  vec4 p = zePermute(zePermute(zePermute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec3 ns = 0.142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = zeTaylor(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float zeFbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int o = 0; o < 4; o++) { s += a * zeNoise(p); p = p * 2.03 + vec3(17.1, 9.2, 4.7); a *= 0.5; }
  return s;
}
float zeFbm2(vec3 p) { return 0.5 * zeNoise(p) + 0.25 * zeNoise(p * 2.03 + vec3(17.1, 9.2, 4.7)); }
// The flow of the fog, approved as it is. New motion uses zeCurl: plain noise
// has sinks, where the points pile up.
vec3 zeFlow(vec3 p) { return vec3(zeFbm2(p), zeFbm2(p + vec3(31.4, 7.1, 2.9)), zeFbm2(p + vec3(5.3, 47.2, 19.8))); }
// The potential of the curl: three samples of the same noise, one for each
// axis of the field.
vec3 zePotential(vec3 p) {
  return vec3(zeNoise(p), zeNoise(p + vec3(31.4, 7.1, 2.9)), zeNoise(p + vec3(5.3, 47.2, 19.8)));
}
// The curl of the potential: a field without sinks and without sources.
vec3 zeCurl(vec3 p) {
  const float e = 0.1;
  vec3 x0 = zePotential(p - vec3(e, 0.0, 0.0)), x1 = zePotential(p + vec3(e, 0.0, 0.0));
  vec3 y0 = zePotential(p - vec3(0.0, e, 0.0)), y1 = zePotential(p + vec3(0.0, e, 0.0));
  vec3 z0 = zePotential(p - vec3(0.0, 0.0, e)), z1 = zePotential(p + vec3(0.0, 0.0, e));
  return vec3((y1.z - y0.z) - (z1.y - z0.y), (z1.x - z0.x) - (x1.z - x0.z), (x1.y - x0.y) - (y1.x - y0.x)) / (2.0 * e);
}
// A short bent path: the curl gives the direction, the caller gives the
// distance. The length never passes 1, so the dust cannot run away.
vec3 zeDust(vec3 p, float t) {
  vec3 c = zeCurl(p * 0.7 + vec3(t * 0.05, -t * 0.04, t * 0.03));
  return c / (1.0 + length(c));
}
vec3 zeQuatVec(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 zeSplatNormal(vec3 s, vec4 q) {
  float m = min(s.x, min(s.y, s.z));
  vec3 n = s.z == m ? vec3(0.0, 0.0, 1.0) : (s.y == m ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  return zeQuatVec(q, n);
}
float zeHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
// The stutter of the glitch (Gabriel, 03/11): how far a broken piece is on
// its way, by dry steps and never by a smooth curve, like a computer that
// hangs. Each group draws one of five ways (h picks it and varies its
// length and its steps): 0 goes part of the way, falls back, freezes, jumps
// through and settles; 1 goes all the way at once, waits and steps back a
// little; 2 pulls further than it should and shrinks back to its place;
// 3 creeps by frozen steps; 4 goes, flashes home for an instant and goes
// again. t is the seconds since it started (0 or less: home).
float zeStutter(float t, float h) {
  float u = t / (0.6 + 0.9 * fract(h * 7.0));
  if (u <= 0.0) return 0.0;
  float way = floor(h * 5.0);
  if (way < 0.5) {
    if (u < 0.16) return 0.3 + 0.25 * h;
    if (u < 0.52) return 0.12 + 0.1 * h;
    if (u < 0.66) return 1.12;
    if (u < 0.82) return 0.86;
    return 1.0;
  }
  if (way < 1.5) {
    if (u < 0.55) return 1.0;
    if (u < 0.75) return 0.78;
    return 0.9;
  }
  if (way < 2.5) {
    if (u < 0.3) return 1.45;
    if (u < 0.6) return 1.2;
    return 1.0;
  }
  if (way < 3.5) {
    if (u < 0.2) return 0.25;
    if (u < 0.45) return 0.5;
    if (u < 0.7) return 0.75;
    return 1.0;
  }
  if (u < 0.4) return 1.0;
  if (u < 0.5) return 0.0;
  return 1.0;
}
vec3 zeHash3(vec3 p) {
  return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
}
`;function It(){let e=()=>Ot(new j);return{time:z(0),center:e(),up:Ot(new j(0,1,0)),lineZones:e(),lineWidth:z(.15),lineDissolve:z(1),lineRipple:z(.3),lineChaos:z(.35),lineGrain:z(.4),lineScatter:z(.1),lineColor:e(),lineA:Array.from({length:kt},()=>B(new N)),lineB:Array.from({length:kt},()=>B(new N)),expandZones:e(),expandProgress:z(1),expandReach:z(5),expandWidth:z(.2),expandGrain:z(.4),expandScatter:z(.1),expandColor:e(),expandRipple:z(.2),expandDissolve:z(1),lightZones:e(),lightCenter:e(),lightRadius:z(1.2),lightIntensity:z(5),lightAmbient:z(.45),lightColorA:e(),lightAmbientColor:e(),lightFill:z(0),lightPointOn:z(1),lightRingOn:z(0),lightPulses:Array.from({length:At},()=>B(new N)),lightPulseGain:B(new N),lightPulseUnit:B(new N(1,1,1,1)),lightBeam:z(0),lightBeamSoft:z(.35),lightAim:z(1),lightDirection:Ot(new j(0,0,1)),focusA:Array.from({length:V},()=>B(new N)),focusB:Array.from({length:V},()=>B(new N)),focusC:Array.from({length:V},()=>B(new N)),focusD:Array.from({length:V},()=>B(new N(.25,0,0,0))),focusCount:z(0),eye:Ot(new j),stageAmbient:z(1),nearEye:e(),nearReach:z(0),voidZones:e(),voidCenter:e(),voidStrength:z(0),voidRadius:z(.8),voidSpin:z(.6),voidDarkness:z(.6),voidRim:e(),glitchZones:e(),glitchAmount:z(.5),glitchBlock:z(.6),glitchJump:z(1),glitchStep:z(0),glitchAge:z(0),glitchRest:z(0),glitchBurst:z(0),glitchMode:z(0),glitchFlicker:z(0),glitchChaos:z(0),glitchObjCount:z(0),glitchObjMin:Array.from({length:12},()=>B(new N)),glitchObjMax:Array.from({length:12},()=>B(new N)),touchKind:z(0),touchPoint:e(),touchUnit:z(1),touchFront:z(0),touchGain:z(0),touchAge:z(0),touchRest:z(0),touchSeed:z(0),touchColor:e()}}function Lt(){let e=new ve(new Uint8Array([255,255,255,255]),1,1,1);return e.needsUpdate=!0,{maps:Array.from({length:4},()=>Dt(e)),zones:Ot(new j(1,.5,0)),ready:B(new N),on:z(0),lightMap:Dt(e),lightReady:z(0)}}var Rt=/\bfloat (lw|ew|gw|vw|xw|tw) = [^;\n]*;/g,zt={offset:`vec3`,keep:`float`,color:`vec3`,scales:`vec3`,quaternion:`vec4`};function Bt(e,t,n,r,i,a,o,s,c,l,u=!1){let d={point:`vec3`,zones:`vec3`,base:`vec3`,scales:`vec3`,quaternion:`vec4`,alive:`float`,index:`int`,frontVisible:`float`,shadowZones:`vec3`,shadowReady:`vec4`,shadowOn:`float`,lightMap:`sampler2DArray`,lightReady:`float`},f={point:e,zones:t,base:n,scales:r,quaternion:i,alive:a,index:o,frontVisible:s,shadowZones:l.zones,shadowReady:l.ready,shadowOn:l.on,lightMap:l.lightMap,lightReady:l.lightReady};l.maps.forEach((e,t)=>{d[`shadowMap${t}`]=`sampler2DArray`,f[`shadowMap${t}`]=e});for(let[e,t]of Object.entries(jt))d[e]=`int`,f[e]=t;for(let[e,t]of Object.entries(c))Array.isArray(t)?t.forEach((t,n)=>{d[`${e}${n}`]=`vec4`,f[`${e}${n}`]=t}):(d[e]=typeof t.value==`number`?`float`:t.value instanceof N?`vec4`:`vec3`,f[e]=t);return new Tt({inTypes:d,outTypes:zt,inputs:f,globals:()=>[Ft,Pt,Mt,Nt],statements:({inputs:e,outputs:t})=>{let n=t=>e[t]??`0.0`;return[(e=>u?e.replace(Rt,`float $1 = 0.0;`):e)(`{
  vec3 zp = ${n(`point`)};
  vec3 zw = ${n(`zones`)};
  vec3 zup = ${n(`up`)};
  float zt = ${n(`time`)};
  vec3 zrel = zp - ${n(`center`)};
  // The splat itself: the effects read its size and its rotation, and they
  // give the splat back changed.
  vec3 zs = ${n(`scales`)};
  vec4 zq = ${n(`quaternion`)};
  vec3 zbase = ${n(`base`)};
  float zmean2 = (zs.x + zs.y + zs.z) / 3.0;
  vec3 zoff = vec3(0.0);
  // The path of a grain: the wind carries it and the turbulence bends it. The
  // grain has its own speed, so the cloud stretches as it leaves. Every effect
  // adds its wind here, and the turbulence is worked out once, at the end.
  float zspeed = 0.5 + zeHash(zp);
  float zdust = 0.0;
  float zkeep = 1.0;
  // A point that touches the lens dissolves (Gabriel, 03/11): walking back
  // into a bush, the leaves a few centimetres from the camera never cover
  // the view. Only the last centimetres: what is in front stays whole.
  float znear = ${n(`nearReach`)};
  if (znear > 0.0) zkeep *= smoothstep(znear * 0.4, znear, length(zp - ${n(`nearEye`)}));
  // The thread of the glitch: the points that rest on the way between the
  // two places, thin and stretched along it.
  vec3 zstretch = vec3(0.0);
  float zstretchOn = 0.0;
  // The light multiplies the surface: it never paints over it. The ambient
  // of the stage (the PALCO EM PENUMBRA) is where it starts: it darkens the
  // capture outside the cones of the lights, and the G-Luz and the focos add
  // their light on top of it.
  vec3 zgain = vec3(${n(`stageAmbient`)});
  vec3 zadd = vec3(0.0);
  // How much of the splat is gone: 0 whole, 1 gone (the max of every effect).
  float zburn = 1.0 - ${n(`alive`)};
  // The shoulder of the light.
  float zshoulder = 0.0;
  // The light that falls on the point: an additive colour never paints a
  // dark area, it lights what is already there.
  float zlit = 0.15 + dot(zbase, vec3(0.2126, 0.7152, 0.0722)) * 1.4;

  // LINE: independent lines cross the zones. Each one is a straight front
  // lying across its heading; what it crosses turns into ash at a moment of
  // its own, and the ash flies with the wind of the line.
  float lw = dot(zw, ${n(`lineZones`)});
  if (lw > 0.001) {
    vec4 la[${kt}] = vec4[${kt}](${Array.from({length:kt},(e,t)=>n(`lineA${t}`)).join(`, `)});
    vec4 lb[${kt}] = vec4[${kt}](${Array.from({length:kt},(e,t)=>n(`lineB${t}`)).join(`, `)});
    float width = max(${n(`lineWidth`)}, 0.01);
    // The ripple of the front is alive: it bends the line so it never reads
    // as a bar. Its frequency is fixed: the ripple only bends the front.
    vec4 fields = zeFbm24(zp * 1.1 + vec3(0.0, zt * 0.06, 0.0), zp * 0.45 + 1.7, zp * 0.45 + 9.2, zp * 1.2 + 4.4, ${n(`noiseSlots`)});
    float ripple = fields.x * ${n(`lineRipple`)};
    // The path of a line is bent by the noise (domain warping), so it never
    // marks a straight track on the capture.
    vec2 warp = fields.yz * (0.15 + ${n(`lineChaos`)} * 1.85);
    // Every point has its own edge: the border of the path is a soft noise
    // and never a line.
    vec4 grains = zeNoise4(zp * 3.7 + 2.2, zp * 1.3 + 3.1, zp * 4.1 + 8.7, zp * 0.9 + 3.0, ${n(`noiseSlots`)});
    float edgeN = grains.x * 0.5 + 0.5;
    float drift = fields.w;
    float worn = 0.0;
    float edge = 0.0;
    // The wind of the ash: the heading of the line that burns the point.
    vec3 wind = vec3(0.0, 1.0, 0.0);
    // The grain is a fader between two fixed frequencies: it never rescales
    // the pattern of the noise when the line moves. It stays around zero, so
    // every point has its own moment.
    float gr = mix(grains.y, grains.z, ${n(`lineGrain`)});
    for (int k = 0; k < ${n(`lineSlots`)}; k++) {
      float strength = lb[k].z;
      if (strength < 0.001) continue;
      vec2 rel = vec2(zp.x, zp.z) - la[k].xy + warp;
      vec2 heading = la[k].zw;
      float along = dot(rel, heading) + ripple;
      float across = abs(dot(rel, vec2(-heading.y, heading.x)));
      float half_ = lb[k].x;
      // The ends of a line taper softly, so a line is never a cut bar.
      float body = 1.0 - smoothstep(half_ * 0.3, half_, across + ripple * half_);
      // The wake of the line: the points behind it come back, and they come
      // back gradually, not in a band.
      float wake = max(lb[k].y, 0.001);
      // The moment of the point: every one of them burns at its own time.
      float behind = -along;
      float moment = (gr + drift) * width * 2.0;
      // The ash of the line: how long the point flies before it fades.
      float ash = max(lb[k].w, 0.05);
      float burn = clamp((behind - moment) / ash, 0.0, 1.0);
      float back = clamp((behind - wake - moment) / ash, 0.0, 1.0);
      float amount = (burn - back) * strength * step(0.001, body);
      // The line is soft: each point meets the border at its own threshold,
      // so the border of the path dissolves in noise.
      float gate = smoothstep(edgeN * 0.75, edgeN * 0.75 + 0.2, body);
      amount *= gate;
      if (amount > worn) { worn = amount; wind = vec3(heading.x, 0.0, heading.y); }
      edge = max(edge, gate * (1.0 - smoothstep(0.0, width * 1.5, abs(along))) * strength);
    }
    // The line burns through the splat: the point leaves the image as the
    // front passes over it.
    float b = worn * ${n(`lineDissolve`)} * lw;
    zburn = max(zburn, b);
    // The ash flies with the wind of the line, and the curl is the expensive
    // part: only the points in transition pay for it. The scatter is in
    // metres: the ash flies a real distance and it dies soon.
    if (b > 0.01 && b < 0.99) {
      float far = b * b * ${n(`lineScatter`)};
      zoff += normalize(wind + zup * 0.4) * zspeed * far;
      zdust += far;
    }
    // The edge of the line is faint, wide and broken by the noise.
    float edgeNoise = smoothstep(-0.1, 0.5, grains.w);
    zadd += ${n(`lineColor`)} * edge * edgeNoise * lw * 0.15 * zlit;
  }

  // EXPAND: the zone is built from its centre outwards (and taken back).
  float ew = dot(zw, ${n(`expandZones`)});
  if (ew > 0.001) {
    vec3 zflat = zrel - zup * dot(zrel, zup);
    float r = length(zflat) / max(${n(`expandReach`)}, 0.001);
    float thr = r + zeFbm2(zp * 0.9 + vec3(zt * 0.02)) * ${n(`expandRipple`)};
    // The life of a grain: how long the front takes to pass over a point.
    float life = 0.5;
    // The level of the front: it reaches past every point of the zone, so
    // the dissolve always ends.
    float level = ${n(`expandProgress`)} * (1.6 + life) - (0.3 + life);
    vec4 grains = zeNoise4(zp * 1.3 + 7.3, zp * 4.1 + 2.9, zp * 0.8 + 7.7, zp, ${n(`noiseSlots`)});
    // The grain is a fader between two fixed frequencies, and every point
    // has its own moment: the softness of the front is the spread of them.
    float gr = mix(grains.x, grains.y, ${n(`expandGrain`)});
    float moment = thr + gr * ${n(`expandWidth`)};
    // How far the front has gone past this point.
    float b = clamp((moment - level) / life, 0.0, 1.0) * ${n(`expandDissolve`)} * ew;
    // The build burns through the splat too.
    zburn = max(zburn, b);
    // The ash flies outwards and a little up, on the wind of the front, and
    // the curl is only paid for by the points in transition. The scatter is
    // in metres: the ash flies a real distance and it dies soon.
    vec3 out_ = normalize(zflat + vec3(1e-4));
    if (b > 0.01 && b < 0.99) {
      float far = b * b * ${n(`expandScatter`)};
      zoff += normalize(out_ + zup * 0.6) * zspeed * far;
      zdust += far;
    }
    // The front of the build is a thin band, and the noise breaks it. Its
    // colour never depends on the softness of the front.
    float front = (1.0 - smoothstep(0.0, 0.05, abs(moment - level))) * ew;
    front *= smoothstep(-0.1, 0.5, grains.z);
    zadd += ${n(`expandColor`)} * front * 0.2 * zlit;
  }

  // LIGHT: the light falls on the surface of the splat and it multiplies it.
  // It is a point that wanders over the zone, a beam that always points at
  // the centre, or a ring of pulses that spread over the zone.
  // The zones of the light say where it stands, never who it lights: every
  // point receives the light and the penumbra.
  float gw = max(${n(`lightZones`)}.x, max(${n(`lightZones`)}.y, ${n(`lightZones`)}.z));
  if (gw > 0.001) {
    vec3 N = zeSplatNormal(zs, zq);
    vec3 Lv = ${n(`lightCenter`)} - zp;
    float d = length(Lv);
    vec3 L = Lv / max(d, 1e-4);
    // The normal is noisy and its sign is unknown: abs, and a wrap.
    float facing = mix(0.5, 1.0, abs(dot(N, L)));
    // The side of the splat the camera sees, and how sure the splat is of
    // its side: a flat splat knows it, a round or needle-like one does not
    // (lightFalloff.rigFacing runs the same numbers).
    vec3 Vg = ${n(`eye`)} - zp;
    float sideG = clamp(dot(N, Vg) / max(length(Vg), 1e-4) * 4.0, -1.0, 1.0);
    float sMin = min(zs.x, min(zs.y, zs.z));
    float sMax = max(zs.x, max(zs.y, zs.z));
    float flatG = clamp(1.0 - sMin / max(zs.x + zs.y + zs.z - sMin - sMax, 1e-6), 0.0, 1.0);
    // The lamp only lights the side of the surface that faces it: a trunk lit
    // from behind stays dark on the side the camera sees.
    float lambertG = clamp((dot(N, L) * sideG + ${H(yt)}) / ${H(1+yt)}, 0.0, 1.0);
    float faceG = mix(${H(bt)}, lambertG, flatG);
    // A pool with an end: the inverse square is windowed (Karis 2013), so past
    // its reach only the surrounding light remains and no colour reaches there.
    float reach = max(${n(`lightRadius`)}, 0.05) * 2.5;
    float x = d / reach;
    float win = clamp(1.0 - x * x * x * x, 0.0, 1.0);
    win *= win;
    float near = d / max(${n(`lightRadius`)} * 0.5, 0.01);
    float fall = win / (1.0 + near * near);
    // The light breathes unevenly, so it never looks like a lamp.
    float breath = 0.85 + 0.2 * zeNoise(vec3(zt * 0.07, 1.7, 4.3)) + 0.1 * zeNoise(vec3(zt * 0.19, 8.1, 2.2));
    // The beam: the cone always points at the centre of the zone, and it
    // reaches as far as the opening of the beam. Its edge is soft as the
    // diffusion of the beam asks.
    float cone = 1.0;
    if (${n(`lightBeam`)} > 0.001) {
      float outer = cos(mix(0.05, 1.0, ${n(`lightBeam`)}));
      cone = smoothstep(outer, mix(outer, 1.0, max(${n(`lightBeamSoft`)}, 0.02)), dot(-L, ${n(`lightDirection`)}));
      // The law of a real lamp: its aim gets its force, the ground behind it
      // gets less, and past twice the aim it is gone (aimFalloff in
      // lightFalloff.ts).
      float aimG = max(${n(`lightAim`)}, 1e-4);
      fall = 0.6 * (aimG * aimG) / max(d * d, aimG * aimG * ${H(vt*vt)}) * (1.0 - smoothstep(1.5, 2.6, d / aimG));
    }
    // The ring of the light: the wave is the strongest of the pulses.
    float wave = 0.0;
    if (${n(`lightRingOn`)} > 0.001) {
      vec4 lp[${At}] = vec4[${At}](${Array.from({length:At},(e,t)=>n(`lightPulses${t}`)).join(`, `)});
      float bend = zeFbm2(zp / max(${n(`lightPulseUnit`)}.x, 1e-6) * 0.7 + zt * 0.03) * 0.5;
      for (int k = 0; k < ${n(`pulseSlots`)}; k++) {
        float g = ${n(`lightPulseGain`)}[k];
        if (g < 0.001) continue;
        // Every pulse is measured in its own unit: one metre of the stage for
        // each one of them, so the wave follows the size of the capture.
        float pu = max(${n(`lightPulseUnit`)}[k], 1e-6);
        float rp = length(zp - lp[k].xyz) / pu + bend;
        float gap = lp[k].w / pu - rp;
        // The wave has a long tail: the light behind the front stays a long
        // time, and it decays slowly.
        float one = gap < 0.0 ? exp(-(gap * gap) / 0.04) : exp(-gap / 1.6);
        wave = max(wave, one * g / (1.0 + 0.3 * rp));
      }
    }
    // The shadow of the light of the zones: the light walks, so its shadow is
    // baked again as it walks (shadowBake.ts). The ring of the light and the
    // touch of the image take no shadow.
    float lampThrough = 1.0;
    float lampShade = dot(zw, vec3(1.0, 0.85, 0.0)) * ${n(`lightReady`)} * ${n(`frontVisible`)};
    if (lampShade > 0.001) {
      lampThrough = mix(1.0, texelFetch(${n(`lightMap`)}, splatTexCoord(${n(`index`)}), 0).x, lampShade);
    }
    // The lamp of the point and the beam: it only lights the side of the
    // surface that faces it. The 1.5 gives back the light the dark side takes away.
    vec3 lamp = ${n(`lightColorA`)} * (${n(`lightPointOn`)} * ${n(`lightIntensity`)} * fall * breath * cone * faceG * 1.5) * lampThrough;
    // The light of the point is held back past its knee, on its brightest
    // channel, so a lamp close to the people never flattens them into white
    // (pointLightLimit in lightFalloff.ts). The hottest part of the pool
    // goes toward white, like an overexposed lamp.
    float lampMax = max(lamp.r, max(lamp.g, lamp.b));
    if (lampMax > ${H(1)}) {
      float held = ${H(1)} + ${H(Ct-1)} * (1.0 - exp(-(lampMax - ${H(1)}) / ${H(Ct-1)}));
      lamp *= held / lampMax;
      lamp = mix(lamp, vec3(held), 0.25 * smoothstep(${H(1)}, ${H(Ct)}, held));
    }
    // One colour of light, and the light of the rest of the zone: the
    // ambient has its own colour and it never follows the theme. The ring
    // has no point of its own: only the pulses light the zone, plus the
    // light of support that stays while they travel.
    vec3 gain = (${n(`lightAmbient`)} + ${n(`lightFill`)}) * ${n(`lightAmbientColor`)} + lamp + ${n(`lightColorA`)} * (wave * ${n(`lightIntensity`)} * 0.5) * facing;
    zgain *= mix(vec3(1.0), gain, gw);
    zoff += N * wave * 0.02 * gw;
    zshoulder = 1.0;
  }

  // The focos: fixed lights, with the model of the G-Luz. They add to the
  // light of the point, whatever the G-Luz is doing. A foco with a cone
  // aims at a place, like a spot on a rig: below an opening of one it is a
  // cone that points at its aim, and at one it is the soft pool of today.
  if (${n(`focusCount`)} > 0.5) {
    vec4 fa[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusA${t}`)).join(`, `)});
    vec4 fb[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusB${t}`)).join(`, `)});
    vec4 fc[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusC${t}`)).join(`, `)});
    vec4 fd[${V}] = vec4[${V}](${Array.from({length:V},(e,t)=>n(`focusD${t}`)).join(`, `)});
    vec3 Nf = zeSplatNormal(zs, zq);
    // The side of the splat the camera sees, and how sure the splat is of
    // its side: a flat splat knows it, a round or needle-like one does not
    // (lightFalloff.rigFacing runs the same numbers).
    vec3 Vf = ${n(`eye`)} - zp;
    float sideF = clamp(dot(Nf, Vf) / max(length(Vf), 1e-4) * 4.0, -1.0, 1.0);
    float sMin = min(zs.x, min(zs.y, zs.z));
    float sMax = max(zs.x, max(zs.y, zs.z));
    float flatF = clamp(1.0 - sMin / max(zs.x + zs.y + zs.z - sMin - sMax, 1e-6), 0.0, 1.0);
    // The shadows of the lamps (shadowBake.ts): how much of the light of each
    // lamp gets through to this splat, baked for the place of the lamp, four
    // lamps to a texel. FRENTE takes the whole shadow, MEIO half of it and
    // FUNDO none, and they go with the people when the FRENTE dissolves.
    // Only the light the lamps add is shadowed: the capture stays as it is.
    float shadeOn = dot(zw, ${n(`shadowZones`)}) * ${n(`shadowOn`)} * ${n(`frontVisible`)};
    vec4 shade0 = vec4(1.0), shade1 = vec4(1.0), shade2 = vec4(1.0), shade3 = vec4(1.0);
    if (shadeOn > 0.001) {
      ivec3 shadeAt = splatTexCoord(${n(`index`)});
      vec4 shadeReady = ${n(`shadowReady`)} * shadeOn;
      shade0 = mix(vec4(1.0), texelFetch(${n(`shadowMap0`)}, shadeAt, 0), shadeReady.x);
      shade1 = mix(vec4(1.0), texelFetch(${n(`shadowMap1`)}, shadeAt, 0), shadeReady.y);
      shade2 = mix(vec4(1.0), texelFetch(${n(`shadowMap2`)}, shadeAt, 0), shadeReady.z);
      shade3 = mix(vec4(1.0), texelFetch(${n(`shadowMap3`)}, shadeAt, 0), shadeReady.w);
    }
    vec3 sum = vec3(0.0);
    vec3 rig = vec3(0.0);
    for (int k = 0; k < ${n(`focusSlots`)}; k++) {
      if (fb[k].w < 0.5) continue;
      vec3 Lf = fa[k].xyz - zp;
      float df = length(Lf);
      vec3 Lu = Lf / max(df, 1e-4);
      float size = max(fa[k].w, 0.05);
      float xf = df / (size * 6.0);
      float win = clamp(1.0 - xf * xf * xf * xf, 0.0, 1.0);
      win *= win;
      float nearF = df / (size * 0.5);
      float facing = mix(0.5, 1.0, abs(dot(Nf, Lu)));
      float pool = win / (1.0 + nearF * nearF);
      float aimF = fd[k].y;
      if (fc[k].w > -1.5) {
        // The cone of the foco: it only lights what is inside it, as far as it reaches.
        float cosA = dot(-Lu, fc[k].xyz);
        float cone = smoothstep(fc[k].w, mix(fc[k].w, 1.0, fd[k].x), cosA);
        pool = 0.7 * cone * win;
        if (aimF > 0.0) {
          // A lamp of the rig falls off with the square of the distance: its
          // aim gets its force, the ground behind it gets less (aimFalloff
          // in lightFalloff.ts). Near the lamp the law is clamped.
          pool = (aimF * aimF) / max(df * df, aimF * aimF * ${H(vt*vt)}) * cone * win;
          // And it lights the side of the surface that faces it: a trunk
          // lit from behind stays dark on the side the camera sees, and the
          // ground only grazed by a low lamp takes little (rigFacing).
          float lambert = clamp((dot(Nf, Lu) * sideF + ${H(yt)}) / ${H(1+yt)}, 0.0, 1.0);
          facing = mix(${H(bt)}, lambert, flatF);
        }
      }
      // The light of this lamp that gets through: its texture by the four
      // lamps it belongs to, its channel by its place among them (selects,
      // not an indexed array, which Direct3D compiles slowly).
      vec4 shadeK = k < 4 ? shade0 : (k < 8 ? shade1 : (k < 12 ? shade2 : shade3));
      int shadeC = k - (k / 4) * 4;
      float through = shadeC == 0 ? shadeK.x : (shadeC == 1 ? shadeK.y : (shadeC == 2 ? shadeK.z : shadeK.w));
      if (aimF > 0.0) rig += fb[k].rgb * pool * facing * through;
      else sum += fb[k].rgb * pool * facing * through;
    }
    // The light of the rig is held back past its knee, on its brightest
    // channel, so eleven lamps on the people never flatten them into white
    // and the hue of the mix stays (rigLightLimit in lightFalloff.ts).
    float rigMax = max(rig.r, max(rig.g, rig.b));
    if (rigMax > ${H(xt)}) {
      rig *= (${H(xt)} + ${H(St-xt)} * (1.0 - exp(-(rigMax - ${H(xt)}) / ${H(St-xt)}))) / rigMax;
    }
    zgain += sum + rig;
    zshoulder = 1.0;
  }

  // VOID: a black hole that pulls what is near into it, with a slow turn, and
  // lets it go again. The points become grains as they fall.
  float vw = dot(zw, ${n(`voidZones`)});
  if (vw > 0.001 && ${n(`voidStrength`)} > 0.001) {
    vec3 toward = ${n(`voidCenter`)} - zp;
    float dist = length(toward);
    float reach = max(${n(`voidRadius`)}, 0.001);
    float a = clamp(${n(`voidStrength`)} * 1.6 - dist / (reach * 3.0) + zeFbmN(zp * 1.5 + zt * 0.1, ${n(`fbmOctaves`)}) * 0.35, 0.0, 1.0) * vw;
    zoff += toward * a * a + cross(zup, toward) * a * (1.0 - a) * ${n(`voidSpin`)};
    zburn = max(zburn, a);
    zgain *= 1.0 - a * ${n(`voidDarkness`)};
    zadd += ${n(`voidRim`)} * a * (1.0 - a) * 0.5;
  }

  // GLITCH: whole pieces of the Gaussian travel to the wrong place for an
  // instant. A bug, not a shake: one axis, by whole steps, with no colour.
  // A fifth of the points of a broken piece stay on the way: they are a
  // thread of stretched points between the two places.
  float xw = dot(zw, ${n(`glitchZones`)});
  if (xw > 0.001 && ${n(`glitchBurst`)} > 0.001) {
    float seed = ${n(`glitchStep`)};
    // Pieces of uneven size: a big cell decides the size of its pieces.
    float size = max(${n(`glitchBlock`)}, 0.05);
    float coarse = zeHash(floor(zp / (size * 2.0)) + 4.7);
    size *= coarse > 0.6 ? 2.0 : (coarse > 0.25 ? 1.0 : 0.5);
    vec3 cell = floor(zp / size);
    float broken = step(1.0 - ${n(`glitchAmount`)} * 0.6, zeHash(cell + seed * 1.37));
    // The objects Gabriel marked: with any, the glitch breaks only them and
    // every object is one whole piece (its own cell, its own size).
    vec3 objLo = vec3(0.0);
    vec3 objHi = vec3(0.0);
    if (${n(`glitchObjCount`)} > 0.5) {
      vec4 omin[12] = vec4[12](${Array.from({length:12},(e,t)=>n(`glitchObjMin${t}`)).join(`, `)});
      vec4 omax[12] = vec4[12](${Array.from({length:12},(e,t)=>n(`glitchObjMax${t}`)).join(`, `)});
      float found = -1.0;
      for (int k = 0; k < ${n(`objectSlots`)}; k++) {
        if (float(k) >= ${n(`glitchObjCount`)} || found > -0.5) continue;
        if (all(greaterThanEqual(zp, omin[k].xyz)) && all(lessThanEqual(zp, omax[k].xyz))) {
          found = float(k);
          objLo = omin[k].xyz;
          objHi = omax[k].xyz;
        }
      }
      vec3 extent = objHi - objLo;
      cell = vec3(found * 7.0 + 101.0, 13.0, 5.0);
      size = max(max(extent.x, extent.y), extent.z) * 0.5;
      broken = found > -0.5 ? step(1.0 - ${n(`glitchAmount`)}, zeHash(cell + seed * 1.37)) : 0.0;
    }
    if (broken > 0.5 && xw > 0.5) {
      vec3 dir = zeHash3(cell * 1.7 + seed * 2.1) - 0.5;
      vec3 a = abs(dir);
      vec3 axis = a.x >= a.y && a.x >= a.z ? vec3(1.0, 0.0, 0.0) : (a.y >= a.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
      float hops = 1.0 + floor(zeHash(cell + seed * 0.7) * 3.0);
      vec3 jumpTo = axis * sign(dot(dir, axis)) * hops * size * ${n(`glitchJump`)} * 0.5;
      float late = zeHash(cell + 7.7) * 0.3;
      // The actions of the burst (Gabriel, 03/11): the burst is a run of
      // actions. Every action draws a new group of pieces over the whole
      // capture (a piece may take part in one action and sit out the next)
      // and breaks them or mends them together. The groups are never fixed.
      // The CAOS sets how often the actions come (one every 9 s at 0, every
      // 5 s at 1), how many pieces each takes (all at 0, about half at 1) and
      // how much the jump of each piece varies; at 0 every action takes every
      // piece, breaking and mending in turn. The three kinds share these
      // actions and differ only in how a piece changes: DESLOCAR stutters
      // there, TELEPORTE is there at once, CORROMPER slides its blocks.
      float chaos = ${n(`glitchChaos`)};
      float slotLen = mix(9.0, 5.0, chaos);
      float share = mix(1.0, 0.45, chaos);
      float now = ${n(`glitchAge`)};
      float slot = floor(now / slotLen);
      // The last action this piece took part in, and the one before it.
      float lastN = -1.0;
      float prevN = -1.0;
      float lastStart = 0.0;
      for (int k = 0; k < ${n(`actionSlots`)}; k++) {
        float n = slot - float(k);
        if (n < 0.0) break;
        float starts = n * slotLen + zeHash(vec3(n, seed, 61.7)) * slotLen * 0.3;
        if (starts > now) continue;
        if (zeHash(cell + vec3(n * 3.1, seed, 71.3)) < share) {
          if (lastN < 0.0) { lastN = n; lastStart = starts; }
          else { prevN = n; break; }
        }
      }
      // What an action leaves a piece at: home (0) or broken. A piece has
      // one jump of its own (a little longer or shorter than the
      // DESLOCAMENTO with the CAOS), so a second break leaves it where it
      // is: only a mend moves it again.
      float pieceJump = mix(1.0, 0.85 + 0.5 * zeHash(cell + vec3(23.9, seed, 4.1)), chaos);
      float lastAt = 0.0;
      float prevAt = 0.0;
      if (lastN > -0.5) {
        float broke = chaos < 0.01 ? 1.0 - mod(lastN, 2.0) : step(zeHash(vec3(lastN, seed, 83.1)), 0.55);
        lastAt = broke * pieceJump;
      }
      if (prevN > -0.5) {
        float broke = chaos < 0.01 ? 1.0 - mod(prevN, 2.0) : step(zeHash(vec3(prevN, seed, 83.1)), 0.55);
        prevAt = broke * pieceJump;
      }
      if (${n(`glitchMode`)} < 0.5) {
        // DESLOCAR: the piece moves with one dry stutter, and at the end of
        // the burst it stutters home.
        float way = zeHash(vec3(lastN, seed, 41.3));
        float ease = lastN < -0.5 ? 0.0 : mix(prevAt, lastAt, zeStutter(now - lastStart, way));
        // At the end of the burst every piece stutters home.
        ease *= clamp(zeStutter(${n(`glitchRest`)}, zeHash(vec3(seed, 53.9, 2.0))), 0.0, 1.0);
        // About a fifth of the points are the thread: each one rests
        // somewhere on the path, and it stretches along it.
        float threadPick = zeHash(zp * 3.1 + 2.7);
        if (threadPick < 0.2) {
          float t = zeHash(zp * 5.7 + 1.3);
          zoff += jumpTo * ease * t;
          float span = min(length(jumpTo) * 0.25, 0.35) * ease;
          float thin = min(zmean2, 0.01);
          zstretch = max(axis * span, vec3(thin));
          zstretchOn = ease;
        } else {
          zoff += jumpTo * ease;
        }
      } else {
        // TELEPORTE and CORROMPER (second version, 03/11). The first one let
        // every broken piece blink in place on a beat of its own, a third of
        // the frame at once: Gabriel found it messy, it dirtied the image.
        // Now a piece changes only at an action, at once, and holds; the
        // PISCADA only blinks it a few times between its two states at the
        // moment it changes, like a bad frame, then it is still.
        float since = ${n(`glitchAge`)} - lastStart;
        float rate = ${n(`glitchFlicker`)};
        float flick = rate > 0.001 && since < 0.1 + 0.35 * rate ? step(0.5, fract(since * (6.0 + 10.0 * rate) + 0.25)) : 1.0;
        float at = lastN < -0.5 ? 0.0 : mix(prevAt, lastAt, flick);
        // At the end of the burst every piece is home at once.
        at *= step(late * 0.5, ${n(`glitchRest`)});
        if (${n(`glitchMode`)} < 1.5) {
          // TELEPORTE: the whole piece is at its wrong place at once, on one
          // axis, and it stays there until an action brings it home.
          zoff += jumpTo * at;
        } else {
          // CORROMPER: the piece keeps its place, but its blocks (a quarter of
          // its size) slide by whole blocks, mostly sideways, like the macro
          // blocks of a broken video: the image of each block stays whole, so
          // the corruption reads as blocks and never as noise.
          float block = size * 0.25;
          vec3 sub = floor(zp / block);
          vec3 sh = zeHash3(sub * 1.3 + vec3(lastN * 2.7 + 9.1, seed, 5.3));
          vec3 subAxis = sh.y < 0.6 ? vec3(1.0, 0.0, 0.0) : (sh.y < 0.8 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0));
          float steps = floor(sh.z * 5.0) - 2.0;
          zoff += subAxis * steps * block * step(0.4, sh.x) * at;
        }
      }
    }
  }

  // TOUCH: the finger on the image (touchEffect.ts). The matter answers where
  // it was touched and the answer travels away from the finger, like the
  // pulse of the light does. Everything is measured in metres from the point
  // of the touch, so it is the same on every capture.
  float tw = ${n(`touchKind`)};
  if (tw > 0.001) {
    float tu = max(${n(`touchUnit`)}, 1e-6);
    vec3 trel = zp - ${n(`touchPoint`)};
    float tlen = length(trel);
    float td = tlen / tu;
    if (tw < 1.5) {
      // The wave of the expansion: a front leaves the finger and what it
      // crosses comes apart in grains, each point at its own moment, flies a
      // little on the wind of the front and comes back behind it. The image
      // is whole before the front and whole again after it.
      float tg = ${n(`touchGain`)};
      float bend = zeFbm2(zp / tu * 0.7 + 2.3) * 0.3;
      float gap = ${n(`touchFront`)} - td - bend;
      if (gap > -0.5 && tg > 0.001) {
        // The moment of the point stands still in time: a point never blinks.
        float own = zeNoise(zp / tu * 3.7 + 5.1);
        float g = gap + own * 0.18;
        // A short attack ahead of the front and a long fall behind it.
        float env = g < 0.0 ? exp(-(g * g) / 0.012) : exp(-g / 0.5);
        float reach = tg / (1.0 + 0.2 * td);
        float b = clamp(env * reach * 1.15, 0.0, 1.0) * 0.92;
        zburn = max(zburn, b);
        if (b > 0.01) {
          float far = b * b * 0.6 * tu;
          zoff += normalize(trel / max(tlen, 1e-5) + zup * 0.6) * zspeed * far;
          zdust += far * 0.6;
        }
        // The front itself: a thin line of the colour of the expansion that
        // lights what is there.
        zadd += ${n(`touchColor`)} * exp(-(g * g) / 0.006) * reach * 0.3 * zlit;
      }
    } else if (td < 2.0) {
      // The glitch under the finger, with the technique of the GLITCH above:
      // whole pieces of uneven size jump on one axis by steps of their own
      // size, by dry stutters, and some of their points are the thread of
      // the way. The break starts under the finger and spreads: every piece
      // leaves at its own moment, stays out for its own time and stutters home.
      float seed = ${n(`touchSeed`)};
      float size = 0.22 * tu;
      size *= zeHash(floor(zp / (size * 4.0)) + seed) > 0.55 ? 2.0 : 1.0;
      vec3 cell = floor(zp / size);
      // The piece is judged by its centre, so it moves whole.
      float cd = length((cell + 0.5) * size - ${n(`touchPoint`)}) / tu;
      vec3 h = zeHash3(cell * 1.7 + seed * 2.1);
      float chance = (1.0 - smoothstep(0.25, 1.7, cd)) * 0.9;
      if (h.x < chance) {
        vec3 dir = zeHash3(cell * 2.3 + seed * 0.7) - 0.5;
        vec3 a = abs(dir);
        vec3 axis = a.x >= a.y && a.x >= a.z ? vec3(1.0, 0.0, 0.0) : (a.y >= a.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
        float hops = h.y > 0.7 ? 2.0 : 1.0;
        vec3 jumpTo = axis * sign(dot(dir, axis)) * hops * size * 0.5;
        float starts = cd * 0.22 + h.y * 0.25;
        float ends = starts + 0.9 + 0.9 * h.z;
        float now = ${n(`touchAge`)};
        float ease = zeStutter(now - starts, h.z) * clamp(zeStutter(ends - now, h.y), 0.0, 1.0);
        // At the end of the touch every piece is home.
        ease *= clamp(zeStutter(${n(`touchRest`)}, h.x), 0.0, 1.0);
        if (zeHash(zp * 3.1 + 2.7) < 0.14) {
          zoff += jumpTo * ease * zeHash(zp * 5.7 + 1.3);
          float span = min(length(jumpTo) * 0.25, 0.35 * tu) * min(ease, 1.0);
          zstretch = max(axis * span, vec3(min(zmean2, 0.01)));
          zstretchOn = max(zstretchOn, min(ease, 1.0));
        } else {
          zoff += jumpTo * ease;
        }
      }
    }
  }

  if (zdust > 0.0) zoff += zeDustN(zp, zt, ${n(`curlTaps`)}) * 0.7 * zdust;

  // The splat that comes out: it becomes a grain early and it stays one, and
  // the fade comes last.
  float zmean = zmean2;
  vec3 zoutScales = mix(zs, vec3(min(zmean, 0.012)), min(zburn * 4.0, 1.0));
  // The thread of the glitch: it is stretched along the way and it is thin,
  // so it never multiplies the overdraw of the image.
  zoutScales = mix(zoutScales, zstretch, zstretchOn);
  // A stretched point has no rotation of its own: the axes of the splat are
  // the axes of the thread.
  vec4 zoutQuat = mix(zq, vec4(0.0, 0.0, 0.0, 1.0), step(0.5, zstretchOn));
  // Only some grains fly: the others go out early. The cloud stays made of
  // grains and never closes into a white smoke.
  float zflies = step(zeHash(zp * 1.7 + 4.1), 0.35);
  zkeep *= 1.0 - smoothstep(mix(0.2, 0.6, zflies), mix(0.4, 1.0, zflies), zburn);
  vec3 zc = zbase * zgain + zadd;
  if (zshoulder > 0.5) {
    // One shoulder for the whole colour, on its biggest channel: a red light
    // on a bright point stays red instead of going white, because the three
    // channels are scaled together and never clipped apart.
    float zm = max(zc.r, max(zc.g, zc.b));
    if (zm > 0.8) zc *= (0.8 + 0.2 * (1.0 - exp(-(zm - 0.8) / 0.2))) / zm;
  }

  ${t.offset??`vec3 zunusedOffset`} = zoff;
  ${t.keep??`float zunusedKeep`} = zkeep;
  ${t.color??`vec3 zunusedColor`} = zc;
  ${t.scales??`vec3 zunusedScales`} = zoutScales;
  ${t.quaternion??`vec4 zunusedQuaternion`} = zoutQuat;
}`)]}}).outputs}function Vt(e){let t=[e.lineZones.value,e.expandZones.value,e.lightZones.value,e.voidZones.value,e.glitchZones.value];return e.touchKind.value!==0||t.some(e=>e.x!==0||e.y!==0||e.z!==0)}var{combineGsplat:Ht,Dyno:Ut,dynoBlock:Wt,dynoFloat:U,dynoVec3:Gt,mul:Kt,split:qt,splitGsplat:Jt,Gsplat:Yt}=M,Xt=16e3,Zt=2400,Qt=.06,$t=.35,en=2.2,tn=.3;function nn(e){return 1/Math.max(1,e/tn)**1.6}var rn=.6;function an(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function on(e){return`  // The light of the scene on the fog: the penumbra dims the points and the
  // lamp of the zones lights them. With no lamp the fog keeps its colour.
  vec3 flight = vec3(${e.stageAmbient});
  if (${e.lightOn} > 0.001) {
    vec3 fl = ${e.lightCenter} - fpos;
    float fd = length(fl);
    float fgain;
    if (${e.lightBeam} > 0.001) {
      float fouter = cos(mix(0.05, 1.0, ${e.lightBeam}));
      float fcone = smoothstep(fouter, mix(fouter, 1.0, max(${e.lightBeamSoft}, 0.02)), dot(-fl / max(fd, 1e-4), ${e.lightDirection}));
      float faim = max(${e.lightAim}, 1e-4);
      fgain = 0.45 * fcone * (faim * faim) / max(fd * fd, faim * faim * 0.7225) * (1.0 - smoothstep(1.5, 2.6, fd / faim));
    } else {
      float fx = fd / (max(${e.lightRadius}, 0.05) * 2.5);
      float fwin = clamp(1.0 - fx * fx * fx * fx, 0.0, 1.0);
      float fnear = fd / max(${e.lightRadius} * 0.5, 0.01);
      fgain = 0.6 * fwin * fwin / (1.0 + fnear * fnear);
    }
    vec3 flamp = ${e.lightColor} * fgain;
    float fmost = max(flamp.r, max(flamp.g, flamp.b));
    flamp /= 1.0 + 0.7 * fmost;
    flight *= mix(vec3(1.0), ${e.lightAmbient} + flamp, ${e.lightOn});
  }
`}function sn(){let e={center:Gt(new j),radius:U(1),squash:Gt(new j(1,1,1)),color:Gt(new j(1,1,1)),amount:U(0),softness:U(.35),softOpacity:U(1),drift:U(.25),time:U(0),cover:U(0),inner:U(0),outer:U(1),gapAt:U(0),gap:U(0),stageAmbient:U(1),lightOn:U(0),lightAmbient:Gt(new j(1,1,1)),lightCenter:Gt(new j),lightRadius:U(1),lightColor:Gt(new j),lightBeam:U(0),lightBeamSoft:U(.35),lightDirection:Gt(new j(0,0,1)),lightAim:U(1)};return{modifier:Wt({gsplat:Yt},{gsplat:Yt},({gsplat:t})=>{if(!t)throw Error(`fog modifier: missing gsplat input`);let n=Jt(t).outputs,r=new Ut({inTypes:{seed:`vec3`,center:`vec3`,radius:`float`,squash:`vec3`,drift:`float`,time:`float`,cover:`float`,inner:`float`,outer:`float`,gapAt:`float`,gap:`float`,tint:`vec3`,shade:`float`,stageAmbient:`float`,lightOn:`float`,lightAmbient:`vec3`,lightCenter:`vec3`,lightRadius:`float`,lightColor:`vec3`,lightBeam:`float`,lightBeamSoft:`float`,lightDirection:`vec3`,lightAim:`float`},outTypes:{position:`vec3`,fade:`float`,rgb:`vec3`},inputs:{seed:n.center,center:e.center,radius:e.radius,squash:e.squash,drift:e.drift,time:e.time,cover:e.cover,inner:e.inner,outer:e.outer,gapAt:e.gapAt,gap:e.gap,tint:e.color,shade:qt(n.rgb).outputs.x,stageAmbient:e.stageAmbient,lightOn:e.lightOn,lightAmbient:e.lightAmbient,lightCenter:e.lightCenter,lightRadius:e.lightRadius,lightColor:e.lightColor,lightBeam:e.lightBeam,lightBeamSoft:e.lightBeamSoft,lightDirection:e.lightDirection,lightAim:e.lightAim},globals:()=>[Ft],statements:({inputs:e,outputs:t})=>[`{
  vec3 fs = ${e.seed};
  float fr = max(${e.radius}, 0.001);
  vec3 fb = fs;
  float fall = exp(-dot(fs, fs) * 0.5);
  if (${e.cover} > 0.5) {
    float fa = atan(fs.z, fs.x);
    float fk = clamp(length(fs.xz) / 1.8, 0.0, 1.0);
    float fring = mix(${e.inner}, ${e.outer} - ${e.gap}, fk);
    if (fring > ${e.gapAt}) fring += ${e.gap};
    fring /= fr;
    fb = vec3(cos(fa) * fring, fs.y * 0.35, sin(fa) * fring);
    fall = 1.0 - smoothstep(0.85, 1.0, fk);
  }
  float ft = ${e.time};
  vec3 fflow = zeFlow(fb * 0.7 + vec3(ft * 0.13, ft * 0.09, -ft * 0.11));
  float fturn = sin(ft * 0.05 + zeHash(fs) * 6.2831) * 0.15;
  vec3 fswirl = vec3(-fb.z, 0.0, fb.x) * fturn;
  vec3 foff = fb + (fflow * 1.6 + fswirl) * ${e.drift};
  vec3 fpos = ${e.center} + foff * ${e.squash} * fr;
  ${t.position??`vec3 funusedPosition`} = fpos;
${on(e)}  float fcrest = zeFbm2(fb * 0.9 + vec3(ft * 0.07));
  float fbreathe = clamp(0.6 + fcrest * 1.2, 0.0, 1.2);
  ${t.fade??`float funusedFade`} = fall * fbreathe;
  // Self shading: the same density a little toward the light. Less of it there means the point is on the lit crest of a billow.
  float fover = zeFbm2((fb + vec3(0.2, 0.5, 0.15)) * 0.9 + vec3(ft * 0.07));
  float fself = clamp(0.5 + (fcrest - fover) * 1.7, 0.0, 1.0);
  float fhigh = smoothstep(-0.9, 0.9, fs.y);
  float flit = fself * mix(0.45, 1.0, fhigh);
  float fthin = 0.35 + 0.65 * fall * fbreathe;
  vec3 fpale = mix(${e.tint}, vec3(1.0), 0.5);
  vec3 fcolor = mix(${e.tint} * 0.42, fpale, flit) * ${e.shade} * mix(fthin, 1.0, 0.5) * flight;
  // A lit point never passes white: one channel cut alone would turn it yellow or pink.
  ${t.rgb??`vec3 funusedRgb`} = fcolor / max(1.0, max(fcolor.r, max(fcolor.g, fcolor.b)));
}`]}).outputs,i=Kt(Kt(Kt(e.amount,n.opacity),r.fade),e.softOpacity),a=Kt(n.scales,Kt(e.radius,e.softness));return{gsplat:Ht({gsplat:t,center:r.position,scales:a,rgb:r.rgb,opacity:i})}}),uniforms:e}}var cn=class{mesh;packed;uniforms;appliedVersion=NaN;appliedColor=[NaN,NaN,NaN];moved=!1;lastSeconds=NaN;phase=0;wanderPhase=0;fade=0;fadeAt=NaN;constructor(e){let t=an(20261030),n=new ue({maxSplats:0}),r=new j,i=new j,a=new we,o=new je,s=new Me;for(let e=0;e<Xt;e+=1){let c=e<Zt,l=c?.35:.8,u=0,d=0,f=0;do{let e=Math.sqrt(-2*Math.log(Math.max(1e-9,t()))),n=Math.sqrt(-2*Math.log(Math.max(1e-9,t()))),r=t()*Math.PI*2,i=t()*Math.PI*2;u=e*Math.cos(r)*l,d=e*Math.sin(r)*l,f=n*Math.cos(i)*l}while(u*u+d*d+f*f>en*en);r.set(u,d,f);let p=c?.02+t()*.05:.18+t()*.35;i.set(p*(.6+t()*.8),p*(.6+t()*.8),p*(.6+t()*.8)),a.setFromEuler(s.set(t()*Math.PI,t()*Math.PI,t()*Math.PI));let m=c?.85+t()*.15:.6+t()*.4;o.setRGB(m,m,m),n.pushSplat(r,i,a,c?$t:Qt,o)}let{modifier:c,uniforms:l}=sn();this.mesh=new ge({packedSplats:n,objectModifiers:[c],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh),this.packed=n,this.uniforms=l}localCenter=new j;localRadius=1;placedKey=``;glide=null;place(e,n){let r=t.zones,i=this.mesh.parent,a=r?[r.center[0],r.center[1],r.center[2]]:[0,0,0],o=r?.front??1,s=r?.middle??2,c=e=>e===`front`?[0,o]:e===`middle`?[o,s]:[s,s*1.5],l=d(e),u=[`front`,`middle`,`back`].filter(e=>l[e]),f=u[0]??`front`,p=u[u.length-1]??`front`,m=c(f)[0],h=c(p)[1],g=u.length===2&&f===`front`&&p===`back`?s-o:0,_=g>0?o:0,v=e.offset[0],y=e.offset[2],b=e.radius,x=[...e.squash],S=e.mode===`cover`;if(S)b=Math.max(.4,(h-m)*.5),x[0]=1,x[1]=1,x[2]=1,v=0,y=0;else if(e.mode===`wander`){let t=(m+h)/2,r=(h-m)/2;this.wanderPhase+=n*e.wanderSpeed/Math.max(.3,t);let i=this.wanderPhase+Math.sin(this.wanderPhase*.6)*.8,a=t+r*.7*Math.sin(this.wanderPhase*.8+1.3);v=Math.cos(i)*a,y=Math.sin(i)*a}else{let t=u.length===1&&f===`front`?0:(m+h)/2,n=(r?.audience??0)*Math.PI/180;v=-Math.sin(n)*t+e.offset[0],y=-Math.cos(n)*t+e.offset[2]}let C=Math.max(1e-6,i?.scale.x??1),w=new j(a[0]+v,a[1]+e.offset[1],a[2]+y);i&&(i.updateMatrixWorld(),i.worldToLocal(w));let T=this.glide??{x:w.x,y:w.y,z:w.z,radius:b,inner:m,outer:h},E=this.glide?1-Math.exp(-Math.max(0,n)/rn):1,D=(e,t)=>Math.abs(t-e)<1e-5?t:e+(t-e)*E;T.x=D(T.x,w.x),T.y=D(T.y,w.y),T.z=D(T.z,w.z),T.radius=D(T.radius,b),T.inner=D(T.inner,m),T.outer=D(T.outer,h),this.glide=T,w.set(T.x,T.y,T.z),b=T.radius,this.uniforms.cover.value=+!!S,this.uniforms.inner.value=T.inner/C,this.uniforms.outer.value=T.outer/C,this.uniforms.gapAt.value=_/C,this.uniforms.gap.value=g/C;let O=`${w.x},${w.y},${w.z},${b},${x},${S},${T.inner},${T.outer},${_},${g}`;return O!==this.placedKey&&(this.placedKey=O,this.localCenter.copy(w),this.localRadius=b/C,this.uniforms.center.value.copy(w),this.uniforms.radius.value=Math.max(.001,this.localRadius),this.uniforms.squash.value.set(...x),!0)}update(e,t,n,r,i){let a=this.appliedVersion!==t,o=Number.isNaN(this.fadeAt)?0:Math.max(0,Math.min(.25,n-this.fadeAt));this.fadeAt=n;let c=this.fade;this.fade=le(`fog`,this.fade,e.active&&e.amount>0,o);let l=this.fade!==c;if((a||l)&&(this.uniforms.amount.value=Math.max(0,Math.min(1,e.amount))*s(this.fade),this.mesh.visible=this.fade>0),a){let n=this.uniforms;n.softness.value=Math.max(.01,e.softness),n.softOpacity.value=nn(n.softness.value),n.drift.value=Math.max(0,e.drift),this.appliedVersion=t}if((a||this.appliedColor[0]!==r[0]||this.appliedColor[1]!==r[1]||this.appliedColor[2]!==r[2])&&(this.uniforms.color.value.set(r[0],r[1],r[2]),this.appliedColor=[r[0],r[1],r[2]]),!this.mesh.visible)return a;let u=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,n-this.lastSeconds));return this.lastSeconds=n,this.moved=this.place(e,u)||a||l,this.phase+=u*e.speed,this.uniforms.time.value=this.phase,i&&this.copyLight(i),this.mesh.updateVersion(),!0}copyLight(e){let t=this.uniforms;t.stageAmbient.value=e.stageAmbient.value;let n=e.lightZones.value;t.lightOn.value=Math.max(n.x,n.y,n.z),t.lightAmbient.value.copy(e.lightAmbientColor.value).multiplyScalar(e.lightAmbient.value+e.lightFill.value),t.lightCenter.value.copy(e.lightCenter.value),t.lightRadius.value=e.lightRadius.value,t.lightBeam.value=e.lightBeam.value,t.lightBeamSoft.value=e.lightBeamSoft.value,t.lightDirection.value.copy(e.lightDirection.value),t.lightAim.value=e.lightAim.value,t.lightColor.value.copy(e.lightColorA.value).multiplyScalar(e.lightIntensity.value*e.lightPointOn.value)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}},ln=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,un=`
uniform float uCell, uLine, uFade, uBright;
uniform vec3 uColor, uCamera;
varying vec3 vWorld;

// The pristine grid of Ben Golus: the line keeps its width in the world, is
// anti-aliased by the derivatives, and fades to its average coverage far
// away, so the distance never shimmers.
float zeGrid(vec2 uv, float lineWidth) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec2 deriv = vec2(length(vec2(dx.x, dy.x)), length(vec2(dx.y, dy.y)));
  vec2 target = vec2(lineWidth);
  vec2 draw = clamp(target, deriv, vec2(0.5));
  vec2 aa = max(deriv, vec2(1e-6)) * 1.5;
  vec2 g = 1.0 - abs(fract(uv) * 2.0 - 1.0);
  // GLSL leaves smoothstep undefined with reversed edges: invert it instead.
  vec2 c = 1.0 - smoothstep(draw - aa, draw + aa, g);
  c *= clamp(target / draw, 0.0, 1.0);
  c = mix(c, target, clamp(deriv * 2.0 - 1.0, 0.0, 1.0));
  return mix(c.x, 1.0, c.y);
}

void main() {
  // Close to the origin of the grid, so far squares keep their precision.
  // The offset is a whole number of big squares: the lines of the grid
  // never walk when the camera crosses a small one.
  vec2 offset = floor(uCamera.xz / (uCell * 10.0)) * 10.0;
  vec2 uv = vWorld.xz / uCell - offset;
  float minor = zeGrid(uv, uLine);
  float major = zeGrid(uv / 10.0, uLine * 0.12);
  float line = max(minor * 0.55, major);
  float dist = length(vWorld.xz - uCamera.xz);
  float fade = 1.0 - smoothstep(uFade * 0.3, uFade, dist);
  gl_FragColor = vec4(uColor * uBright, line * fade);
}
`,dn=class{mesh;geometry;material;uniforms;fade=0;fadeAt=NaN;constructor(){this.geometry=new De(1,1),this.uniforms={uCell:{value:1},uLine:{value:.02},uFade:{value:25},uBright:{value:.6},uColor:{value:new j(.75,.75,.8)},uCamera:{value:new j}},this.material=new ye({uniforms:this.uniforms,vertexShader:ln,fragmentShader:un,transparent:!0,depthWrite:!1,depthTest:!1,side:2,toneMapped:!1}),this.mesh=new xe(this.geometry,this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,this.mesh.visible=!1}update(e,t,n,r){let i=k.now()/1e3,a=Number.isNaN(this.fadeAt)?0:Math.max(0,Math.min(.25,i-this.fadeAt));this.fadeAt=i,this.fade=le(`world`,this.fade,e.active,a),this.mesh.visible=this.fade>0;let o=this.uniforms;o.uCell.value=Math.max(.001,e.cell),o.uLine.value=Math.max(1e-4,e.line),o.uFade.value=Math.max(.1,e.distance),o.uBright.value=Math.max(0,e.brightness)*s(this.fade),o.uColor.value.set(r[0],r[1],r[2]),o.uCamera.value.copy(t);let c=e.distance*2.2;this.mesh.position.set(t.x,n+e.height,t.z),this.mesh.scale.set(c,c,1)}dispose(){this.mesh.parent?.remove(this.mesh),this.geometry.dispose(),this.material.dispose()}},{combineGsplat:fn,Dyno:pn,dynoBlock:mn,dynoFloat:hn,dynoVec3:gn,dynoVec4:_n,mul:vn,splitGsplat:yn,Gsplat:bn}=M,xn=[8,9,10,11],Sn=.6,Cn=.06,wn=.1,Tn=.35,En=1.6,Dn={core:{width:.08,metres:.003,share:1,alpha:.06},body:{width:.35,metres:0,share:.25,alpha:.04},halo:{width:.9,metres:.02,share:.08,alpha:.02}},On=Math.sqrt(2*Math.PI)*.9,kn=.01,An=.15,jn=.003,W={core:0,body:1,halo:2,lens:3,flare:4,puff:5};function Mn(e,t=56){return(e+.5)/t}function Nn(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Pn(){let e=new ue({maxSplats:0}),t=new j,n=new j(1,1,1),r=new we,i=new je(1,1,1),a=(a,o,s)=>{t.set(a,o,s),e.pushSplat(t,n,r,1,i)};for(let e=0;e<15;e+=1){for(let t=0;t<56;t+=1)a(e,Mn(t,56),W.core);for(let t=0;t<36;t+=1)a(e,Mn(t,36),W.body);for(let t=0;t<16;t+=1)a(e,Mn(t,16),W.halo);a(e,0,W.lens),a(e,0,W.flare)}for(let e of xn)for(let t=0;t<64;t+=1)a(e,(t+.5)/64,W.puff);return e}function Fn(){let e=()=>gn(new j),t=()=>_n(new N);return{origin:e(),axisY:e(),eye:e(),unit:hn(1),time:hn(0),gain:hn(1),smoke:hn(0),lightA:Array.from({length:15},t),lightB:Array.from({length:15},t),lightC:Array.from({length:15},t)}}var G=e=>Number.isInteger(e)?`${e}.0`:`${e}`,In=e=>`vec4(${G(e.width)}, ${G(e.metres)}, ${G(e.share)}, ${G(e.alpha)})`,Ln=`
    vec3 b_toEye = normalize(b_eye - b_a.xyz);
    float b_edge = cos(min(b_half + 0.35, 3.1));
    float b_front = smoothstep(b_edge, 1.0, dot(b_axis, b_toEye));
    b_center = b_a.xyz;
    if (b_kind < ${G(W.flare-.5)}) {
      // A lens seen from behind is only a faint glow: it never darkens what
      // is behind it.
      float b_face = b_front * b_front;
      b_alpha = 0.05 + 0.35 * b_face;
      b_scales = vec3(${G(Cn)} * 0.6) * b_unit;
      b_light = min(2.0, b_max * 0.5 * b_gain * (0.15 + 0.85 * b_face)) / b_alpha;
    } else {
      b_alpha = 0.02;
      b_scales = vec3(0.07) * b_unit;
      b_light = min(0.35, b_max * 0.06 * b_gain * b_smoke * (0.3 + 0.7 * b_front)) / 0.02;
    }
`,Rn=`
    float b_i = b_place * 97.0 + float(b_k) * 13.0;
    // Three lobes around the head: every point belongs to one, so the cloud
    // has an uneven outline and never reads as a ball of glow.
    float b_lobe = floor(fract(sin(b_i * 7.31) * 391.7) * 3.0);
    vec3 b_lobeDir = normalize(fract(sin(vec3(b_lobe * 3.1 + float(b_k), b_lobe * 5.7 + 1.3, b_lobe * 2.3 + 4.1)) * 43758.5453) * 2.0 - 1.0 + vec3(0.0, 0.35, 0.0));
    vec3 b_dir = normalize(fract(sin(vec3(b_i * 12.9898, b_i * 78.233, b_i * 37.719)) * 43758.5453) * 2.0 - 1.0);
    vec3 b_off = b_lobeDir * ${G(Sn)} * 0.45 + b_dir * ${G(Sn)} * 0.55 * pow(fract(sin(b_i * 4.13) * 9631.7), 0.7);
    vec3 b_drift = vec3(sin(b_time * 0.23 + b_i), sin(b_time * 0.17 + b_i * 1.7), cos(b_time * 0.19 + b_i * 0.6)) * 0.05;
    float b_d = length(b_off);
    b_center = b_a.xyz + (b_off + b_drift) * b_unit;
    float b_size = 0.08 + 0.18 * fract(b_i * 0.618);
    b_scales = vec3(b_size, b_size * 0.8, b_size) * b_unit;
    // A third of the points are the body of the smoke: denser and dim. The
    // rest glow with the lamp, more near the head, each with its own share.
    float b_smoky = step(0.66, fract(b_i * 0.377));
    b_alpha = mix(0.035, 0.09, b_smoky);
    float b_glow = b_max * b_gain * exp(-b_d / 0.28) * (0.5 + 0.5 * fract(sin(b_i * 2.7) * 731.3));
    b_light = min(0.45, b_glow * mix(0.1, 0.03, b_smoky)) / b_alpha;
`,zn=`
    // The reach of the beam: the distance along its axis to the ground.
    vec3 b_up = b_axisY / max(b_unit, 1e-6);
    float b_descent = dot(b_axis, b_up);
    float b_metres = ${G(12)};
    if (b_descent < -1e-6) b_metres = (dot(b_a.xyz - b_origin, b_up) / -b_descent) / b_unit;
    b_metres = clamp(b_metres, ${G(1)}, ${G(12)});
    // The layer of the point: the core, the body or the halo.
    float b_isCore = 1.0 - step(${G(W.body-.5)}, b_kind);
    float b_isHalo = step(${G(W.halo-.5)}, b_kind);
    float b_isBody = 1.0 - b_isCore - b_isHalo;
    vec4 b_layer = b_isCore * ${In(Dn.core)} + b_isBody * ${In(Dn.body)} + b_isHalo * ${In(Dn.halo)};
    float b_count = b_isCore * ${G(56)} + b_isBody * ${G(36)} + b_isHalo * ${G(16)};
    float b_len = b_place * b_metres;
    vec3 b_at = b_a.xyz + b_axis * (b_len * b_unit);
    float b_radius = ${G(Cn)} + b_len * tan(b_half);
    float b_wide = b_layer.x * b_radius + b_layer.y;
    b_center = b_at;
    b_scales = vec3(b_wide, b_wide, b_metres / b_count * 0.9) * b_unit;
    // The rotation that lays the point along the beam: +Z onto the axis.
    vec3 b_cross = cross(vec3(0.0, 0.0, 1.0), b_axis);
    b_quat = b_axis.z < -0.9999 ? vec4(1.0, 0.0, 0.0, 0.0) : normalize(vec4(b_cross, 1.0 + b_axis.z));
    // Henyey-Greenstein against its value at 90 degrees (beamPhase).
    float b_cos = dot(b_axis, normalize(b_eye - b_at));
    float b_phase = min(pow(1.1225 / (1.1225 - 0.7 * b_cos), 1.5), 3.0);
    // The light of the lamp over the width of the slice (beamRadiance).
    float b_rad = min(${G(En)}, ${G(Tn)} * b_gain * b_smoke * b_max * b_phase
      * ${G(wn)} / max(b_radius, ${G(Cn)}));
    // The haze rolls through the beam: a slow noise along it, never a solid
    // tube. The beam starts at the lens and ends softly at the floor.
    vec3 b_m = (b_at - b_origin) / max(b_unit, 1e-6);
    float b_roll = 0.62 + 0.19 * (1.0 + zeNoise(b_m * 1.4 + vec3(b_time * 0.11, b_time * 0.23, -b_time * 0.07)));
    float b_ends = smoothstep(0.0, 0.04, b_place) * (1.0 - smoothstep(0.8, 1.0, b_place));
    // The light the layer adds on the axis, and an opacity that follows it
    // (beamAlpha): a faint point never darkens what is behind it.
    float b_add = b_rad * b_layer.z * b_roll * b_ends;
    b_alpha = b_layer.w * min(1.0, b_smoke * 2.0) * smoothstep(${G(kn)}, ${G(An)}, b_add);
    if (b_alpha <= ${G(jn)}) b_alpha = 0.0;
    b_light = b_alpha > 0.0 ? b_add / (b_alpha * ${G(On)}) : 0.0;
`;function Bn(e,t){let n=[`origin`,`axisY`,`eye`],r=[`unit`,`time`,`gain`,`smoke`],i=[...n.map(t=>`vec3 b_${t} = ${e(t)};`),...r.map(t=>`float b_${t} = ${e(t)};`)],a=Array.from({length:14},(e,t)=>t+1).map(t=>`  if (b_k == ${t}) { b_a = ${e(`lightA${t}`)}; b_b = ${e(`lightB${t}`)}; b_c = ${e(`lightC${t}`)}; }`).join(`
`);return`{
  ${i.join(`
  `)}
  // The seed of the point: the light it belongs to, its place along the beam
  // and its kind (0 core, 1 body, 2 halo, 3 lens, 4 flare, 5 the cloud of a mover).
  vec3 b_seed = ${e(`seed`)};
  int b_k = clamp(int(b_seed.x + 0.5), 0, 14);
  float b_place = b_seed.y;
  float b_kind = b_seed.z;
  vec4 b_a = ${e(`lightA0`)}, b_b = ${e(`lightB0`)}, b_c = ${e(`lightC0`)};
${a}
  vec3 b_center = b_a.xyz;
  vec3 b_scales = vec3(1e-4) * b_unit;
  vec4 b_quat = vec4(0.0, 0.0, 0.0, 1.0);
  float b_alpha = 0.0;
  float b_light = 0.0;
  float b_max = max(b_b.r, max(b_b.g, b_b.b));
  // A lamp that is off, a lamp with no cone and a clear air show nothing.
  if (b_b.w > 0.5 && b_c.w > -1.5 && b_max > 0.0 && b_smoke > 0.0) {
    vec3 b_axis = normalize(b_c.xyz);
    float b_half = acos(clamp(b_c.w, -1.0, 1.0));
    if (b_kind > ${G(W.flare+.5)}) {
${Rn}
    } else if (b_kind > ${G(W.lens-.5)}) {
${Ln}
    } else {
${zn}
    }
  }
  // The hue of the lamp, never above one, times the light the point adds:
  // the colour goes far above one and the opacity stays small.
  vec3 b_hue = b_b.rgb / max(b_max, 1e-3);
  ${t.center??`vec3 bUnusedCenter`} = b_center;
  ${t.scales??`vec3 bUnusedScales`} = b_scales;
  ${t.quaternion??`vec4 bUnusedQuaternion`} = b_quat;
  ${t.rgb??`vec3 bUnusedRgb`} = b_hue * b_light;
  ${t.fade??`float bUnusedFade`} = b_alpha;
}`}function Vn(e){return mn({gsplat:bn},{gsplat:bn},({gsplat:t})=>{if(!t)throw Error(`beam modifier: missing gsplat input`);let n=yn(t).outputs,r={seed:`vec3`},i={seed:n.center};for(let[t,n]of Object.entries(e))Array.isArray(n)?n.forEach((e,n)=>{r[`${t}${n}`]=`vec4`,i[`${t}${n}`]=e}):(r[t]=typeof n.value==`number`?`float`:`vec3`,i[t]=n);let a=new pn({inTypes:r,outTypes:{center:`vec3`,scales:`vec3`,quaternion:`vec4`,rgb:`vec3`,fade:`float`},inputs:i,globals:()=>[Ft],statements:({inputs:e,outputs:t})=>[Bn(t=>e[t]??`0.0`,t)]}).outputs;return{gsplat:fn({gsplat:t,center:a.center,scales:a.scales,quaternion:a.quaternion,rgb:a.rgb,opacity:vn(n.opacity,a.fade)})}})}var Hn=class{mesh;packed;uniforms;a=new j;b=new j;phase=0;lastSeconds=NaN;constructor(e){this.packed=Pn(),this.uniforms=Fn(),this.mesh=new ge({packedSplats:this.packed,objectModifiers:[Vn(this.uniforms)],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,r,i,a=1){let o=this.mesh.visible;if(this.mesh.visible=e.visible&&e.amount>0,!this.mesh.visible)return this.lastSeconds=NaN,o;let s=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,i-this.lastSeconds));return this.lastSeconds=i,this.phase+=s,this.writePlace(e,t,n,a),this.copyLights(r),this.uniforms.time.value=this.phase,this.mesh.updateVersion(),!0}writePlace(e,t,n,r){let i=this.uniforms,a=this.mesh.parent;if(!a)return;a.updateMatrixWorld();let o=a.worldToLocal(this.a.set(t[0],t[1],t[2]));i.origin.value.copy(o);let s=a.worldToLocal(this.b.set(t[0],t[1]+1,t[2])).sub(o),c=Nn([s.x,s.y,s.z],r);i.axisY.value.set(c[0],c[1],c[2]),i.unit.value=i.axisY.value.length(),i.eye.value.copy(a.worldToLocal(this.b.copy(n))),i.gain.value=e.gain,i.smoke.value=e.amount}copyLights(e){let t=this.uniforms;for(let n=0;n<15;n+=1)t.lightA[n].value.copy(e.focusA[n].value),t.lightB[n].value.copy(e.focusB[n].value),t.lightC[n].value.copy(e.focusC[n].value)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}},{combineGsplat:Un,Dyno:Wn,dynoBlock:Gn,dynoFloat:K,dynoInt:Kn,dynoVec3:qn,dynoVec4:Jn,mul:Yn,splitGsplat:Xn,Gsplat:Zn}=M,q=15,Qn=Kn(q),$n=`0.2`,er=`${vt*vt}`,tr=`${Cn}`,nr={smoke:{points:16e3,opacity:.03,overlap:1.1,size:[.12,.5],halo:.3,seed:0},cloud:{points:16e3,opacity:.06,overlap:1.9,size:[.4,1.2],halo:1,seed:7}};function rr(e,t){let n=1.2207440846057596,r=[1/n,1/(n*n),1/(n*n*n)];return[(t+.5+e*r[0])%1,(t+.5+e*r[1])%1,(t+.5+e*r[2])%1]}function ir(e){let t=new ue({maxSplats:0}),n=new j,r=new j,i=new we,a=new je;for(let o=0;o<e.points;o+=1){let[s,c,l]=rr(o,e.seed*.137);n.set(s,c,l);let u=.8+o*.618034%1*.4;r.set(u,u,u);let d=.85+o*.414214%1*.15;a.setRGB(d,d,d),t.pushSplat(n,r,i,e.opacity,a)}return t}function ar(){let e=()=>qn(new j),t=()=>Jn(new N);return{origin:e(),axisX:e(),axisY:e(),axisZ:e(),eye:e(),unit:K(1),size:K(.2),inner:K(0),outer:K(1),gapAt:K(0),gap:K(0),bottom:K(0),top:K(1),cloud:K(0),amount:K(0),ambient:K(0),halo:K(0),time:K(0),lightA:Array.from({length:q},t),lightB:Array.from({length:q},t),lightC:Array.from({length:q},t),lightD:Array.from({length:q},t),lightCount:K(0)}}var or=`
  vec3 hs = hz_seed;
  float hh = zeHash(hs * 7.31 + 1.7);
  float hin = hz_inner, hout = max(hz_outer - hz_gap, hz_inner + 0.05);
  float hr = sqrt(mix(hin * hin, hout * hout, hs.y));
  if (hz_gap > 0.0 && hr > hz_gapAt) hr += hz_gap;
  // The volume turns slowly around the vertical, every point at its own
  // speed: the angle wraps, so nothing pops in or out at an edge.
  float ha = hs.x * 6.2831853 + hz_time * (0.7 + 0.6 * hh) / max(hr, 0.6);
  vec3 w = vec3(cos(ha) * hr, mix(hz_bottom, hz_top, hs.z), sin(ha) * hr);
  float hedge = (hz_inner > 0.01 ? smoothstep(hz_inner, hz_inner + 0.5, hr) : 1.0) * (1.0 - smoothstep(hz_outer - 0.6, hz_outer, hr));
  if (hz_cloud > 0.5) {
    // A layer of cloud: its top and its bottom billow, and it thins out
    // towards both of them, so it never reads as a slab.
    float hmid = (hz_bottom + hz_top) * 0.5, hthick = hz_top - hz_bottom;
    w.y = hmid + (hs.z - 0.5) * hthick + zeFbm2(vec3(w.x, 0.0, w.z) * 0.35 + hz_time * 0.6) * hthick * 0.8;
    hedge *= smoothstep(0.0, 0.35, 0.5 - abs(hs.z - 0.5));
  } else {
    hedge *= smoothstep(hz_bottom, hz_bottom + 0.4, w.y) * (1.0 - smoothstep(hz_top - 0.8, hz_top, w.y));
  }
  // The haze rolls: a short bent path of the curl, never a sink.
  w += zeDust(w * 0.35, hz_time * 20.0) * 0.3;
  // The density is a slow, low-frequency noise: rolls of haze, never grain.
  float hn = zeFbm2(w * (hz_cloud > 0.5 ? 0.3 : 0.4) + vec3(0.0, hz_time * 1.5, hz_time));
  float hdens = clamp(hz_cloud > 0.5 ? 0.4 + hn * 1.6 : 0.55 + hn * 1.2, 0.0, 1.0) * hedge;
  vec3 hp = hz_origin + hz_axisX * w.x + hz_axisY * w.y + hz_axisZ * w.z;
`,sr=`
  vec3 hsum = vec3(0.0);
  if (hz_lightCount > 0.5) {
    vec3 hv = normalize(hz_eye - hp);
    float hhr = 0.35 * hz_unit;
    for (int k = 0; k < hz_slots; k++) {
      if (lb[k].w < 0.5) continue;
      vec3 hl = hp - la[k].xyz;
      float hd = length(hl);
      vec3 hdir = hl / max(hd, 1e-4);
      // The lamp itself glows in the haze around it.
      float hnear = hz_halo * exp(-(hd * hd) / (hhr * hhr));
      float hcos = dot(hdir, lc[k].xyz);
      if (lc[k].w > -1.5 && hcos < lc[k].w) { hsum += lb[k].rgb * hnear; continue; }
      float hcone = lc[k].w > -1.5 ? smoothstep(lc[k].w, mix(lc[k].w, 1.0, ld[k].x), hcos) : 1.0;
      float hsize = max(la[k].w, 0.05);
      float hx = hd / (hsize * 6.0);
      float hwin = clamp(1.0 - hx * hx * hx * hx, 0.0, 1.0);
      float hfall = hwin * hwin / (1.0 + (hd * hd) / (hsize * hsize));
      // A lamp of the rig lights the haze with the law it lights the capture
      // (lightFalloff.aimFalloff): its force at the aim, the square of the
      // distance, a clamp near the lamp. With the pool of the focos the haze
      // at the aim got a quarter of the force, and a wide PAR showed no cone.
      float haim = ld[k].y;
      if (haim > 0.0) hfall = hwin * hwin * (haim * haim) / max(hd * hd, haim * haim * ${er});
      // A point of haze wider than the beam takes only the part of the
      // light the beam puts through it: a narrow mover crossing a point of
      // half a metre lights a sliver of it, not all of it. Lit whole, the
      // points smeared every narrow beam into a broad soft band (03/11);
      // the cones (BeamCones.ts) draw the narrow beam itself.
      if (lc[k].w > -1.5) {
        float hct = clamp(lc[k].w, 0.05, 1.0);
        float hbeam = ${tr} * hz_unit + hd * sqrt(1.0 - hct * hct) / hct;
        float hpoint = max(hz_size * hz_unit, 1e-4);
        hfall *= min(1.0, (hbeam * hbeam) / (hpoint * hpoint));
      }
      // Henyey-Greenstein (g = 0.35) against its value at 90 degrees: the
      // beam is brighter when it comes toward the camera.
      float hc = dot(hdir, hv);
      float hphase = min(pow(1.1225 / (1.1225 - 0.7 * hc), 1.5), 3.0);
      hsum += lb[k].rgb * (hcone * hfall * hphase + hnear);
    }
  }
`;function cr(e){return Gn({gsplat:Zn},{gsplat:Zn},({gsplat:t})=>{if(!t)throw Error(`haze modifier: missing gsplat input`);let n=Xn(t).outputs,r={seed:`vec3`,shade:`vec3`,slots:`int`},i={seed:n.center,shade:n.rgb,slots:Qn};for(let[t,n]of Object.entries(e))Array.isArray(n)?n.forEach((e,n)=>{r[`${t}${n}`]=`vec4`,i[`${t}${n}`]=e}):(r[t]=typeof n.value==`number`?`float`:`vec3`,i[t]=n);let a=new Wn({inTypes:r,outTypes:{center:`vec3`,rgb:`vec3`,fade:`float`},inputs:i,globals:()=>[Ft],statements:({inputs:e,outputs:t})=>[lr(t=>e[t]??`0.0`,t)]}).outputs,o=Yn(n.opacity,a.fade),s=Yn(n.scales,Yn(e.size,e.unit));return{gsplat:Un({gsplat:t,center:a.center,scales:s,rgb:a.rgb,opacity:o})}})}function lr(e,t){let n=[`origin`,`axisX`,`axisY`,`axisZ`,`eye`,`seed`,`shade`],r=[`unit`,`size`,`inner`,`outer`,`gapAt`,`gap`,`bottom`,`top`,`cloud`,`amount`,`ambient`,`halo`,`time`,`lightCount`],i=[`int hz_slots = ${e(`slots`)};`,...n.map(t=>`vec3 hz_${t} = ${e(t)};`),...r.map(t=>`float hz_${t} = ${e(t)};`)],a=t=>Array.from({length:q},(n,r)=>e(`${t}${r}`)).join(`, `);return`{
  ${i.join(`
  `)}
  vec4 la[${q}] = vec4[${q}](${a(`lightA`)});
  vec4 lb[${q}] = vec4[${q}](${a(`lightB`)});
  vec4 lc[${q}] = vec4[${q}](${a(`lightC`)});
  vec4 ld[${q}] = vec4[${q}](${a(`lightD`)});
  ${or}
  ${sr}
  // The light gathered decides how much of the point shows: a point in the
  // dark has no opacity, so the haze never darkens the capture.
  float hm = max(hsum.r, max(hsum.g, hsum.b));
  float hlit = 1.0 - exp(-hm);
  vec3 htint = hm > 1e-4 ? hsum / hm : vec3(1.0);
  // The lit haze ADDS its light to the image (BeamCones.ts): it gives back
  // the same light as before but takes away only a fifth of what is behind
  // it, so a lit smoke is a glow and never a grey veil over the capture. The
  // ambient of the cloud still reads as a grey cloud.
  float hbody = hz_amount * hdens;
  float hshow = ${$n} * hlit + hz_ambient;
  vec3 hgive = htint * hlit + vec3(0.5) * hz_shade * hz_ambient;
  float hfade = clamp(hbody * hshow, 0.0, 1.0);
  ${t.center??`vec3 hunusedCenter`} = hp;
  ${t.rgb??`vec3 hunusedRgb`} = hgive * hbody / max(hfade, 1e-4);
  ${t.fade??`float hunusedFade`} = hfade;
}`}var ur=class{kind;mesh;packed;uniforms;recipe;lastSeconds=NaN;phase=0;a=new j;b=new j;constructor(e,t){this.kind=t,this.recipe=nr[t],this.packed=ir(this.recipe),this.uniforms=ar(),this.uniforms.cloud.value=+(t===`cloud`),this.uniforms.halo.value=this.recipe.halo,this.mesh=new ge({packedSplats:this.packed,objectModifiers:[cr(this.uniforms)],editable:!1,raycastable:!1,enableLod:!1}),this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,r,i){let a=this.mesh.visible;if(this.mesh.visible=e.visible&&e.amount>0,!this.mesh.visible)return this.lastSeconds=NaN,a;let o=Number.isNaN(this.lastSeconds)?0:Math.max(0,Math.min(.25,i-this.lastSeconds));return this.lastSeconds=i,this.phase+=o*e.drift,this.writePlace(e,t,n),this.copyLights(r),this.mesh.updateVersion(),!0}writePlace(e,t,n){let r=this.uniforms,i=this.mesh.parent;if(!i)return;i.updateMatrixWorld();let a=i.worldToLocal(this.a.set(t[0],t[1],t[2]));r.origin.value.copy(a);let o=(e,n,a,o)=>{e.copy(i.worldToLocal(this.b.set(t[0]+n,t[1]+a,t[2]+o))).sub(r.origin.value)};o(r.axisX.value,1,0,0),o(r.axisY.value,0,1,0),o(r.axisZ.value,0,0,1),r.unit.value=r.axisY.value.length(),r.eye.value.copy(i.worldToLocal(this.b.copy(n))),r.inner.value=e.inner,r.outer.value=e.outer,r.gapAt.value=e.gapAt,r.gap.value=e.gap,r.bottom.value=e.bottom,r.top.value=e.top,r.amount.value=e.amount,r.ambient.value=e.ambient,r.time.value=this.phase,r.size.value=dr(e,this.recipe)}copyLights(e){let t=this.uniforms;for(let n=0;n<q;n+=1)t.lightA[n].value.copy(e.focusA[n].value),t.lightB[n].value.copy(e.focusB[n].value),t.lightC[n].value.copy(e.focusC[n].value),t.lightD[n].value.copy(e.focusD[n].value);t.lightCount.value=e.focusCount.value}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.dispose(),this.packed.dispose()}};function dr(e,t){let n=Math.max(e.outer,e.inner+.05),r=Math.PI*(n*n-e.inner*e.inner)-Math.PI*Math.max(0,e.gap)*(n+e.inner)*.5,i=Math.max(.1,r)*Math.max(.1,e.top-e.bottom),a=Math.cbrt(i/Math.max(1,t.points));return Math.min(t.size[1],Math.max(t.size[0],a*t.overlap))}var fr=.04,pr=225,mr=180,hr=.06,gr=.001;function _r(e){let t=Math.hypot(e[0],e[1],e[2]);return t>1e-9?[e[0]/t,e[1]/t,e[2]/t]:[0,0,1]}function vr(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function yr(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=vr(t,e),o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2];return[e[0]*r+a[0]*i+t[0]*o*(1-r),e[1]*r+a[1]*i+t[1]*o*(1-r),e[2]*r+a[2]*i+t[2]*o*(1-r)]}function br(e,t,n){let r=[0,1,0],i=yr(e,r,t),a=vr(i,r);return _r(yr(i,Math.hypot(a[0],a[1],a[2])>1e-6?_r(a):[1,0,0],n))}function xr(e,t,n,r){let i=t-e,a=Math.abs(r*n);return Math.abs(i)<=a?t:e+Math.sign(i)*a}function Sr(){return{commanded:{pan:0,tilt:0},shown:{pan:0,tilt:0}}}function Cr(){return{on:!1,position:[0,0,0],direction:[0,0,1],cosCone:-2,edge:.25,size:1,aim:0,color:[0,0,0]}}function wr(e,t,n){if(!t)return Cr();let r=[t.x,t.height,t.z],i=_r([t.aimX-t.x,t.aimHeight-t.height,t.aimZ-t.z]),a=i;if(e.kind===`moving`){let e=A.moveScale*t.moveScale;a=br(i,(n?.shown.pan??0)*e*Math.PI/180,(n?.shown.tilt??0)*e*Math.PI/180)}let o=e.dimmer*t.force*A.force,s=[e.color[0]*o,e.color[1]*o,e.color[2]*o];return{on:s[0]>0||s[1]>0||s[2]>0,position:r,direction:a,cosCone:Math.cos(fr+.96*t.opening),edge:t.edge,size:t.size,aim:wt(r,[t.aimX,t.aimHeight,t.aimZ]),color:s}}var Tr={lights:[],version:0,active:!1,motors:[],mirrorVersion:-1,rigVersion:-1,running(){return this.active},tick(e){let t=Math.max(0,e),n=D.fixtures,r=!1;n.forEach((e,n)=>{if(e.kind!==`moving`)return;let i=this.motors[n];if(!i)return;let a=xr(i.commanded.pan,e.panDeg,t,pr),o=xr(i.commanded.tilt,e.tiltDeg,t,mr);i.commanded.pan=a,i.commanded.tilt=o;let s=1-Math.exp(-t/hr),c=(e,t)=>Math.abs(t-e)<gr?t:e+(t-e)*s,l=c(i.shown.pan,a),u=c(i.shown.tilt,o);(l!==i.shown.pan||u!==i.shown.tilt)&&(i.shown.pan=l,i.shown.tilt=u,r=!0)}),this.active=r,(r||D.version!==this.mirrorVersion||A.version!==this.rigVersion)&&(this.mirrorVersion=D.version,this.rigVersion=A.version,this.lights=n.map((e,t)=>wr(e,A.fixtures[t],this.motors[t])),this.version+=1)},reset(){this.motors=i.map(()=>Sr()),this.lights=i.map(()=>Cr()),this.active=!1,this.mirrorVersion=-1,this.rigVersion=-1,this.version+=1}};Tr.motors=i.map(()=>Sr()),Tr.lights=i.map(()=>Cr());var Er=[440,470,500,530,560,590,620,650],Dr=550,Or=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function kr(e,t,n=7){let r=new Float64Array(e*e),i=e/2,a=Math.PI*2/n,o=Array.from({length:3},(e,n)=>({x:i+(Or(n*3+1)-.5)*t*1.4,y:i+(Or(n*3+2)-.5)*t*1.4,r:t*(.02+.03*Or(n*3+3))}));for(let n=0;n<e;n+=1)for(let s=0;s<e;s+=1){let c=0;for(let e=0;e<4;e+=1)for(let r=0;r<4;r+=1){let l=s+(r+.5)/4-.5,u=n+(e+.5)/4-.5,d=l-i,f=u-i,p=Math.atan2(f,d),m=Math.cos(Math.floor(.5+p/a)*a-p)*Math.hypot(d,f)<=t*(1+.006*Math.sin(p*23+1.3));for(let e of o)Math.hypot(l-e.x,u-e.y)<e.r&&(m=!1);m&&(c+=1)}r[n*e+s]=c/16}return r}function Ar(e,t){let n=e.length;for(let r=1,i=0;r<n;r+=1){let a=n>>1;for(;i&a;a>>=1)i^=a;i^=a,r<i&&([e[r],e[i]]=[e[i],e[r]],[t[r],t[i]]=[t[i],t[r]])}for(let r=2;r<=n;r<<=1){let i=-2*Math.PI/r,a=Math.cos(i),o=Math.sin(i);for(let i=0;i<n;i+=r){let n=1,s=0;for(let c=0;c<r/2;c+=1){let l=i+c,u=l+r/2,d=e[u]*n-t[u]*s,f=e[u]*s+t[u]*n;e[u]=e[l]-d,t[u]=t[l]-f,e[l]=e[l]+d,t[l]=t[l]+f;let p=n*a-s*o;s=n*o+s*a,n=p}}}}function jr(e,t){let n=Float64Array.from(e),r=new Float64Array(t*t),i=new Float64Array(t),a=new Float64Array(t);for(let e of[!0,!1])for(let o=0;o<t;o+=1){for(let s=0;s<t;s+=1){let c=e?o*t+s:s*t+o;i[s]=n[c],a[s]=r[c]}Ar(i,a);for(let s=0;s<t;s+=1){let c=e?o*t+s:s*t+o;n[c]=i[s],r[c]=a[s]}}let o=new Float64Array(t*t),s=t/2;for(let e=0;e<t;e+=1)for(let i=0;i<t;i+=1){let a=(e+s)%t*t+(i+s)%t;o[e*t+i]=n[a]*n[a]+r[a]*r[a]}return o}function Mr(e){let t=0,n=0,r=0;return e<440?(t=(440-e)/60,r=1):e<490?(n=(e-440)/50,r=1):e<510?(n=1,r=(510-e)/20):e<580?(t=(e-510)/70,n=1):e<645?(t=1,n=(645-e)/65):t=1,[t,n,r]}function Nr(e=256,t=7){let n=jr(kr(e,e/7,t),e),r=e/2,i=(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a,c=(t,r)=>t>=0&&r>=0&&t<e&&r<e?n[r*e+t]:0;return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s},a=new Float64Array(e*e*3),o=[0,0,0];for(let t of Er){let n=Mr(t),s=Dr/t;for(let e=0;e<3;e+=1)o[e]+=n[e];for(let t=0;t<e;t+=1)for(let o=0;o<e;o+=1){let c=i(r+(o-r)*s,r+(t-r)*s),l=(t*e+o)*3;a[l]=a[l]+c*n[0],a[l+1]=a[l+1]+c*n[1],a[l+2]=a[l+2]+c*n[2]}}let s=0;for(let e=0;e<a.length;e+=1)a[e]=a[e]/o[e%3],s=Math.max(s,a[e]);let c=s*3e-5,l=Math.log(1+s/c),u=new Uint8Array(e*e*4);for(let t=0;t<e;t+=1)for(let n=0;n<e;n+=1){let i=Math.hypot(n-r,t-r)/r,o=i>=1?0:i<=.6?1:.5+.5*Math.cos((i-.6)/.4*Math.PI),s=(t*e+n)*3,d=(t*e+n)*4,f=0;for(let e=0;e<3;e+=1){let t=Math.log(1+a[s+e]/c)/l*o;u[d+e]=Math.round(Math.min(1,Math.max(0,t))*255),f=Math.max(f,u[d+e])}u[d+3]=f}return u}var Pr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Fr=e=>Number.isInteger(e)?`${e}.0`:String(e),Ir=e=>`
#define LAMP_MAX ${e}
uniform sampler2D map;
uniform float aspect;
uniform float amount;
uniform float aberration;
uniform float edgeOnly;
uniform float flare;
uniform float ghosts;
uniform float star;
uniform float veil;
uniform int lampCount;
uniform vec4 lampPlace[LAMP_MAX];
uniform vec3 lampTint[LAMP_MAX];
uniform vec3 veilColor;
uniform sampler2D starMap;
uniform float distortion;
uniform float anamorphic;
uniform float halation;
uniform float vignette;
uniform float grain;
uniform float time;
uniform vec2 resolution;
varying vec2 vUv;
#define STAR_REACH 0.55
`,Lr=`
float iris(vec2 d) {
  float len = length(d);
  if (len < 1e-6) return 0.0;
  float seg = 6.2831853 / ${Fr(7)};
  float a = atan(d.y, d.x) + 0.3;
  return cos(floor(0.5 + a / seg) * seg - a) * len;
}
vec3 ghost(vec2 p, vec2 lamp, float t, float radius, vec3 coating) {
  vec3 shape;
  for (int c = 0; c < 3; c++) {
    float k = float(c) - 1.0;
    vec2 at = lamp + (-2.0 * lamp) * (t * (1.0 - 0.012 * k));
    float r = radius * (1.0 - 0.035 * k);
    float d = iris(p - vec2(at.x * aspect, at.y));
    float inside = 1.0 - smoothstep(r * 0.78, r, d);
    shape[c] = inside * (0.7 + 0.3 * smoothstep(r * 0.45, r, d));
  }
  return shape * mix(coating, vec3(1.0), 0.45);
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Rr=`
vec2 distortUv(vec2 uv, float dist, float anam, float asp) {
  float corner = length(vec2(0.5 * asp, 0.5));
  vec2 p = vec2((uv.x - 0.5) * asp, uv.y - 0.5) / corner;
  float r2 = dot(p, p);
  vec2 q = p;
  if (dist >= 0.0) {
    float k1 = dist * 0.85;
    float k2 = dist * dist * 0.45;
    q = p * (1.0 + k1 * r2 + k2 * r2 * r2) / (1.0 + k1 + k2);
  } else {
    q = p * max(0.45, 1.0 + dist * 0.45 * r2);
  }
  if (anam > 0.0) q.y /= (1.0 + anam * 0.14);
  return clamp(vec2(q.x * corner / asp, q.y * corner) + 0.5, 0.0, 1.0);
}
vec3 halationGlow(vec2 uv, vec2 texel) {
  vec3 inner = vec3(0.0);
  vec3 outer = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 2.39996323;
    vec2 dir = vec2(cos(a), sin(a));
    vec3 t1 = texture2D(map, clamp(uv + dir * 4.0 * texel, 0.0, 1.0)).rgb;
    vec3 t2 = texture2D(map, clamp(uv + dir * 18.0 * texel, 0.0, 1.0)).rgb;
    inner += mix(t1, vec3(1.0, 0.93, 0.80), 0.55) * smoothstep(0.62, 1.0, luma(t1));
    outer += t2 * vec3(1.0, 0.28, 0.08) * smoothstep(0.62, 1.0, luma(t2));
  }
  return inner * 0.06 + outer * 0.05;
}
vec3 streakGlow(vec2 uv, vec2 texel) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float f = float(i) + 1.0;
    float reach = f * f * 14.0 * texel.x;
    float w = exp(-f * 1.2);
    vec3 a = texture2D(map, clamp(uv + vec2(reach, 0.0), 0.0, 1.0)).rgb;
    vec3 b = texture2D(map, clamp(uv - vec2(reach, 0.0), 0.0, 1.0)).rgb;
    acc += mix(a, vec3(0.38, 0.68, 1.0), 0.62) * smoothstep(0.68, 1.0, luma(a)) * w;
    acc += mix(b, vec3(0.38, 0.68, 1.0), 0.62) * smoothstep(0.68, 1.0, luma(b)) * w;
  }
  return acc * 0.08;
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
`,zr=`
void main() {
  vec2 texel = 1.0 / max(resolution, vec2(1.0));
  float rNorm = length(vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5)) / length(vec2(0.5 * aspect, 0.5));
  float zone = mix(1.0, smoothstep(0.15, 1.0, rNorm), edgeOnly);
  float shift = aberration * amount * 0.018 * zone;
  vec2 baseUv = vUv;
  float effDist = distortion * amount;
  float effAnam = anamorphic * amount;
  if (abs(effDist) > 0.001 || effAnam > 0.001) {
    baseUv = distortUv(vUv, effDist, effAnam, aspect);
  }
  vec2 c = baseUv - 0.5;
  vec3 color = vec3(0.0);
`,Br=`
  float effHalation = halation * amount;
  if (effHalation > 0.001) {
    vec3 glow = halationGlow(baseUv, texel);
    color = 1.0 - (1.0 - color) * (1.0 - clamp(glow * effHalation, 0.0, 1.0));
  }
  if (effAnam > 0.001) {
    vec3 streaks = streakGlow(baseUv, texel);
    color = 1.0 - (1.0 - color) * (1.0 - clamp(streaks * effAnam, 0.0, 1.0));
  }
  vec2 p = vec2((baseUv.x - 0.5) * aspect, baseUv.y - 0.5) * 2.0;
  vec3 glare = vec3(0.0);
  for (int i = 0; i < LAMP_MAX; i++) {
    if (i >= lampCount) break;
    vec4 lamp = lampPlace[i];
    float w = lamp.z;
    if (w <= 0.0) continue;
    vec3 tint = lampTint[i];
    vec2 d = p - vec2(lamp.x * aspect, lamp.y);
    float dist = length(d);
    float core = exp(-dist / 0.012);
    float halo = 0.2 / pow(1.0 + dist / 0.05, 2.5);
    vec3 light = mix(tint, vec3(1.0), 0.85) * core * 1.3 + mix(tint, vec3(1.0), 0.2) * halo;
    vec2 st = d / (STAR_REACH * (0.6 + 0.4 * w)) * 0.5 + 0.5;
    if (all(greaterThan(st, vec2(0.0))) && all(lessThan(st, vec2(1.0)))) {
      light += texture2D(starMap, st).rgb * mix(tint, vec3(1.0), 0.5) * star * 0.9;
    }
    vec3 row = ghost(p, lamp.xy, 0.38, 0.028, vec3(0.55, 1.0, 0.6)) * 0.07
      + ghost(p, lamp.xy, 0.7, 0.07, vec3(0.8, 0.55, 1.0)) * 0.035
      + ghost(p, lamp.xy, 1.05, 0.045, vec3(1.0, 0.75, 0.45)) * 0.06
      + ghost(p, lamp.xy, 1.35, 0.16, vec3(0.5, 0.8, 1.0)) * 0.015;
    glare += w * (light + row * tint * ghosts * 3.0);
  }
  vec3 lit = clamp((glare + mix(veilColor, vec3(dot(veilColor, vec3(0.333))), 0.4) * veil * 0.05) * flare * amount, 0.0, 1.0);
  color = 1.0 - (1.0 - color) * (1.0 - lit);
  float effVignette = vignette * amount;
  if (effVignette > 0.001) {
    float cv = cos(min(1.5, rNorm * 1.15 * effVignette));
    float vig = pow(max(0.0, cv), 4.0);
    color *= mix(1.0, vig, effVignette);
  }
  float effGrain = grain * amount;
  if (effGrain > 0.001) {
    float l = luma(color);
    float weight = smoothstep(0.0, 0.16, l) * (1.0 - smoothstep(0.85, 1.0, l)) + 0.15;
    vec3 seed = vec3(floor(gl_FragCoord.xy), floor(time * 24.0));
    vec3 g = vec3(hash33(seed).x - 0.5) * 0.8 + (hash33(seed + vec3(19.0, 37.0, 61.0)) - 0.5) * 0.2;
    color += g * (effGrain * 0.11 * weight);
  }
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;function Vr(e,t){return[Ir(e),Lr,Rr,zr,t,Br].join(`
`)}var Hr=e=>Number.isInteger(e)?`${e}.0`:String(e),Ur=u(5).map((e,t)=>`  color += texture2D(map, clamp(0.5 + c * (1.0 + shift * ${Hr(1-t/4*2)}), 0.0, 1.0)).rgb * vec3(${e.map(Hr).join(`, `)});`).join(`
`);function Wr(e,t){return e.aberration>0||e.distortion!==0||e.anamorphic>0||e.halation>0||e.vignette>0||e.grain>0||e.flare>0&&t.some(e=>e.on)}var Gr=class{texture=null;textureWidth=0;textureHeight=0;material;quad;scene=new Le;camera=new Se(-1,1,1,-1,0,1);bufferSize=new fe;projected=new j;viewPosition=new j;lens=[0,0,0];places=Array.from({length:16},()=>new N);tints=Array.from({length:16},()=>new j);veil=new j;star;constructor(){this.star=new ke(Nr(),256,256,Ce),this.star.minFilter=Pe,this.star.magFilter=Pe,this.star.generateMipmaps=!1,this.star.needsUpdate=!0,this.material=new ye({uniforms:{map:{value:null},aspect:{value:1},amount:{value:0},aberration:{value:0},edgeOnly:{value:0},flare:{value:0},ghosts:{value:0},star:{value:0},veil:{value:0},lampCount:{value:0},lampPlace:{value:this.places},lampTint:{value:this.tints},veilColor:{value:this.veil},starMap:{value:this.star},distortion:{value:0},anamorphic:{value:0},halation:{value:0},vignette:{value:0},grain:{value:0},time:{value:0},resolution:{value:this.bufferSize}},vertexShader:Pr,fragmentShader:Vr(16,Ur),depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1}),this.quad=new xe(new De(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}render(e,t,n){let r=Math.min(1,Math.max(0,n.amount));if(!(r>0)||!Wr(n.state,n.lamps))return!1;e.getDrawingBufferSize(this.bufferSize);let i=this.bufferSize.x,a=this.bufferSize.y;if(!(i>0)||!(a>0))return!1;this.ensureTexture(i,a),e.copyFramebufferToTexture(this.texture);let o=n.state,s=this.material.uniforms;s.aspect.value=i/a,s.amount.value=r,s.aberration.value=o.aberration,s.edgeOnly.value=o.edge,s.flare.value=o.flare,s.ghosts.value=o.ghosts,s.star.value=o.star,s.veil.value=o.veil,s.lampCount.value=this.writeLamps(t,n.lamps),s.veilColor.value=this.veil,s.distortion.value=o.distortion,s.anamorphic.value=o.anamorphic,s.halation.value=o.halation,s.vignette.value=o.vignette,s.grain.value=o.grain,s.time.value=n.time??0,s.resolution.value=this.bufferSize;let c=e.autoClear;return e.autoClear=!1,e.render(this.scene,this.camera),e.autoClear=c,!0}dispose(){this.texture?.dispose(),this.texture=null,this.textureWidth=0,this.textureHeight=0,this.quad.geometry.dispose(),this.material.dispose(),this.star.dispose()}writeLamps(t,n){t.getWorldPosition(this.projected),this.lens[0]=this.projected.x,this.lens[1]=this.projected.y,this.lens[2]=this.projected.z,this.veil.set(0,0,0);let r=Math.min(16,n.length);for(let i=0;i<r;i+=1){let r=n[i],a=this.places[i],o=this.tints[i];a.set(0,0,0,0);let s=e(r,this.lens);if(!(s>0)||(this.viewPosition.set(r.position[0],r.position[1],r.position[2]).applyMatrix4(t.matrixWorldInverse),this.viewPosition.z>-1e-4))continue;this.projected.set(r.position[0],r.position[1],r.position[2]).project(t);let c=this.projected.x,l=this.projected.y;if(!Number.isFinite(c)||!Number.isFinite(l))continue;let u=Math.max(r.color[0],r.color[1],r.color[2],1e-6);o.set(r.color[0]/u,r.color[1]/u,r.color[2]/u),a.set(c,l,s*T(c,l),0);let d=s*(1-Math.min(1,Math.max(0,(Math.max(Math.abs(c),Math.abs(l))-1.35)/(2.2-1.35))));this.veil.addScaledVector(o,d)}return r}ensureTexture(e,t){if(this.texture&&this.textureWidth===e&&this.textureHeight===t)return;this.texture?.dispose();let n=new be(e,t);n.minFilter=Pe,n.magFilter=Pe,n.generateMipmaps=!1,this.texture=n,this.textureWidth=e,this.textureHeight=t,this.material.uniforms.map.value=n}},Kr=.02,qr=.4;function Jr(e,t){let n=0,r=0,a=0,o=0;if(e.forEach((e,s)=>{if(!t[i[s]?.zone??e.zone])return;let c=Math.max(0,e.dimmer);if(c<=0)return;let l=e.color;n+=l[0]*c,r+=l[1]*c,a+=l[2]*c,o+=c}),o<Kr)return null;let s=[n/o,r/o,a/o],c=Math.max(s[0],s[1],s[2]);return c<=0?null:[s[0]/c,s[1]/c,s[2]/c]}var Yr=class{color=[0,0,0];lit=!1;get value(){return this.lit?this.color:null}update(e,t){if(!e)return this.value;if(!this.lit)return this.color[0]=e[0],this.color[1]=e[1],this.color[2]=e[2],this.lit=!0,this.color;let n=1-Math.exp(-Math.max(0,t)/qr),[r,i,a]=this.color;return this.color[0]=r+(e[0]-r)*n,this.color[1]=i+(e[1]-i)*n,this.color[2]=a+(e[2]-a)*n,this.color}},{add:J,clamp:Xr,combine:Zr,combineGsplat:Qr,dot:$r,dynoBlock:ei,dynoConst:Y,dynoFloat:X,dynoVec3:Z,exp:ti,fract:ni,length:ri,lessThan:ii,max:ai,mix:oi,mul:Q,neg:si,select:ci,sin:li,smoothstep:ui,split:di,splitGsplat:fi,sub:$,Gsplat:pi}=M;function mi(){return{opacity:X(1),glowCenter:Z(new j),glowInvRadius:X(1),glowColor:Z(new j(1,1,1)),glowAmount:X(0),glowZones:Z(new j(1,1,1)),zoneCenter:Z(new j),zoneFront:X(1e6),zoneMiddle:X(2e6),zoneEdge:X(.15),zoneVisible:Z(new j(1,1,1)),zoneUp:Z(new j(0,1,0)),zoneCeiling:Z(new j(1e6,1e6,1e6)),zoneCeilingSoft:X(1),zoneHorizon:X(1e6),zoneHorizonSoft:X(1),zoneStreak:X(1e6),zoneStreakSoft:X(1),zoneStreakFloor:X(1e6),zoneScatter:X(.35),zoneGain:Z(new j(1,1,1)),layerTint:Z(new j(0,0,0)),layerColorFront:Z(new j(1,1,1)),layerColorMiddle:Z(new j(1,1,1)),layerColorBack:Z(new j(1,1,1)),layerColor2Middle:Z(new j(1,1,1)),layerColor2Back:Z(new j(1,1,1))}}function hi(e,t){return e.gain===t.gain&&e.tint===t.tint&&e.color[0]===t.color[0]&&e.color[1]===t.color[1]&&e.color[2]===t.color[2]&&e.color2[0]===t.color2[0]&&e.color2[1]===t.color2[1]&&e.color2[2]===t.color2[2]}function gi(e,t){return e.gain===t.gain&&e.tint===t.tint}function _i(e,t){return hi(e.front,t.front)&&hi(e.middle,t.middle)&&hi(e.back,t.back)}function vi(e,t){return t.front.tint!==0||t.middle.tint!==0||t.back.tint!==0?!_i(e,t):!gi(e.front,t.front)||!gi(e.middle,t.middle)||!gi(e.back,t.back)}function yi(){let e=mi(),t=Y(`float`,0),n=Y(`float`,1),r=Y(`float`,.5),i=Y(`float`,.25),a=Y(`vec3`,new j(1,0,1)),o=Y(`vec3`,new j(127.1,311.7,74.7)),s=Y(`float`,43758.5453),c=Y(`float`,.04),l=Y(`float`,91.7),u=Y(`float`,57.3),d=Y(`vec3`,new j(.2126,.7152,.0722)),f=Y(`float`,1.6),p=Y(`float`,2),m=It(),h=Lt(),_=(g,{gsplat:_})=>{if(!_)throw Error(`visual modifier: missing gsplat input`);let v=fi(_).outputs,y=v.center,b=Q($(y,e.zoneCenter),a),x=ri(b),S=$(n,ui($(e.zoneFront,e.zoneEdge),J(e.zoneFront,e.zoneEdge),x)),C=ui($(e.zoneMiddle,e.zoneEdge),J(e.zoneMiddle,e.zoneEdge),x),w=ai($($(n,S),C),t),T=di(e.zoneVisible).outputs,E=Zr({vectorType:`vec3`,x:S,y:w,z:C}),D=$r($(y,e.zoneCenter),e.zoneUp),O=di(e.zoneCeiling).outputs,ee=$(n,ui(O.x,J(O.x,e.zoneCeilingSoft),D)),te=$(n,ui(O.y,J(O.y,e.zoneCeilingSoft),D)),ne=$(n,ui(O.z,J(O.z,e.zoneCeilingSoft),D)),re=$(n,ui(e.zoneHorizon,J(e.zoneHorizon,e.zoneHorizonSoft),x)),ie=di(v.scales).outputs,ae=ai(ai(ie.x,ie.y),ie.z),k=Q(ai(C,ui(e.zoneStreakFloor,J(e.zoneStreakFloor,e.zoneCeilingSoft),D)),ui(e.zoneStreak,J(e.zoneStreak,e.zoneStreakSoft),ae)),A=Q(re,$(n,k)),oe=Q(J(J(Q(Q(S,T.x),ee),Q(Q(w,T.y),te)),Q(Q(C,T.z),ne)),A),se=ni(Q(li($r(y,o)),s)),ce=ui($(se,c),J(se,c),oe),le=Bt(y,E,v.rgb,v.scales,v.quaternion,ce,v.index,T.x,m,h,g),j=Q($(n,ce),e.zoneScatter),ue=J(J(y,Q(Zr({vectorType:`vec3`,x:li(Q(se,l)),y:J(r,se),z:li(Q(se,u))}),j)),le.offset),de=Q($(y,e.glowCenter),e.glowInvRadius),fe=$r(E,e.glowZones),pe=ti(si(Q($r(de,de),p))),me=Q(e.glowAmount,Q(pe,fe)),he=le.color,ge=J(he,Q(Q(e.glowColor,me),J(i,he))),_e=di(e.zoneGain).outputs,ve=di(e.layerTint).outputs,ye=di(b).outputs,be=ci(ii(ye.x,t),n,t),xe=ci(ii(ye.z,t),n,t),M=$(J(be,xe),Q(p,Q(be,xe))),Se=oi(e.layerColorMiddle,e.layerColor2Middle,M),Ce=oi(e.layerColorBack,e.layerColor2Back,M),we=J(J(Q(e.layerColorFront,S),Q(Se,w)),Q(Ce,C)),Te=Xr(J(J(Q(ve.x,S),Q(ve.y,w)),Q(ve.z,C)),t,n),Ee=Xr(J(J(Q(_e.x,S),Q(_e.y,w)),Q(_e.z,C)),t,n);return{gsplat:Qr({gsplat:_,center:ue,rgb:Xr(Q(oi(ge,Q(Q($r(ge,d),we),f),Te),Ee),t,n),opacity:Q(Q(v.opacity,e.opacity),le.keep),scales:le.scales,quaternion:le.quaternion})}},v=e=>ei({gsplat:pi},{gsplat:pi},_.bind(null,e)),y=v(!1),b=v(!0),x=null;return{modifier:y,liteModifier:b,uniforms:e,effects:m,shadow:h,write(t){e.opacity.value=t.values[g.opacity]},writeZones(t,n,r,i,a){e.zoneCenter.value.set(t[0]??0,t[1]??0,t[2]??0),e.zoneFront.value=n,e.zoneMiddle.value=r,e.zoneVisible.value.set(i[0]??1,i[1]??1,i[2]??1),a&&(e.zoneUp.value.set(...a.up),e.zoneCeiling.value.set(...a.ceiling),e.zoneCeilingSoft.value=a.ceilingSoft,e.zoneHorizon.value=a.horizon,e.zoneHorizonSoft.value=a.horizonSoft,e.zoneStreak.value=a.streak,e.zoneStreakSoft.value=a.streakSoft,e.zoneStreakFloor.value=a.streakFloor)},writeLayers(t){let n=x;return x=t,e.zoneGain.value.set(t.front.gain,t.middle.gain,t.back.gain),e.layerTint.value.set(t.front.tint,t.middle.tint,t.back.tint),e.layerColorFront.value.set(t.front.color[0],t.front.color[1],t.front.color[2]),e.layerColorMiddle.value.set(t.middle.color[0],t.middle.color[1],t.middle.color[2]),e.layerColorBack.value.set(t.back.color[0],t.back.color[1],t.back.color[2]),e.layerColor2Middle.value.set(t.middle.color2[0],t.middle.color2[1],t.middle.color2[2]),e.layerColor2Back.value.set(t.back.color2[0],t.back.color2[1],t.back.color2[2]),n===null||vi(n,t)},writeGlow(t,n,r,i,a){e.glowCenter.value.set(t[0]??0,t[1]??0,t[2]??0),e.glowInvRadius.value=1/Math.max(.001,n),e.glowColor.value.set(r[0]??0,r[1]??0,r[2]??0),e.glowAmount.value=Math.max(0,i),e.glowZones.value.set(a[0]??0,a[1]??0,a[2]??0)}}}var bi=[1,.5,0],xi=.3,Si=.4,Ci={state:{enabled:!0,zones:[...bi]},version:0,set(e){return e.enabled!==void 0&&(this.state.enabled=e.enabled),e.zones&&(this.state.zones=[e.zones[0],e.zones[1],e.zones[2]]),this.version+=1,this.state}};function wi(e,t){let n=[String(t)];for(let t of e)n.push(t?t.map(e=>Math.round(e*100)).join(`,`):`-`);return n.join(`|`)}var Ti=class{settle;fade;slots;constructor(e=4,t=xi,n=Si){this.settle=t,this.fade=n,this.slots=Array.from({length:e},()=>({baked:null,pending:null,still:0,level:0}))}step(e,t){let n=Math.max(0,Number.isFinite(t)?t:0)/Math.max(.01,this.fade),r=-1,i=!1;return this.slots.forEach((a,o)=>{let s=e[o]??null;s===a.pending?a.still+=Math.max(0,t):(a.pending=s,a.still=0);let c=s!==null&&s===a.baked,l=c?Math.min(1,a.level+n):Math.max(0,a.level-n);l!==a.level&&(i=!0),a.level=l,r<0&&s!==null&&!c&&a.level<=0&&a.still>=this.settle&&(r=o)}),{bake:r,moved:i}}baked(e){let t=this.slots[e];t&&(t.baked=t.pending)}weight(e){let t=this.slots[e]?.level??0;return t*t*(3-2*t)}},Ei=.004,Di=class{baked=null;grid=0;since=0;level=0;step(e,t,n,r){let i=Number.isFinite(n)?Math.max(0,n):0;this.since+=i;let a=e!==null&&this.due(e,t,r);a&&(this.baked=[e[0],e[1],e[2]],this.grid=t,this.since=0);let o=e!==null&&this.baked!==null&&this.grid===t,s=i/Math.max(.01,Si),c=Math.min(1,Math.max(0,this.level+(o?s:-s))),l=c!==this.level;return this.level=c,{bake:a,moved:l}}due(e,t,n){return t<=0?!1:this.baked===null?!0:this.since<n?!1:this.grid!==t||ki(e,this.baked)>Ei}weight(){let e=this.level;return e*e*(3-2*e)}};function Oi(e,t,n){if(!e)return 0;let r=Math.hypot(e[0]-t[0],e[2]-t[2])/Math.max(n,1e-6);return .3+.65*h(.25,1,r)}function ki(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}var Ai=.05,ji=.3,Mi=.3,Ni=1.5;function Pi(e,t,n){let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let t of e)for(let e=0;e<3;e+=1)r[e]=Math.min(r[e],t[e]),i[e]=Math.max(i[e],t[e]);let a=[0,1,2].map(e=>Math.max(2,Math.ceil((i[e]-r[e])/t)));return{min:[r[0],r[1],r[2]],dims:a,voxel:t,zone:n}}new Uint32Array(new Float32Array(1).buffer);var{Dyno:Fi,dynoBlock:Ii,dynoFloat:Li,dynoInt:Ri,dynoSampler3D:zi,dynoVec3:Bi,dynoVec4:Vi,readPackedSplat:Hi,splitGsplat:Ui}=M,Wi=15,Gi=e=>Number.isInteger(e)?`${e}.0`:`${e}`,Ki=`
vec3 shQuatVec(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 shNormal(vec3 s, vec4 q) {
  float m = min(s.x, min(s.y, s.z));
  vec3 n = s.z == m ? vec3(0.0, 0.0, 1.0) : (s.y == m ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  return shQuatVec(q, n);
}
float shMarch(sampler3D grid, vec3 p, vec3 N, vec4 lamp, vec3 gmin, vec3 gmax, vec3 ginv, float h, float density, int maxSteps) {
  if (lamp.w < 0.5) return 1.0;
  vec3 Lv = lamp.xyz - p;
  float d = length(Lv);
  if (d < 1e-6) return 1.0;
  vec3 L = Lv / d;
  float side = dot(N, L) >= 0.0 ? 1.0 : -1.0;
  vec3 q = p + N * (side * ${Gi(Ni)} * h) + L * (${Gi(2)} * h);
  vec3 safe = vec3(abs(L.x) > 1e-6 ? L.x : 1e-6, abs(L.y) > 1e-6 ? L.y : 1e-6, abs(L.z) > 1e-6 ? L.z : 1e-6);
  vec3 t0 = (gmin - q) / safe;
  vec3 t1 = (gmax - q) / safe;
  vec3 tn = min(t0, t1);
  vec3 tf = max(t0, t1);
  // Each splat starts its march at its own fraction of a voxel: the steps of
  // neighbours never line up, so the grid never shows as rings of light.
  float jitter = fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  float enter = max(0.0, max(tn.x, max(tn.y, tn.z))) + jitter * h;
  float leave = min(d - ${Gi(2)} * h, min(tf.x, min(tf.y, tf.z)));
  int steps = min(maxSteps, int(max(0.0, floor((leave - enter) / h))));
  vec3 uvw = (q + L * enter - gmin) * ginv;
  vec3 duvw = L * h * ginv;
  float tau = 0.0;
  for (int k = 0; k < steps; k++) {
    tau += textureLod(grid, uvw, 0.0).r * density;
    if (tau > ${Gi(6)}) break;
    uvw += duvw;
  }
  return exp(-tau);
}
`;function qi(){let e=new Te(new Uint16Array(1),1,1,1);return e.format=Fe,e.type=Ee,e.needsUpdate=!0,{grid:zi(e),gridMin:Bi(new j),gridMax:Bi(new j(1,1,1)),gridInv:Bi(new j(1,1,1)),voxel:Li(Ai),density:Li(1),zoneCenter:Bi(new j),reach:Li(0),on:Li(0),maxSteps:Ri(160),lampSlots:Ri(4),lamps:Array.from({length:4},()=>Vi(new N))}}function Ji(e,t){return Ii({index:`int`},{rgba8:`vec4`},({index:n})=>{if(!n)throw Error(`shadow bake: missing index`);let r=Ui(Hi(e.dyno,n)).outputs,i=Object.fromEntries(t.lamps.map((e,t)=>[`lamp${t}`,e]));return{rgba8:new Fi({inTypes:{active:`bool`,center:`vec3`,scales:`vec3`,quaternion:`vec4`,grid:`sampler3D`,gridMin:`vec3`,gridMax:`vec3`,gridInv:`vec3`,voxel:`float`,density:`float`,zoneCenter:`vec3`,reach:`float`,on:`float`,maxSteps:`int`,lampSlots:`int`,...Object.fromEntries(t.lamps.map((e,t)=>[`lamp${t}`,`vec4`]))},outTypes:{vis:`vec4`},inputs:{active:r.active,center:r.center,scales:r.scales,quaternion:r.quaternion,grid:t.grid,gridMin:t.gridMin,gridMax:t.gridMax,gridInv:t.gridInv,voxel:t.voxel,density:t.density,zoneCenter:t.zoneCenter,reach:t.reach,on:t.on,maxSteps:t.maxSteps,lampSlots:t.lampSlots,...i},globals:()=>[Ki],statements:({inputs:e,outputs:t})=>{let n=t=>e[t]??`0.0`;return[`{
  vec4 vis = vec4(1.0);
  vec3 p = ${n(`center`)};
  // Only FRENTE and MEIO take shadows: the FUNDO keeps all the light.
  vec3 flatP = (p - ${n(`zoneCenter`)}) * vec3(1.0, 0.0, 1.0);
  if (${n(`active`)} && ${n(`on`)} > 0.5 && length(flatP) < ${n(`reach`)}) {
    vec3 N = shNormal(${n(`scales`)}, ${n(`quaternion`)});
    // One march in a loop the compiler cannot unroll: written four times, it
    // was half of the time the page took to open.
    for (int k = 0; k < ${n(`lampSlots`)}; k++) {
      vec4 lamp = k == 0 ? ${n(`lamp0`)} : (k == 1 ? ${n(`lamp1`)} : (k == 2 ? ${n(`lamp2`)} : ${n(`lamp3`)}));
      float one = shMarch(${n(`grid`)}, p, N, lamp, ${n(`gridMin`)}, ${n(`gridMax`)}, ${n(`gridInv`)}, ${n(`voxel`)}, ${n(`density`)}, ${n(`maxSteps`)});
      vis = vec4(k == 0 ? one : vis.x, k == 1 ? one : vis.y, k == 2 ? one : vis.z, k == 3 ? one : vis.w);
    }
  }
  ${t.vis??`vec4 shUnused`} = vis;
}`]}}).outputs.vis}})}var Yi=class e{renderer;bytes;shadow;stats={gridBuilds:0,gridMs:0,warmMs:0,uploadMs:0,gridDims:[0,0,0],bakes:[0,0,0,0],lightBakes:0};readbacks;lightReadback;lightPace=new Di;u=qi();reader;count;schedule=new Ti;grid=null;gridVersion=0;gridKey=null;worker=null;job=0;jobKey=null;clock=NaN;onLevel=0;lightStrength=.3;lightWorld=new j;weights=[NaN,NaN,NaN,NaN];corner=new j;places=Array.from({length:4},()=>Array.from({length:4},()=>null));keys=Array.from({length:4},()=>null);disposed=!1;constructor(e,t,n,r){this.renderer=e,this.bytes=n,this.shadow=r,this.count=t.numSplats,this.reader=Ji(t,this.u),this.readbacks=this.shadow.maps.map(t=>{let n=new de({renderer:e});n.ensureCapacity(this.count);let r=n.getTexture();return r&&(t.value=r),n});let i=new de({renderer:e});i.ensureCapacity(this.count);let a=i.getTexture();a&&(this.shadow.lightMap.value=a),this.lightReadback=i}warm(){let e=performance.now();this.u.on.value=0;for(let e of[...this.readbacks,this.lightReadback])e.render({reader:this.reader,count:this.count,renderer:this.renderer});this.stats.warmMs=performance.now()-e}update(e,t,n,r=1/30){if(this.disposed)return!1;let i=k.now()/1e3,a=Number.isNaN(this.clock)?0:Math.min(.25,i-this.clock);this.clock=i,n&&this.ensureGrid(e,t,n);let o=t.effects.focusA;for(let e=0;e<4;e+=1){let t=this.places[e];for(let n=0;n<4;n+=1){let r=e*4+n,i=r<Wi?o[r]?.value:void 0;t[n]=i?[i.x,i.y,i.z]:null}this.keys[e]=this.grid&&n?wi(t,this.gridVersion):null}let{bake:c,moved:l}=this.schedule.step(this.keys,a);c>=0&&this.bakeFamily(c);let u=r===null?null:this.lightPlace(t,n);u&&n&&(e.localToWorld(this.lightWorld.set(u[0],u[1],u[2])),this.lightStrength=Oi([this.lightWorld.x,this.lightWorld.y,this.lightWorld.z],n.center,n.front));let d=this.lightPace.step(u,this.gridVersion,a,r??0);d.bake&&u&&this.bakeLight(u),this.onLevel=f(this.onLevel,Ci.state.enabled&&n!==null,a,Si);let p=l||d.bake||d.moved,m=s(this.onLevel);this.shadow.on.value!==m&&(this.shadow.on.value=m,p=!0);let h=this.lightPace.weight()*m*this.lightStrength;this.shadow.lightReady.value!==h&&(this.shadow.lightReady.value=h,p=!0);let g=Ci.state.zones,_=this.shadow.zones.value;(_.x!==g[0]||_.y!==g[1]||_.z!==g[2])&&(_.set(g[0],g[1],g[2]),p=!0);for(let e=0;e<4;e+=1)this.weights[e]=this.schedule.weight(e);let v=this.shadow.ready.value;return(v.x!==this.weights[0]||v.y!==this.weights[1]||v.z!==this.weights[2]||v.w!==this.weights[3])&&(v.set(this.weights[0],this.weights[1],this.weights[2],this.weights[3]),p=!0),p}over(t){return new e(this.renderer,t,this.bytes,this.shadow)}bakeFamily(e){let t=this.readbacks[e];t&&(this.places[e].forEach((e,t)=>{this.u.lamps[t].value.set(e?.[0]??0,e?.[1]??0,e?.[2]??0,+!!e)}),this.u.on.value=1,t.render({reader:this.reader,count:this.count,renderer:this.renderer}),this.schedule.baked(e),this.stats.bakes[e]=(this.stats.bakes[e]??0)+1)}bakeLight(e){this.u.lamps[0].value.set(e[0],e[1],e[2],1);for(let e=1;e<4;e+=1)this.u.lamps[e].value.set(0,0,0,0);this.u.on.value=1,this.lightReadback.render({reader:this.reader,count:this.count,renderer:this.renderer}),this.stats.lightBakes+=1}lightPlace(e,t){if(!t||!this.grid||!Ci.state.enabled)return null;let n=e.effects,r=n.lightZones.value;if(Math.max(r.x,r.y,r.z)<=0||n.lightPointOn.value<=.5)return null;let i=n.lightCenter.value;return[i.x,i.y,i.z]}readback(e){return this.readbacks[e]??null}dispose(){this.disposed=!0,this.worker?.terminate(),this.worker=null;for(let e of this.readbacks)e.dispose();this.lightReadback.dispose(),this.grid?.dispose(),this.grid=null}ensureGrid(e,t,n){let r=e.matrixWorld.elements;if(n===this.gridZones&&r.every((e,t)=>e===this.gridMatrix[t])||this.jobKey!==null)return;let i=`${n.center.join(`,`)}|${n.groundY}|${n.middle}|${n.front}|${r.map(e=>e.toFixed(4)).join(`,`)}`;if(this.gridZones=n,this.gridMatrix.set(r),i===this.gridKey)return;let o=a(n.front),s=n.middle+ji*o,c=[];for(let t=0;t<8;t+=1){let r=e.worldToLocal(this.corner.set(n.center[0]+(t&1?s:-s),n.groundY+(t&2?5*o:-Mi*o),n.center[2]+(t&4?s:-s)));c.push([r.x,r.y,r.z])}let l=Math.max(1e-6,e.scale.x),u=t.uniforms,d={center:[u.zoneCenter.value.x,u.zoneCenter.value.y,u.zoneCenter.value.z],up:[u.zoneUp.value.x,u.zoneUp.value.y,u.zoneUp.value.z],front:u.zoneFront.value,middle:u.zoneMiddle.value,edge:u.zoneEdge.value,ceiling:[u.zoneCeiling.value.x,u.zoneCeiling.value.y,u.zoneCeiling.value.z],ceilingSoft:u.zoneCeilingSoft.value,horizon:u.zoneHorizon.value,horizonSoft:u.zoneHorizonSoft.value,streak:u.zoneStreak.value,streakSoft:u.zoneStreakSoft.value,streakFloor:u.zoneStreakFloor.value},f=Pi(c,Ai*o/l,d);this.job+=1,this.jobKey=i;let p=this.job,m=this.worker??this.startWorker(),h=this.bytes.slice(),g={id:p,bytes:h,spec:f};m.postMessage(g,[h.buffer]),this.pendingSpec=f,this.u.zoneCenter.value.set(...d.center),this.u.reach.value=d.middle+d.edge}pendingSpec=null;gridZones=null;gridMatrix=new Float64Array(16).fill(NaN);startWorker(){let e=new Worker(new URL(new URL(`shadowGrid.worker-B2-TyzRM.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return e.onmessage=e=>this.receiveGrid(e.data),this.worker=e,e}receiveGrid(e){let t=this.pendingSpec;if(this.disposed||e.id!==this.job||!t)return;let n=performance.now(),[r,i,a]=t.dims,o=new Te(e.data,r,i,a);o.format=Fe,o.type=Ee,o.minFilter=Pe,o.magFilter=Pe,o.wrapS=Oe,o.wrapT=Oe,o.wrapR=Oe,o.unpackAlignment=1,o.needsUpdate=!0,this.renderer.initTexture(o),this.grid?.dispose(),this.grid=o,this.u.grid.value=o;let s=t.voxel;this.u.gridMin.value.set(...t.min),this.u.gridMax.value.set(t.min[0]+r*s,t.min[1]+i*s,t.min[2]+a*s),this.u.gridInv.value.set(1/(r*s),1/(i*s),1/(a*s)),this.u.voxel.value=s,this.gridVersion+=1,this.gridKey=this.jobKey,this.jobKey=null,this.stats.gridBuilds+=1,this.stats.gridMs=e.ms,this.stats.uploadMs=performance.now()-n,this.stats.gridDims=[r,i,a]}},Xi=class{stage=`wait`;frames=0;full=!1;next=0;again=!1;uncertain=!1;tries=0;scene=null;run=0;constructor(e=!0){e||(this.stage=`done`,this.full=!0)}get fullLinked(){return this.full}get done(){return this.stage===`done`&&!this.uncertain}step(e){return this.stage===`done`&&!this.uncertain||(this.scene!==e&&this.restart(e),this.stage===`linking`)||(this.uncertain&&!this.again&&(this.uncertain=!1),!this.again&&!this.tick(e))?null:this.advance(e)}retry(){(this.stage===`volumes`||this.stage===`done`)&&(this.tries>=120?(this.again=!1,this.uncertain=!1,this.tries=0):(this.again=!0,this.uncertain=!0,this.stage===`done`&&(this.stage=`volumes`)))}tick(e){return this.stage===`wait`&&e.spares().length===0||(this.frames+=1,this.frames<4)?!1:(this.frames=0,!0)}advance(e){if(this.stage===`wait`)return this.link(e);if(this.stage===`linked`)return this.full=!0,this.stage=`volumes`,null;let t=e.volumes();if(this.again){this.again=!1,this.tries+=1;let e=t[this.next-1]??null;if(e!==null)return this.next>=t.length&&(this.stage=`done`),e}let n=t[this.next]??null;return this.next+=1,this.tries=0,this.next>=t.length&&(this.stage=`done`),n}restart(e){this.scene=e,this.run+=1,this.stage=`wait`,this.frames=0,this.full=!1,this.next=0,this.again=!1,this.uncertain=!1,this.tries=0}link(e){this.stage=`linking`;let t=this.run,n=()=>{t===this.run&&(this.stage=`linked`,this.frames=0)};return e.link([...e.spares(),...e.volumes()]).then(n,n),null}},{add:Zi,combine:Qi,combineGsplat:$i,distance:ea,div:ta,dot:na,dynoBlock:ra,dynoConst:ia,dynoFloat:aa,dynoVec3:oa,mix:sa,mul:ca,sin:la,smoothstep:ua,split:da,splitGsplat:fa,sub:pa,Gsplat:ma}=M,ha=`2.4.0`,ga=`0.180.0`,_a=128,va=.3,ya=.003,ba=.05,xa=.5,Sa=.5,Ca=3e3,wa=16,Ta=5e3,Ea=Object.freeze({x:0,y:1,z:0}),Da=1/30;function Oa(e,t,n){let r=e.position,i=e.target,a=i[0]-r[0],o=i[1]-r[1],s=i[2]-r[2],c=Math.sqrt(a*a+o*o+s*s)||1;Math.sqrt(a*a+s*s)/c<1e-6?t.up.set(0,0,-1):t.up.set(Ea.x,Ea.y,Ea.z),t.position.set(r[0],r[1],r[2]),t.lookAt(i[0],i[1],i[2]),t.fov=e.fovDeg,t.aspect=n,t.near=S,t.far=Math.max(500,c*4),t.updateProjectionMatrix(),t.updateMatrixWorld()}function ka(e){let t=e.u?.grid?.value;return t instanceof Ie?t:null}var Aa=class{onFault;engine=`spark`;engineVersion=`@sparkjsdev/spark@${ha}+three@${ga}`;capabilities;maxActors=8;gl;programs;renderer;camera=new Ae(60,16/9,S,500);assets=new x(e=>{this.lost||e.dispose()});scenes=new Set;draining=new Set;active=null;appliedCameraVersion=NaN;aspect=16/9;asyncErrors=0;sceneUpdates=0;transformUpdates=0;cameraUpdates=0;meshUpdates=0;regeneratedSplats=0;lost=!1;disposed=!1;lostReadbackRejections=0;view;cameraFilterPass=new Gr;cameraFilterFade=0;appliedLensKey=``;lastTargetDistance=1;lensPos=[0,0,0];lensTarget=[0,0,0];lensView={position:[0,0,0],target:[0,0,0],fovDeg:60};flareLamps=[];flareLampsAt=-1;backgroundColor=new je;fogLampColor=new Yr;gpuTimer;genTimer;splatLimit=new Be;lodPosition=[0,0,0];lodTarget=[0,0,0];backgroundWarm;constructor(e,t){this.onFault=t,this.view=e.ownerDocument.defaultView,this.gl=ne(e,`spark`),this.programs=O(this.gl),this.gpuTimer=new ee(this.gl),this.genTimer=new ee(this.gl),this.backgroundWarm=new Xi(this.gl.getExtension(`KHR_parallel_shader_compile`)!==null);try{this.renderer=new Ne({canvas:e,context:this.gl,antialias:!1})}catch(e){throw this.programs.restore(),C(this.gl),e}this.renderer.setClearColor(0,0),this.capabilities=Object.freeze({formats:Object.freeze([`splat`]),maxTextureSize:this.renderer.capabilities.maxTextureSize,objectModifiers:!0,worldModifiers:!0})}async prepareActor(e,t){let n=e.data,r=this.assets.peek(n);if(r)return{key:n,packed:r,splatCount:r.numSplats};let i=new ue({fileBytes:n.bytes,fileType:me.SPLAT});try{await i.initialized}catch(e){throw i.dispose(),e}if(this.disposed||t.aborted)throw i.dispose(),new DOMException(`Aborted`,`AbortError`);let a=this.assets.adopt(n,i);return{key:n,packed:a,splatCount:a.numSplats}}releaseActor(e){this.assets.release(e.key)}createScene(e,t){let n=new Le,r={scene:null},i=new pe({onDirty:()=>{r.scene&&i.enableLod&&(r.scene.needsUpdate=!0)},renderer:this.renderer,autoUpdate:!1,enableLod:!1,minSortIntervalMs:0,maxPixelRadius:_a,accumExtSplats:!0});n.add(i);let a=new dn;n.add(a.mesh);let o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=[];e.forEach((e,r)=>{let i=_t(),a=yi(),h=a.shadow.maps[0]?.value??null;h&&m.push(h);let g=new ge({packedSplats:e.packed,objectModifiers:[i.modifier,this.backgroundWarm.fullLinked?a.modifier:a.liteModifier],worldModifier:i.worldModifier,editable:!1,raycastable:!1,enableLod:!1});g.visible=t.slot(r).visible,n.add(g),o.push(g),s.push(e.packed.numSplats),c.push(i),l.push(a),u.push(this.backgroundWarm.fullLinked),d.push(r===0?new cn(g):null),f.push(r===0?{smoke:new ur(g,`smoke`),cloud:new ur(g,`cloud`),beams:new Hn(g)}:null),p.push(r===0?new Yi(this.renderer,e.packed,e.key.bytes,a.shadow):null)});let h=p[0]??null,g=h?ka(h):null;g&&m.push(g);let _={three:n,spark:i,meshes:o,meshSplats:s,modifiers:c,visuals:l,fullEffects:u,spares:[],warm:{spares:()=>this.sparesOf(_),volumes:()=>this.volumesOf(_),link:e=>We(this.renderer,i,n,this.camera,e)},fogs:d,hazes:f,shadows:p,floor:a,ownedTextures:m,appliedFog:new Float64Array(e.length).fill(NaN),appliedFogColor:new Float64Array(e.length*3).fill(NaN),appliedZones:new Float64Array(e.length).fill(NaN),appliedGlitch:new Float64Array(e.length).fill(NaN),appliedFocus:new Float64Array(e.length).fill(NaN),appliedStage:new Float64Array(e.length).fill(NaN),appliedEye:new Float64Array(e.length).fill(NaN),appliedTransform:new Float64Array(e.length).fill(NaN),appliedBlock:new Float64Array(e.length).fill(NaN),appliedVisual:new Float64Array(e.length).fill(NaN),appliedCamera:NaN,needsUpdate:!0,updateDuringSort:!1,updatesInFlight:0,updateOptions:{scene:n,camera:this.camera},released:!1,onUpdateDone:()=>{--_.updatesInFlight},onUpdateError:e=>{--_.updatesInFlight,!_.released&&this.asyncFault(e)}};return r.scene=_,this.applySlots(_,t),this.scenes.add(_),_}setSplatLimit(e){this.splatLimit.set(e)}warmDone(){return this.backgroundWarm.done}shadowLightInterval(){return this.splatLimit.get()===null?Da:null}applySplatLimit(e){let t=0;for(let n of e.meshSplats)t+=n;let n=e.spark.enableLod,r=this.splatLimit.apply(e.spark,e.meshes,e.spares,t,()=>{e.needsUpdate=!0});return e.spark.enableLod!==n&&this.rebakeShadows(e),r}rebakeShadows(e){e.shadows.forEach((t,n)=>{let r=e.meshes[n]?.packedSplats,i=e.spark.enableLod?r?.lodSplats:r;if(!t||!i)return;let a=t.over(i),o=ka(a);o&&e.ownedTextures.push(o),t.dispose(),a.warm(),e.shadows[n]=a})}async warmScene(e,t,n,r){if(r.aborted||e.released)return;this.applyCamera(n),this.applySlots(e,t);let i=this.backgroundWarm.done?this.showVolumesForWarm(e):[];this.holdVolumes(e);for(let t of e.shadows)t?.warm();if(e.needsUpdate=!1,e.appliedCamera=n.version,await We(this.renderer,e.spark,e.three,this.camera),r.aborted||e.released)this.hideWarmed(i);else{e.updatesInFlight+=1;try{await e.spark.update(e.updateOptions)}finally{--e.updatesInFlight,this.hideWarmed(i),i.length>0&&(e.needsUpdate=!0)}}}hideWarmed(e){for(let t of e)t.mesh.visible=t.visible,t.mesh.opacity=t.opacity}showVolumesForWarm(e){return this.showForWarm(this.volumesOf(e))}warmShown=[];beginWarm(e){this.holdVolumes(e);let t=this.backgroundWarm.step(e.warm);return this.warmShown=t?this.showForWarm([t]):[],this.warmShown.length>0}holdVolumes(e){if(!this.backgroundWarm.done)for(let t of this.volumesOf(e))t.visible=!1}endWarm(e){this.warmShown.length!==0&&(this.hideWarmed(this.warmShown),this.warmShown=[],e.needsUpdate=!0)}volumesOf(e){let t=[];for(let n of e.hazes)n&&t.push(n.smoke.mesh,n.cloud.mesh,n.beams.mesh);for(let n of e.fogs)n&&t.push(n.mesh);return t}showForWarm(e){return e.map(e=>{let t={mesh:e,visible:e.visible,opacity:e.opacity};return e.visible=!0,e.opacity=0,t})}sparesOf(e){let t=e.meshes[0]?.packedSplats,n=e.modifiers[0],r=e.visuals[0];return e.spares.length===0&&t&&n&&r&&e.spares.push(new ge({packedSplats:t,objectModifiers:[n.modifier,r.modifier],worldModifier:n.worldModifier,editable:!1,raycastable:!1,enableLod:!1})),e.spares}syncEffectsProgram(e,t){let n=e.visuals[t],r=this.backgroundWarm.fullLinked||Vt(n.effects);if(e.fullEffects[t]===r)return!1;let i=e.meshes[t];return i.objectModifiers=[e.modifiers[t].modifier,r?n.modifier:n.liteModifier],i.updateGenerator(),e.fullEffects[t]=r,!0}releaseScene(e){if(e.released)return;e.released=!0,this.scenes.delete(e);for(let t of e.meshes)e.three.remove(t);e.three.remove(e.spark);let t=e.spark;clearTimeout(t.sortTimeoutId),clearTimeout(t.updateTimeoutId),this.drainAndDispose(e,performance.now()+Ca)}activate(e){e&&e!==this.active&&(e.needsUpdate=!0),this.active=e}render(e,t,n,r){this.cameraFilterFade=le(`camera`,this.cameraFilterFade,E.state.active,r.dtMs/1e3);let i=s(this.cameraFilterFade),a=this.applyCamera(n,i);this.stepFogColor(r.dtMs/1e3);let o=this.applySlots(e,t)||e.needsUpdate||a;o=this.applySplatLimit(e)||o,e.appliedCamera!==n.version&&(e.appliedCamera=n.version,o=!0),e.updateDuringSort&&!e.spark.sorting&&e.updatesInFlight===0&&(e.updateDuringSort=!1,o=!0),o=this.beginWarm(e)||o,o&&this.regenerate(e,n),this.endWarm(e),this.writeNearEye(e),this.gpuTimer.begin(),this.applySparkDof(e.spark,i),this.renderer.render(e.three,this.camera),this.cameraFilterPass.render(this.renderer,this.camera,{amount:i,state:E.state,lamps:this.lampsOfFlare(),time:k.now()/1e3}),this.gpuTimer.end(),w(this.gpuTimer.stats())}regenerate(e,t){e.needsUpdate=!1,e.spark.sorting&&(e.updateDuringSort=!0);let n=this.lodPosition,r=this.lodTarget;n[0]=t.position[0],n[1]=t.position[1],n[2]=t.position[2],r[0]=t.target[0],r[1]=t.target[1],r[2]=t.target[2],this.splatLimit.choose(e.spark,n,r,k.now()/1e3),e.updatesInFlight+=1,this.sceneUpdates+=1,this.genTimer.begin();let i=this.warmShown.length>0,a=e.spark.current;e.spark.update(e.updateOptions).then(e.onUpdateDone,e.onUpdateError),i&&e.spark.current===a&&this.backgroundWarm.retry(),this.genTimer.end(),re(this.genTimer.stats())}redraw(e){let t=s(this.cameraFilterFade);this.applySparkDof(e.spark,t),this.renderer.render(e.three,this.camera),this.cameraFilterPass.render(this.renderer,this.camera,{amount:t,state:E.state,lamps:this.lampsOfFlare(),time:k.now()/1e3})}writeNearEye(e){e.meshes.forEach((t,n)=>{let r=e.visuals[n]?.effects;r&&(t.updateMatrixWorld(),t.worldToLocal(r.nearEye.value.copy(this.camera.position)),r.nearReach.value=va/Math.max(1e-6,t.scale.x))})}lampsOfFlare(){if(this.flareLampsAt===Tr.version)return this.flareLamps;this.flareLampsAt=Tr.version;let e=D.fixtures;return this.flareLamps=Tr.lights.map((t,n)=>{let r=e[n],i=r?r.dimmer:0,a=r?[r.color[0]*i,r.color[1]*i,r.color[2]*i]:[0,0,0];return{on:a[0]>0||a[1]>0||a[2]>0,position:t.position,direction:t.direction,cosCone:t.cosCone,color:a}}),this.flareLamps}clear(){this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!1),this.renderer.setClearColor(0,0)}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.aspect=e/t,this.appliedCameraVersion=NaN,this.appliedLensKey=``;for(let e of this.scenes)e.appliedCamera=NaN;return{width:this.gl.drawingBufferWidth,height:this.gl.drawingBufferHeight}}readPixels(){this.renderer.setRenderTarget(null);let e=this.gl.drawingBufferWidth,t=this.gl.drawingBufferHeight,n=new Uint8Array(e*t*4),r=this.gl,i=r.getParameter(r.PIXEL_PACK_BUFFER_BINDING);return r.bindBuffer(r.PIXEL_PACK_BUFFER,null),r.readPixels(0,0,e,t,r.RGBA,r.UNSIGNED_BYTE,n),r.bindBuffer(r.PIXEL_PACK_BUFFER,i),{width:e,height:t,pixels:n}}pickPoint(e,t){let n=this.active;if(!n)return null;let r=new _e;r.setFromCamera(new fe(e*2-1,1-t*2),this.camera);let i=null,a=1/0;for(let e of n.meshes){let t=e.packedSplats;if(!t||!e.visible)continue;let n=e.matrixWorld.clone().invert(),o=r.ray.origin.clone().applyMatrix4(n),s=r.ray.direction.clone().transformDirection(n),c=[];t.forEachSplat((e,t,n,r,i)=>{let a=t.x-o.x,l=t.y-o.y,u=t.z-o.z,d=a*s.x+l*s.y+u*s.z;if(d<xa)return;let f=Math.min(ba,Math.max(n.x,n.y,n.z))+d*ya;a*a+l*l+u*u-d*d<f*f&&c.push({along:d,opacity:i})}),c.sort((e,t)=>e.along-t.along);let l=1;for(let t of c)if(l*=1-t.opacity,!(l>Sa)){if(t.along<a){a=t.along;let n=o.clone().addScaledVector(s,t.along).applyMatrix4(e.matrixWorld);i=[n.x,n.y,n.z]}break}}return i}diagnostics(){let e=this.active,t=this.renderer.info;return{shaderPrograms:t.programs?.length??null,backend:{contextLost:this.gl.isContextLost(),maxTextureSize:this.capabilities.maxTextureSize,sharedAssets:this.assets.size,backgroundWarmDone:this.backgroundWarm.done,engineScenes:this.scenes.size,drainingScenes:this.draining.size,sorting:e?e.spark.sorting:!1,sparkActiveSplats:e?e.spark.activeSplats:0,updatesInFlight:e?e.updatesInFlight:0,sceneUpdates:this.sceneUpdates,transformUpdates:this.transformUpdates,cameraUpdates:this.cameraUpdates,meshUpdates:this.meshUpdates,regeneratedSplats:this.regeneratedSplats,shaderCompiles:this.programs.compiles(),programLinks:this.programs.links(),asyncErrors:this.asyncErrors,lostReadbackRejections:this.lostReadbackRejections,geometries:t.memory.geometries,textures:t.memory.textures}}}contextLost(){this.lost=!0;let e=this.view;if(!e)return;let t=e=>{e.reason===void 0&&(e.preventDefault(),this.lostReadbackRejections+=1)};e.addEventListener(`unhandledrejection`,t),e.setTimeout(()=>e.removeEventListener(`unhandledrejection`,t),Ta)}dispose(){if(!this.disposed){this.disposed=!0,this.active=null;for(let e of[...this.scenes])this.releaseScene(e);this.assets.clear(),this.cameraFilterPass.dispose(),this.gpuTimer.dispose(),this.genTimer.dispose(),re(null),w(null),this.renderer.dispose(),this.programs.restore(),C(this.gl)}}lensKey(e){let t=E.state;return e<=0?`off`:`${e.toFixed(4)}:${t.focalLength}:${t.keepFraming}:${t.distortion}`}applySparkDof(e,t){let n=E.state,r=te(this.lastTargetDistance,n.focalLength,n.dof,n.focusShift,t);e.focalDistance=r.focalDistance,e.apertureAngle=r.apertureAngle,e.falloff=r.falloff}applyCamera(e,t=0){let n=this.lensKey(t);if(this.appliedCameraVersion===e.version&&this.appliedLensKey===n)return!1;let r=this.appliedLensKey!==n,i=E.state,a=this.lensPos,o=this.lensTarget,s=this.lensView;a[0]=e.position[0],a[1]=e.position[1],a[2]=e.position[2],o[0]=e.target[0],o[1]=e.target[1],o[2]=e.target[2];let c=ie(a,o,e.fovDeg,{focalLength:i.focalLength,keepFraming:i.keepFraming,distortion:i.distortion},t);if(s.position[0]=c.position[0],s.position[1]=c.position[1],s.position[2]=c.position[2],s.target[0]=o[0],s.target[1]=o[1],s.target[2]=o[2],s.fovDeg=c.fovDeg,this.lastTargetDistance=c.targetDistance,Oa(s,this.camera,this.aspect),r)for(let e of this.scenes)e.appliedEye.fill(NaN);return this.appliedCameraVersion=e.version,this.appliedLensKey=n,this.cameraUpdates+=1,!0}zoneVisible=new Float64Array([1,1,1]);zoneClock=NaN;zoneLocal=new j;stepZones(){let e=k.now()/1e3,n=Number.isNaN(this.zoneClock)?0:Math.min(.25,e-this.zoneClock);this.zoneClock=e;let r=t.zones;this.effectsFrame=r?o.tick(n,[r.center[0],r.groundY,r.center[2]],r.middle,r.front):null;let i=this.touchRunning;ce.tick(n),this.touchRunning=ce.running(),ae.tick(n),Tr.tick(n);let a=t.target,s=n/Math.max(.05,t.seconds),c=!1;return[a.front,a.middle,a.back].forEach((e,t)=>{let n=this.zoneVisible[t];n!==e&&(this.zoneVisible[t]=e>n?Math.min(e,n+s):Math.max(e,n-s),c=!0)}),c||this.effectsFrame!==null&&o.running()||ae.running()||Tr.running()||this.touchRunning||i}touchRunning=!1;effectsFrame=null;effectsInverse=new we;effectsVector=new j;touchVector=new j;focusVector=new j;focusAim=new j;rigVector=new j;rigPlace=new j;rigAim=new j;rigInverse=new we;fogColor(e){let t=this.fogLampColor.value;return t&&D.following&&D.connected?t:(e.followTheme?_.a:null)??e.color}stepFogColor(e){let t=l.state,n=D.following&&D.connected?Jr(D.fixtures,d(t)):null;this.fogLampColor.update(n,e)}writeEffects(e,n,i){let a=e.effects,s=this.effectsFrame,c=o.state,l=t.zones,u=[0,0,0];a.stageAmbient.value=m.ambient,n.updateMatrixWorld();let d=Math.max(1e-6,n.scale.x);if(!s||!l){for(let e of[`lineZones`,`expandZones`,`lightZones`,`voidZones`,`glitchZones`])a[e].value.set(...u);a.glitchBurst.value=0,a.focusCount.value=0,this.writeTouch(a,n,d);return}let f=this.effectsInverse.copy(n.quaternion).invert(),p=this.effectsVector,h=c.line.followTheme&&_.b?_.b:c.line.color,g=c.expand.followTheme&&_.b?_.b:c.expand.color,v=c.light.followTheme&&_.a?_.a:c.light.colorA,b=c.light.ambientColor,x=c.void.followTheme&&_.b?_.b:c.void.rim,S=(e,t)=>{t.copy(n.worldToLocal(p.set(e[0],e[1],e[2])))},C=(e,t)=>{t.set(e[0],e[1],e[2]).applyQuaternion(f).normalize()};a.time.value=s.time,S([l.center[0],l.groundY,l.center[2]],a.center.value),C([0,1,0],a.up.value),a.lineZones.value.set(...s.lineZones),a.lineA.forEach((e,t)=>{let n=s.lines[t];if(!n){a.lineB[t].value.set(0,0,0,0);return}let r=this.effectsVector;S(n.position,r);let i=r.x,o=r.z;C(n.heading,r);let c=Math.hypot(r.x,r.z)||1;e.value.set(i,o,r.x/c,r.z/c),a.lineB[t].value.set(n.halfLength/d,n.wake/d,n.strength,n.ash/d)}),a.lineWidth.value=c.line.width/d,a.lineDissolve.value=c.line.dissolve,a.lineRipple.value=c.line.ripple/d,a.lineChaos.value=c.line.chaos,a.lineGrain.value=c.line.grain,a.lineScatter.value=c.line.scatter/d,a.lineColor.value.set(...h),a.expandZones.value.set(...s.expandZones),a.expandProgress.value=s.expandProgress,a.expandReach.value=s.expandReach/d,a.expandWidth.value=c.expand.width,a.expandGrain.value=c.expand.grain,a.expandScatter.value=c.expand.scatter/d,a.expandRipple.value=c.expand.ripple,a.expandDissolve.value=c.expand.dissolve,a.expandColor.value.set(...g),a.lightZones.value.set(...s.lightZones),S(s.lightCenter,a.lightCenter.value),a.lightRadius.value=c.light.radius*s.lightUnit/d,a.lightAim.value=s.lightAim/d,a.lightIntensity.value=c.light.intensity,a.lightAmbient.value=c.light.ambient,a.lightFill.value=c.light.mode===`ring`?c.light.fill:0,a.lightPointOn.value=c.light.mode===`ring`?0:1,a.lightRingOn.value=+(c.light.mode===`ring`),a.lightBeam.value=c.light.mode===`beam`?Math.max(.01,c.light.beam):0,a.lightBeamSoft.value=c.light.beamSoft;let w=[0,0,0,0],T=this.effectsVector;a.lightPulses.forEach((e,t)=>{let n=s.lightPulses[t];n?(S(n.place,T),e.value.set(T.x,T.y,T.z,n.front/d),w[t]=n.gain):e.value.set(0,0,0,0)}),a.lightPulseGain.value.set(w[0],w[1],w[2],w[3]),a.lightPulseUnit.value.setScalar(s.lightUnit/d),C(s.lightDirection,a.lightDirection.value),a.lightColorA.value.set(...v),a.lightAmbientColor.value.set(...b);let E=r.lights,D=0;E.forEach((e,t)=>{let n=a.focusA[t];if(!n)return;let i=ae.frame(t,e);S([l.center[0]+i.x,l.groundY+e.height,l.center[2]+i.z],this.focusVector),n.value.set(this.focusVector.x,this.focusVector.y,this.focusVector.z,e.size/d),a.focusB[t].value.set(e.color[0]*e.force*i.gain,e.color[1]*e.force*i.gain,e.color[2]*e.force*i.gain,e.on&&r.enabled?1:0),C([i.aimX-i.x,e.aimHeight-e.height,i.aimZ-i.z],this.focusAim),a.focusC[t].value.set(this.focusAim.x,this.focusAim.y,this.focusAim.z,Math.cos(.04+.96*e.opening)),a.focusD[t].value.set(e.edge,0,0,0),e.on&&r.enabled&&(D+=1)}),D+=this.writeRigLights(a,n,d),a.focusCount.value=D,a.voidZones.value.set(...s.voidZones),S(s.voidCenter,a.voidCenter.value),a.voidStrength.value=s.voidStrength,a.voidRadius.value=c.void.radius/d,a.voidSpin.value=c.void.spin,a.voidDarkness.value=c.void.darkness,a.voidRim.value.set(...x),a.glitchZones.value.set(...s.glitchZones),a.glitchAmount.value=c.glitch.amount*s.glitchFade,a.glitchBlock.value=c.glitch.block/d,a.glitchJump.value=c.glitch.jump,a.glitchStep.value=s.glitchStep,a.glitchAge.value=s.glitchAge,a.glitchRest.value=s.glitchRest,a.glitchBurst.value=s.glitchBurst,a.glitchMode.value=Math.min(2,Math.max(0,Math.round(c.glitch.mode))),a.glitchFlicker.value=Math.min(1,Math.max(0,c.glitch.flicker))*20,a.glitchChaos.value=Math.min(1,Math.max(0,c.glitch.chaos));let O=y.get();a.glitchObjCount.value=Math.min(O.length,a.glitchObjMin.length),O.slice(0,a.glitchObjMin.length).forEach((e,t)=>{this.writeGlitchObject(a,n,e,t)}),this.writeTouch(a,n,d)}writeGlitchObject(e,t,n,r){let i=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0],o=this.touchVector;for(let e=0;e<8;e+=1){t.worldToLocal(o.set(e&1?n.max[0]:n.min[0],e&2?n.max[1]:n.min[1],e&4?n.max[2]:n.min[2]));let r=[o.x,o.y,o.z];for(let e=0;e<3;e+=1)i[e]=Math.min(i[e],r[e]),a[e]=Math.max(a[e],r[e])}e.glitchObjMin[r].value.set(i[0],i[1],i[2],0),e.glitchObjMax[r].value.set(a[0],a[1],a[2],0)}writeTouch(e,t,n){let r=ce.frame();if(e.touchKind.value=0,!r)return;if(r.kind===`light`){this.writeTouchLight(e,t,n,r);return}let i=this.touchVector;if(t.worldToLocal(i.set(r.point[0],r.point[1],r.point[2])),e.touchPoint.value.copy(i),e.touchUnit.value=1/n,e.touchAge.value=r.age,r.expand){let t=o.state;e.touchKind.value=1,e.touchFront.value=r.expand.front,e.touchGain.value=r.expand.gain,e.touchColor.value.set(...t.expand.followTheme&&_.b?_.b:t.expand.color)}else r.glitch&&(e.touchKind.value=2,e.touchRest.value=r.glitch.rest,e.touchSeed.value=r.glitch.seed)}writeTouchLight(e,t,n,r){let i=r.light;if(!i)return;let a=e.lightZones.value;if(a.x===0&&a.y===0&&a.z===0){let t=o.state,n=t.light.followTheme&&_.a?_.a:t.light.colorA;e.lightZones.value.set(1,1,1),e.lightAmbient.value=1,e.lightAmbientColor.value.set(1,1,1),e.lightFill.value=0,e.lightPointOn.value=0,e.lightBeam.value=0,e.lightIntensity.value=5,e.lightColorA.value.set(...n),e.lightPulseGain.value.set(0,0,0,0),e.lightPulseUnit.value.setScalar(1)}e.lightIntensity.value===0&&(e.lightIntensity.value=5,e.lightPointOn.value=0,e.lightBeam.value=0,e.lightPulseGain.value.set(0,0,0,0)),e.lightRingOn.value===0&&e.lightPulseGain.value.set(0,0,0,0),e.lightRingOn.value=1;let s=e.lightPulses[3];if(!s)return;let c=this.touchVector;t.worldToLocal(c.set(r.point[0],r.point[1],r.point[2])),s.value.set(c.x,c.y,c.z,i.front/n),e.lightPulseUnit.value.w=1;let l=e.lightPulseGain.value;e.lightPulseGain.value.set(l.x,l.y,l.z,i.gain)}writeRigLights(e,t,n){let r=this.rigInverse.copy(t.quaternion).invert(),i=Tr.lights,a=0;return e.focusA.forEach((o,s)=>{if(s<4)return;let c=i[s-4];c?(this.rigPlace.copy(t.worldToLocal(this.rigVector.set(c.position[0],c.position[1],c.position[2]))),o.value.set(this.rigPlace.x,this.rigPlace.y,this.rigPlace.z,c.size/n),e.focusB[s].value.set(c.color[0],c.color[1],c.color[2],+!!c.on),this.rigAim.set(c.direction[0],c.direction[1],c.direction[2]).applyQuaternion(r).normalize(),e.focusC[s].value.set(this.rigAim.x,this.rigAim.y,this.rigAim.z,c.cosCone),e.focusD[s].value.set(c.edge,c.aim/n,0,0),c.on&&(a+=1)):(e.focusB[s].value.set(0,0,0,0),e.focusC[s].value.set(0,0,0,-2))}),a}applyHaze(e,r){let i=e.hazes[r],o=t.zones;if(!i)return!1;let s=n.state,c={visible:!1,amount:0,inner:0,outer:1,gapAt:0,gap:0,bottom:0,top:1,drift:0,ambient:0},l=k.now()/1e3,u=Number.isNaN(this.hazeFadeAt)?0:Math.max(0,Math.min(.25,l-this.hazeFadeAt));this.hazeFadeAt=l;let d=this.fadedHaze(`smoke`,o?oe(s.smoke,o):c,u),f=this.fadedHaze(`cloud`,o?p(s.cloud,o,A.fixtures):c,u),m=o?[o.center[0],o.groundY,o.center[2]]:[0,0,0],h=e.visuals[r].effects,g=i.smoke.update(d,m,this.camera.position,h,l),_=i.cloud.update(f,m,this.camera.position,h,l),v=this.beamSmoke;v.visible=d.visible,v.amount=d.amount,v.gain=se(s.smoke);let y=i.beams.update(v,m,this.camera.position,h,l,o?a(o.front):1);return g||_||y}hazeFade={smoke:0,cloud:0};hazeShape={smoke:null,cloud:null};hazeFadeAt=NaN;fadedHaze(e,t,n){let r=le(e,this.hazeFade[e],t.visible,n);this.hazeFade[e]=r,t.visible&&(this.hazeShape[e]=t);let i=t.visible?t:this.hazeShape[e]??t;return{...i,visible:r>0,amount:i.amount*s(r)}}beamSmoke={visible:!1,amount:0,gain:1};writeZones(e,n){let r=t.zones;if(!r){e.writeZones([0,0,0],1e6,2e6,[1,1,1]);return}n.updateMatrixWorld();let i=n.worldToLocal(this.zoneLocal.set(r.center[0],r.groundY,r.center[2])),a=Math.max(1e-6,n.scale.x),o=n.worldToLocal(new j(r.center[0],r.groundY+1,r.center[2])).sub(i).normalize();e.writeZones([i.x,i.y,i.z],r.front/a,r.middle/a,this.zoneVisible,{up:[o.x,o.y,o.z],ceiling:[r.ceiling[0]/a,r.ceiling[1]/a,r.ceiling[2]/a],ceilingSoft:r.ceilingSoft/a,horizon:r.horizon/a,horizonSoft:r.horizonSoft/a,streak:r.streak/a,streakSoft:r.streakSoft/a,streakFloor:r.streakFloor/a})}applyFloor(e){let n=c.state,r=n.followTheme&&_.b?_.b:n.color;e.floor.update(n,this.camera.position,t.zones?.groundY??0,r);let i=n.background,a=i[0]===0&&i[1]===0&&i[2]===0;n.active&&!a?(this.backgroundColor.setRGB(i[0],i[1],i[2]),e.three.background=this.backgroundColor):e.three.background=null}applySlots(e,n){let i=!1;this.applyFloor(e);let a=this.stepZones(),s=v.get();for(let c=0;c<e.meshes.length;c+=1){let u=n.slot(c),f=e.meshes[c],p=!1;if(e.appliedTransform[c]!==u.transformVersion){let t=u.translation,n=u.rotation;f.position.set(t[0],t[1],t[2]),f.quaternion.set(n[0],n[1],n[2],n[3]),f.scale.setScalar(u.scale),f.updateMatrixWorld(),e.appliedTransform[c]=u.transformVersion,this.transformUpdates+=1,e.appliedEye[c]=NaN,p=!0}e.appliedBlock[c]!==u.blockVersion&&(e.modifiers[c].write(u.block),e.appliedBlock[c]=u.blockVersion,p=!0);let h=n.visual(c);e.appliedVisual[c]!==h.version&&(e.visuals[c].write(h),e.appliedVisual[c]=h.version,p=!0);let g=e.fogs[c];if(g){let t=l.state,n=this.fogColor(t);g.update(t,l.version,k.now()/1e3,n,e.visuals[c].effects)&&(i=!0);let r=c*3,a=e.appliedFogColor[r]!==n[0]||e.appliedFogColor[r+1]!==n[1]||e.appliedFogColor[r+2]!==n[2];if(e.appliedFog[c]!==l.version||g.moved||a){let i=g.localCenter,a=d(t),o=[+!!a.front,+!!a.middle,+!!a.back];e.visuals[c].writeGlow([i.x,i.y,i.z],g.localRadius*t.glowReach,n,t.active?t.glow:0,o),e.appliedFog[c]=l.version,e.appliedFogColor[r]=n[0],e.appliedFogColor[r+1]=n[1],e.appliedFogColor[r+2]=n[2],p=!0}}let _=this.effectsFrame?this.effectsFrame.glitchBurst:0,v=r.version+ae.version*1e6+Tr.version*1e9,b=t.version+o.version*1e6+y.version*1e11;if((a||e.appliedZones[c]!==b||e.appliedGlitch[c]!==_||e.appliedFocus[c]!==v||e.appliedStage[c]!==m.version)&&(this.writeZones(e.visuals[c],f),this.writeEffects(e.visuals[c],f,u),e.appliedZones[c]=b,e.appliedGlitch[c]=_,e.appliedFocus[c]=v,e.appliedStage[c]=m.version,p=!0),this.syncEffectsProgram(e,c)&&(p=!0),e.appliedEye[c]!==this.appliedCameraVersion){let t=e.visuals[c].effects;t.eye.value.copy(f.worldToLocal(this.effectsVector.copy(this.camera.position))),e.appliedEye[c]=this.appliedCameraVersion,(t.focusCount.value>.5||t.lightZones.value.x>0||t.lightZones.value.y>0||t.lightZones.value.z>0)&&(p=!0)}let x=e.shadows[c];x&&x.update(f,e.visuals[c],t.zones,this.shadowLightInterval())&&(p=!0),this.applyHaze(e,c)&&(i=!0),s&&e.visuals[c].writeLayers(s)&&(p=!0),p&&(f.updateVersion(),this.meshUpdates+=1,this.regeneratedSplats+=e.meshSplats[c],i=!0)}return i}drainAndDispose(e,t){let n=e.spark;if((n.sorting||e.updatesInFlight>0)&&performance.now()<t)this.draining.add(e),setTimeout(()=>this.drainAndDispose(e,t),wa);else{this.draining.delete(e),clearTimeout(n.sortTimeoutId),clearTimeout(n.updateTimeoutId);for(let t of e.fogs)t?.dispose();e.spares.length=0;for(let t of e.hazes)t?.smoke.dispose(),t?.cloud.dispose(),t?.beams.dispose();for(let t of e.shadows)t?.dispose();e.floor.dispose();for(let t of e.ownedTextures)t.dispose();this.lost?(n.sortWorker?.dispose(),n.sortWorker=null,n.lodWorker?.dispose(),n.lodWorker=null):(n.dispose(),n.geometry.dispose(),n.material.dispose())}}asyncFault(e){this.asyncErrors+=1,!(this.disposed||this.gl.isContextLost())&&this.onFault(e)}};async function ja(e,t){let n=new Aa(e,t);return new b(n,e,t)}export{ja as createSparkRenderer};