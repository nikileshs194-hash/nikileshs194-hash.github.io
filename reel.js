/* Curved screens on the inside of a cylinder, with blurred floor reflections. Plain WebGL2, no libraries. */
window.Reel = class {
  constructor(items) {
    const cv = this.cv = document.createElement("canvas"), g = this.g = cv.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
    this.items = items.map(it => ({ n: it.shots.length, it, avg: [.2, .2, .25] }));
    if (!g) return;
    cv.addEventListener("webglcontextlost", () => { this.g = null; });
    const prog = (v, f) => { const p = g.createProgram(); [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const o = g.createShader(t); g.shaderSource(o, "#version 300 es\nprecision highp float;\n" + s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); g.attachShader(p, o); }); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i).name; u[a] = g.getUniformLocation(p, a); } return { p, u }; };
    const head = `in vec2 p; out vec2 v; uniform float A,R,C,F,S,Y,O,L; void put(vec3 q){ float d=max(C-q.z,.05); gl_Position=vec4(F*q.x,F*S*q.y+O*d,0.,d); }`;
    this.scr = prog(head + `uniform float HW,M; void main(){ v=p; float a=A+(p.x-.5)*2.*HW, y=p.y-.5+Y; if(M>.5) y=2.*L-y; put(vec3(R*sin(a),y,-R*cos(a))); }`,
      `in vec2 v; out vec4 o; uniform sampler2D T; uniform float N,P,D,M,E; 
      vec3 at(vec2 u,float l){ u=clamp(u,.003,.997); vec2 q=vec2(u.x,P+(1.-u.y)/N); return l<0.?texture(T,q).rgb:textureLod(T,q,l).rgb; }
      void main(){ vec2 h=vec2(.8,.5),q=abs((v-.5)*vec2(1.6,1.))-h+.028; float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.028; float w=fwidth(s)+1e-5, a=smoothstep(w*.6,-w*.6,s);
      if(M<.5){ vec3 c=at(v,-1.); float rim=smoothstep(-.012,0.,s)*.16; o=vec4((c*D+rim*D)*a,a)*E; }
      else { float b=v.y; vec3 c=vec3(0.); for(int i=0;i<9;i++){ vec2 k=vec2(float(i%3)-1.,float(i/3)-1.); c+=at(v+k*(.006+.035*b),1.+4.*b); } c/=9.; float e=smoothstep(0.,.02+.12*b,-s)*pow(max(0.,1.-b*1.15),2.2)*.42*D*E; o=vec4(c*e,e*.35); } }`);
    this.flr = prog(head + `void main(){ v=vec2(p.x*2.-1.,p.y); vec3 c=vec3(R*sin(A),L,-R*cos(A)); put(c+vec3(cos(A),0.,sin(A))*v.x*1.5+vec3(-sin(A),0.,cos(A))*(v.y*2.3-.12)); }`,
      `in vec2 v; out vec4 o; uniform vec3 G; uniform float E; float h(vec2 q){ return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5); } void main(){ float a=exp(-v.x*v.x*3.4)*smoothstep(1.,0.,v.y)*smoothstep(0.,.05,v.y)*exp(-v.y*2.4)*(1.-smoothstep(.7,1.,abs(v.x))); o=vec4(max(G*a*E*.62+(h(gl_FragCoord.xy)-.5)/255.*step(.002,a),0.),0.); }`);
    const N = 28, pts = []; for (let i = 0; i <= N; i++) pts.push(i / N, 0, i / N, 1);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(pts), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); this.count = pts.length / 2;
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    const an = g.getExtension("EXT_texture_filter_anisotropic");
    this.items.forEach(async o => {
      const w = innerWidth < 800 ? 800 : 1280, h = w * .625, c = document.createElement("canvas");
      const load = (s, again) => new Promise(r => { const m = new Image(); m.onload = () => r(m); m.onerror = () => again ? setTimeout(() => load(s).then(r), 1500) : r(null); m.src = "assets/work/" + s + ".webp"; });
      const pics = (await Promise.all(o.it.shots.map(s => load(s, true)))).filter(Boolean); if (!pics.length) return; // a picture that will not load is left out, never drawn black
      o.n = pics.length; c.width = w; c.height = h * o.n; const x = c.getContext("2d", { willReadFrequently: true });
      pics.forEach((m, i) => x.drawImage(m, 0, i * h, w, h));
      const t = document.createElement("canvas"); t.width = t.height = 4; const y = t.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(c, 0, 0, w, h, 0, 0, 4, 4); const d = y.getImageData(0, 0, 4, 4).data; o.avg = [0, 1, 2].map(k => { let s = 0; for (let i = k; i < 64; i += 4) s += d[i]; return s / 16 / 255; });
      o.tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, o.tex); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    });
  }
  host(el) { if (this.cv.parentNode !== el) el.prepend(this.cv); const d = Math.min(devicePixelRatio, 2), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } }
  flat(s, list) { const m = this.img ||= Object.assign(new Image(), { className: "flat", alt: "" }); if (s.L == null) { m.remove(); return; } const q = list.reduce((a, b) => Math.abs(b.a) < Math.abs(a.a) ? b : a), u = `assets/work/${this.items[q.i].it.shots[0]}.webp`; if (this.src !== u) m.src = this.src = u; if (m.parentNode !== this.cv.parentNode) this.cv.after(m); }
  /* a page scroll that rests on each screen, like a recording */
  pan(o, t) { if (o.n < 2) return 0; const c = 2.6, k = (t / c) % (2 * o.n - 2), i = Math.floor(k), f = Math.min(1, Math.max(0, (k - i - .55) / .45)), e = f * f * (3 - 2 * f), x = i + e; return (x > o.n - 1 ? 2 * o.n - 2 - x : x) / o.n; }
  draw(s, list, t) {
    const g = this.g; if (!g) return this.flat(s, list); const { width: w, height: h } = this.cv; g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    const set = (P, a) => { g.useProgram(P.p); const v = { A: a, R: s.R, C: s.C, F: s.fill * (s.R + (s.C0 ?? s.C)) / .8, S: w / h, Y: 0, O: s.O, L: s.L ?? 0, HW: .8 / s.R }; for (const k in v) P.u[k] && g.uniform1f(P.u[k], v[k]); };
    const vis = list.filter(q => Math.abs(q.a) < s.cull && this.items[q.i].tex && q.e > .003).sort((a, b) => Math.abs(b.a) - Math.abs(a.a));
    if (s.L != null) for (const q of vis) { set(this.flr, q.a); g.uniform3fv(this.flr.u.G, this.items[q.i].avg.map(x => x * .8 + .1)); g.uniform1f(this.flr.u.E, q.e); g.drawArrays(g.TRIANGLE_STRIP, 0, this.count); }
    for (const m of s.L != null ? [1, 0] : [0]) for (const q of vis) { const o = this.items[q.i], u = this.scr.u; set(this.scr, q.a); g.bindTexture(g.TEXTURE_2D, o.tex); g.uniform1f(u.M, m); g.uniform1f(u.N, o.n); g.uniform1f(u.P, this.pan(o, t + q.i)); g.uniform1f(u.D, q.d); g.uniform1f(u.E, q.e); g.drawArrays(g.TRIANGLE_STRIP, 0, this.count); }
  }
};
