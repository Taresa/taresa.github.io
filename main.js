(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav.classList.toggle("stuck", scrollY > 24); };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Diagrams play when they come into view. Without JS they show finished.
  var viz = document.querySelectorAll(".viz");
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    viz.forEach(function (v) { io.observe(v); });
  }

  // Portrait leans toward the pointer.
  var portrait = document.getElementById("portrait");
  var hero = document.getElementById("top");
  if (!reduce && matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", function (e) {
      portrait.style.setProperty("--ry", ((e.clientX / innerWidth - 0.5) * 14 - 3).toFixed(2) + "deg");
      portrait.style.setProperty("--rx", ((0.5 - e.clientY / innerHeight) * 9).toFixed(2) + "deg");
    });
  }

  // Flowing gradient ribbon (WebGL). The CSS gradient stays if this fails.
  var canvas = document.getElementById("ribbon");
  var gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;

  var vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var fs = [
    "precision highp float;",
    "uniform vec2 r;uniform float t;",
    "vec3 pal(float x){",
    " vec3 a=vec3(.21,.84,1.),b=vec3(.48,.30,1.),c=vec3(1.,.24,.60),d=vec3(1.,.63,.24);",
    " x=clamp(x,0.,1.)*3.;",
    " if(x<1.)return mix(a,b,x); if(x<2.)return mix(b,c,x-1.); return mix(c,d,x-2.);}",
    "void main(){",
    " vec2 uv=gl_FragCoord.xy/r;",
    " vec3 col=vec3(0.);float al=0.;",
    " for(int i=0;i<4;i++){",
    "  float f=float(i);",
    "  float base=.02+.085*f+.26*uv.x*uv.x;",
    "  float wave=.075*sin(uv.x*3.2+t*.35+f*1.3)+.04*sin(uv.x*7.1-t*.5+f*2.1);",
    "  float d=uv.y-(base+wave);",
    "  float w=.07+.045*sin(uv.x*4.+t*.27+f*1.9);",
    "  float body=smoothstep(w,w-.006,d)*smoothstep(-w*2.2,0.,d);",
    "  vec3 c=pal(fract(uv.x*.55+f*.17+.08*sin(t*.2+f)));",
    "  float sheen=pow(max(0.,1.-abs(d-w*.7)/(w*.5)),3.);",
    "  c+=sheen*.25;",
    "  float a=body*(.72+.1*f);",
    "  col=c*a+col*(1.-a);al=a+al*(1.-a);",
    " }",
    // keep the text side calm
    " float fade=mix(.55,1.,smoothstep(.15,.7,uv.x));",
    " gl_FragColor=vec4(col*fade,al*fade);",
    "}"
  ].join("\n");

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var a = shader(gl.VERTEX_SHADER, vs), b = shader(gl.FRAGMENT_SHADER, fs);
  if (!a || !b) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, a);
  gl.attachShader(prog, b);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uR = gl.getUniformLocation(prog, "r"), uT = gl.getUniformLocation(prog, "t");

  var visible = true, frame = 0, start = 8;
  function size() {
    var s = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(canvas.clientWidth * s);
    canvas.height = Math.round(canvas.clientHeight * s);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function draw(ms) {
    gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform1f(uT, start + (reduce ? 0 : ms / 1000));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(ms) {
    draw(ms);
    frame = visible && !reduce ? requestAnimationFrame(loop) : 0;
  }
  size();
  canvas.classList.add("live");
  frame = requestAnimationFrame(loop);
  addEventListener("resize", function () { size(); draw(performance.now()); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !frame && !reduce) frame = requestAnimationFrame(loop);
    }).observe(canvas);
  }
})();
