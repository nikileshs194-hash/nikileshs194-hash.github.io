/* Curved screens on the inside of a cylinder, with blurred floor reflections. Plain WebGL2, no libraries. */
window.Reel = class {
  constructor(items, order = items.map((_, i) => i)) {
    const cv = this.cv = document.createElement("canvas"), g = this.g = cv.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
    this.items = items.map(it => ({ n: it.shots.length, it, avg: [.2, .2, .25] }));
    if (!g) return;
    cv.addEventListener("webglcontextlost", () => { this.g = null; });
    const prog = (v, f) => { const p = g.createProgram(); [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const o = g.createShader(t); g.shaderSource(o, "#version 300 es\nprecision highp float;\n" + s); g.compileShader(o); g.attachShader(p, o); }); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p); return { p, u: null }; };
    this.par = g.getExtension("KHR_parallel_shader_compile");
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
    /* pictures are decoded and shrunk off the main thread, then handed to the GPU one per frame, so the page never stalls */
    const w = innerWidth < 800 ? 800 : 1280, h = w * .625, wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => new Promise(requestAnimationFrame);
    const viaCanvas = s => new Promise((r, no) => { const m = new Image(); m.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(m, 0, 0, w, h); r(c); }; m.onerror = no; m.src = "assets/work/" + s + ".webp"; });
    const get = async s => { try { const r = await fetch("assets/work/" + s + ".webp"); if (!r.ok) throw 0; return await createImageBitmap(await r.blob(), { resizeWidth: w, resizeHeight: h, resizeQuality: "high" }); } catch { return viaCanvas(s); } };
    const load = s => get(s).catch(() => wait(1500).then(() => get(s))).catch(() => null);
    let turn = Promise.resolve();
    const put = (o, pics) => turn = turn.then(async () => {
      if (!this.g || !pics.length) return; // a picture that will not load is left out, never drawn black
      const t = document.createElement("canvas"); t.width = t.height = 4; const y = t.getContext("2d", { willReadFrequently: true });
      try { const m = await createImageBitmap(pics[0], { resizeWidth: 4, resizeHeight: 4, resizeQuality: "medium" }); y.drawImage(m, 0, 0); const d = y.getImageData(0, 0, 4, 4).data; o.avg = [0, 1, 2].map(k => { let s = 0; for (let i = k; i < 64; i += 4) s += d[i]; return s / 16 / 255; }); } catch {}
      const H = h * pics.length, x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texStorage2D(g.TEXTURE_2D, Math.floor(Math.log2(Math.max(w, H))) + 1, g.RGBA8, w, H);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      for (let i = 0; i < pics.length; i++) { await tick(); if (!this.g) return; g.bindTexture(g.TEXTURE_2D, x); g.texSubImage2D(g.TEXTURE_2D, 0, 0, i * h, w, h, g.RGBA, g.UNSIGNED_BYTE, pics[i]); pics[i].close?.(); }
      await tick(); if (!this.g) return; g.bindTexture(g.TEXTURE_2D, x); g.generateMipmap(g.TEXTURE_2D); o.n = pics.length; o.tex = x; o.born = performance.now();
    }).catch(() => {});
    const line = order.map(i => this.items[i]), work = async () => { for (let o; o = line.shift();) await put(o, (await Promise.all(o.it.shots.map(load))).filter(Boolean)); };
    work(); work(); work();
  }
  /* the shaders compile in the background; nothing is drawn until they are ready */
  ready() {
    if (this.ok) return true; const g = this.g, P = [this.scr, this.flr];
    if (this.par && !P.every(q => g.getProgramParameter(q.p, this.par.COMPLETION_STATUS_KHR))) return false;
    for (const q of P) { if (!g.getProgramParameter(q.p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(q.p)); this.g = null; return false; } q.u = {}; for (let i = 0, n = g.getProgramParameter(q.p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(q.p, i).name; q.u[a] = g.getUniformLocation(q.p, a); } }
    return this.ok = true;
  }
  /* sharpness steps down by itself on a slow graphics chip */
  pace(ms) { if (ms > 120) return; this.ms = (this.ms ?? 16) * .95 + ms * .05; this.k = (this.k || 0) + 1; if (this.k > 60 && this.ms > 24 && (this.q ?? 1.75) > .75) { this.q = Math.max(.75, Math.min(devicePixelRatio, this.q ?? 1.75) - .35); this.k = 0; this.ms = 16; } }
  host(el) { if (this.cv.parentNode !== el) el.prepend(this.cv); const d = Math.min(devicePixelRatio, this.q ?? 1.75), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } }
  flat(s, list) { const m = this.img ||= Object.assign(new Image(), { className: "flat", alt: "" }); if (s.L == null) { m.remove(); return; } const q = list.reduce((a, b) => Math.abs(b.a) < Math.abs(a.a) ? b : a), u = `assets/work/${this.items[q.i].it.shots[0]}.webp`; if (this.src !== u) m.src = this.src = u; if (m.parentNode !== this.cv.parentNode) this.cv.after(m); }
  /* a page scroll that rests on each screen, like a recording */
  pan(o, t) { if (o.n < 2) return 0; const c = 2.6, k = (t / c) % (2 * o.n - 2), i = Math.floor(k), f = Math.min(1, Math.max(0, (k - i - .55) / .45)), e = f * f * (3 - 2 * f), x = i + e; return (x > o.n - 1 ? 2 * o.n - 2 - x : x) / o.n; }
  draw(s, list, t) {
    const g = this.g; if (!g) return this.flat(s, list); if (!this.ready()) return; const { width: w, height: h } = this.cv; g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    const set = (P, a) => { g.useProgram(P.p); const v = { A: a, R: s.R, C: s.C, F: s.fill * (s.R + (s.C0 ?? s.C)) / .8, S: w / h, Y: 0, O: s.O, L: s.L ?? 0, HW: .8 / s.R }; for (const k in v) P.u[k] && g.uniform1f(P.u[k], v[k]); };
    const now = performance.now(), vis = list.map(q => ({ ...q, e: q.e * Math.min(1, (now - (this.items[q.i].born ?? now)) / 500) })).filter(q => Math.abs(q.a) < s.cull && this.items[q.i].tex && q.e > .003).sort((a, b) => Math.abs(b.a) - Math.abs(a.a));
    if (s.L != null) for (const q of vis) { set(this.flr, q.a); g.uniform3fv(this.flr.u.G, this.items[q.i].avg.map(x => x * .8 + .1)); g.uniform1f(this.flr.u.E, q.e); g.drawArrays(g.TRIANGLE_STRIP, 0, this.count); }
    for (const m of s.L != null ? [1, 0] : [0]) for (const q of vis) { const o = this.items[q.i], u = this.scr.u; set(this.scr, q.a); g.bindTexture(g.TEXTURE_2D, o.tex); g.uniform1f(u.M, m); g.uniform1f(u.N, o.n); g.uniform1f(u.P, this.pan(o, t + q.i)); g.uniform1f(u.D, q.d); g.uniform1f(u.E, q.e); g.drawArrays(g.TRIANGLE_STRIP, 0, this.count); }
  }
};
