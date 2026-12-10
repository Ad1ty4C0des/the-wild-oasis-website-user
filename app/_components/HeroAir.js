"use client";

import { useEffect, useRef } from "react";

// The Atelier "air": slow domain-warped noise drifting upward in pale veils,
// drawn at half size behind the hero. Colours come from the --air-* tokens
// (so it follows dark mode); it pauses off screen and in hidden tabs, and
// under reduced motion it paints one still frame. Without WebGL the paper
// and its grain show, as before.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `
precision mediump float;
uniform vec2 res; uniform float t; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a*n(p); p *= 2.02; a *= 0.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / res.y;
  vec2 q = vec2(fbm(uv*1.4 + vec2(0.0, -t*0.035)), fbm(uv*1.4 + vec2(5.2, 1.3 - t*0.03)));
  float f = fbm(uv*1.1 + 1.8*q + vec2(0.0, -t*0.05));
  vec3 col = mix(c1, c2, smoothstep(0.25, 0.85, f));
  col = mix(col, c3, smoothstep(0.55, 1.0, q.y) * 0.55);
  gl_FragColor = vec4(col, 1.0);
}`;

/** Resolve any CSS colour (oklch included) to linear-ish 0..1 RGB via a 1px canvas. */
function rgbOf(cssColor) {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const x = c.getContext("2d");
  x.fillStyle = cssColor;
  x.fillRect(0, 0, 1, 1);
  const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export default function HeroAir() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl || gl.isContextLost()) return;

    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(prog, name);
    const uRes = u("res"), uT = u("t"), uC = [u("c1"), u("c2"), u("c3")];

    const readColours = () => {
      const cs = getComputedStyle(document.documentElement);
      ["--air-1", "--air-2", "--air-3"].forEach((v, i) =>
        gl.uniform3fv(uC[i], rgbOf(cs.getPropertyValue(v).trim() || "#f3efe8"))
      );
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width / 2));
      canvas.height = Math.max(1, Math.round(r.height / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true, raf = 0, last = 0, t0 = performance.now();
    const draw = (now) => {
      gl.uniform1f(uT, (now - t0) / 1000 + 40);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      raf = 0;
      if (!visible || document.hidden || still) return;
      if (now - last > 33) { draw(now); last = now; } // ~30fps is plenty for a slow drift
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };

    readColours();
    resize();
    draw(performance.now());
    canvas.dataset.ready = "1";
    start();

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);
    const onTheme = () => { readColours(); draw(performance.now()); };
    window.addEventListener("themechange", onTheme);
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", onTheme);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("themechange", onTheme);
      mq.removeEventListener("change", onTheme);
      // Free the GPU objects but keep the context: React may mount this canvas again.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hero-air" />;
}
