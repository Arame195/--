"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[200],{3819:(e,o,t)=>{t.d(o,{mountSculpture:()=>m});var n=t(5269),r=t(9625);let a=2*Math.PI,i=new n.Pq0(0,0,1),l=Math.cos,c=Math.sin;function s(e,o){if(1===o)return new n.Pq0(2.15*l(e),1.85*c(e),1.28*c(2*e+.45));if(2===o){let o=2+.73*l(4*e);return new n.Pq0(o*l(e),o*c(e),.95*c(4*e))}return new n.Pq0(c(e)+2*c(2*e),l(e)-2*l(2*e),-1.08*c(3*e))}let d=`
attribute float ambient;
varying vec3 vNormal, vPoint;
varying float ao;
void main(){
  vNormal=normalMatrix*normal;
  vPoint=(modelMatrix*vec4(position,1.)).xyz;
  ao=ambient;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,v=`
varying vec3 vNormal,vPoint;
varying float ao;
float band(float x, float a, float b, float edge, float falloff) {
  return smoothstep(a-edge,a+edge,x)*(1.-smoothstep(b-falloff,b+falloff,x));
}
vec3 environment(vec3 r, vec3 p) {
  float h=r.y+.14*r.x+.105*r.z+.085*p.y;
  float x=r.x-.27*r.y+.11*p.x;
  vec3 steel=vec3(.85,.88,.99);
  vec3 purple=vec3(.36,.17,1.);
  vec3 color=vec3(.021,.022,.042);
  color+=steel*(.11+.18*r.z)*smoothstep(-.3,1.,h);
  color+=steel*band(h,.28,.59,.012,.22)*(.53+.5*r.z);
  color+=vec3(.95,.96,1.)*band(h,.76,1.1,.028,.1)*(.84-.29*r.x);
  color+=vec3(.65,.66,.72)*band(h,.68,.695,.009,.014);
  color+=vec3(.95,.96,1.)*band(x,-1.2,-.68,.22,.022)*(.67-.36*r.z);
  color+=steel*band(x,-.64,-.54,.008,.075)*.7;
  color+=vec3(.66,.65,.78)*band(x,.51,.84,.19,.014)*smoothstep(-.5,.1,r.z);
  color+=steel*band(x,.89,1.24,.015,.25)*.95;
  color+=purple*band(h,-.77,-.27,.018,.27)*(.5-.31*r.z);
  color+=vec3(.34,.21,1.)*band(h,-.93,-.81,.14,.016)*(.68+.22*r.x);
  color+=vec3(.8,.76,1.)*band(h,-.82,-.79,.019,.009)*.68;
  float twist=r.z-.38*r.x+.08*p.y;
  color+=purple*band(twist,-1.2,-.43,.04,.32)*.72;
  color+=steel*band(twist,-.6,-.52,.07,.009)*.98;
  return color;
}
void main() {
  vec3 n=normalize(vNormal);
  vec3 eye=normalize(vec3(vPoint.xy*.21,-1.));
  vec3 r=reflect(eye,n);
  float edge=pow(1.-clamp(n.z,0.,1.),3.);
  vec3 col=environment(r,vPoint);
  col=pow(col*.91,vec3(1.48));
  col*=mix(.45,1.,smoothstep(-.40,.17,r.z));
  col+=vec3(.31,.18,.97)*band(r.z-.38*r.x,-.89,-.64,.01,.16)*.76;
  col+=vec3(.91,.97,1.)*band(r.y+.14*r.x,.49,.54,.017,.007)*.5;
  col=col/(.95+.19*max(0.,max(col.r,col.g)-.9));
  col*=mix(.13,1.02,ao);
  col+=edge*mix(vec3(.37,.19,.91),vec3(.93,.92,1.),smoothstep(-.25,.25,vPoint.y));
  col+=vec3(.14,.065,.51)*pow(max(0.,-vPoint.y),3.);
  gl_FragColor=vec4(col,1.);
}`;function m(e,o,t,m){let p=new r.JeP({canvas:e,alpha:!0,antialias:!0,powerPreference:"low-power"}),u=new n.Z58,h=new n.qUd(-1,1,1,-1,.1,10);h.position.z=3;let x=new n.eaF(function(e,o){let t=o?196:384,r=o?48:100,d=new n.LoY,v=[],m=[],p=[],u=Array.from({length:48},(o,t)=>s(a*t/48,e)),h=new n.Pq0,x=new n.Pq0;for(let o=0;o<t;o++){let n=o*a/t,d=s(n,e),f=s(n+.001,e).sub(s(n-.001,e)).normalize(),w=f.clone().cross(i).normalize(),b=f.clone().cross(w),y=(0===e?1.5*n+.65*c(3*n):1===e?1.5*n:2*n)+.25,g=w.clone().multiplyScalar(l(y)).addScaledVector(b,c(y)),z=b.multiplyScalar(l(y)).addScaledVector(w,-c(y)),P=0===e?.821+.086*c(3*n+.45):1===e?1.1:.79;for(let i=0;i<r;i++){let s=a*i/r,f=P*(1-.056*l(4*s)+.023*c(2*s+3*n)+.018*l(6*s+6*n));h.copy(d).addScaledVector(g,f*l(s)*(1===e?1.26:1.04)).addScaledVector(z,f*c(s)*(1===e?.59:.88)),v.push(h.x,h.y,h.z);let w=0;for(let e=0;e<u.length;e++){let o=x.subVectors(u[e],h).lengthSq();u[e].distanceToSquared(d)>2.35&&(w+=1/(.4+o*o))}p.push(Math.exp(-w*(0===e?.36:.29)));let b=o*r+i,y=o*r+(i+1)%r,q=(o+1)%t*r;m.push(b,y,q+i,y,q+(i+1)%r,q+i)}}d.setAttribute("position",new n.qtW(v,3)),d.setAttribute("ambient",new n.qtW(p,1)),d.setIndex(m),d.computeVertexNormals(),d.rotateZ([.49,-.58,.35][e]),d.rotateY([-.37,.64,-.42][e]),d.rotateX([.12,.12,.31][e]),d.center(),d.computeBoundingBox();let f=d.boundingBox.getSize(new n.Pq0),w=1.86/Math.max(f.x,f.y);return d.scale(w,w,w),d}(o,t),new n.BKk({vertexShader:d,fragmentShader:v}));u.add(x);let f=()=>{let o=Math.min(t?720:1600,Math.round(e.clientWidth*Math.min(Math.max(devicePixelRatio,t?1:1.55),t?1.6:2)));p.setSize(o,o,!1),p.render(u,h)},w=new ResizeObserver(f);w.observe(e),f();let b=0,y=0,g=0,z=0,P=0,q=!1;function M(e){"touch"!==e.pointerType&&(z=(e.clientX/window.innerWidth-.5)*.49,P=(e.clientY/window.innerHeight-.5)*.46)}function S(e){y=requestAnimationFrame(S),e-g<(t?40:16)||(b+=Math.min(.06,(e-g)/1e3),g=e,x.rotation.y+=(z+.105*c(.45*b)-x.rotation.y)*.055,x.rotation.x+=(P+.075*c(.6*b)-x.rotation.x)*.055,x.rotation.z=.065*c(.38*b),x.position.y=.019*c(1.14*b),p.render(u,h))}function A(){cancelAnimationFrame(y),m||!q||document.hidden||(y=requestAnimationFrame(S))}let N=new IntersectionObserver(([e])=>{q=e.isIntersecting,A()});return N.observe(e),m||window.addEventListener("pointermove",M),document.addEventListener("visibilitychange",A),()=>{cancelAnimationFrame(y),window.removeEventListener("pointermove",M),document.removeEventListener("visibilitychange",A),w.disconnect(),N.disconnect(),x.geometry.dispose(),x.material.dispose(),p.dispose()}}}}]);