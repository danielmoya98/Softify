// src/scripts/escena.ts
// Escena fija detrás de toda la página, en WebGL puro (sin librerías):
//   1. Fondo: rejilla de píxeles con una luz Voltio que acompaña al símbolo y al cursor.
//   2. Banda Voltio: la sección [data-banda] se tiñe con un degradado que se disuelve en píxeles,
//      así ninguna sección termina en un corte recto.
//   3. Símbolo 3D: viaja, se abre y se apaga según la sección ([data-escena="nombre"]).
import { gsap, prefersReducedMotion, hasFinePointer } from './motion';

type P = [number, number];
interface Estado { x: number; y: number; s: number; rx: number; ry: number; abre: number; nucleo: number; alfa: number; luz: number }

// x: fracción del medio ancho · y: fracción del medio alto · s: tamaño · abre: separa los marcos · nucleo: 0 apagado, 1 encendido
const ESCRITORIO: Record<string, Estado> = {
    hero:      { x: 0.5,  y: 0.02, s: 1.0,  rx: 0.12,  ry: -0.55, abre: 0,    nucleo: 1,    alfa: 1,    luz: 1 },
    perdida:   { x: 0.5,  y: 0,    s: 1.35, rx: -0.15, ry: 0.7,   abre: 0.9,  nucleo: 0,    alfa: 0.75, luz: 0.1 },
    demo:      { x: 0.46, y: 0,    s: 1.5,  rx: 0.1,   ry: 0.35,  abre: 0.55, nucleo: 1,    alfa: 0.9,  luz: 1.1 },
    servicios: { x: 1.5,  y: 0.5,  s: 0.9,  rx: 0.4,   ry: 1.8,   abre: 0.2,  nucleo: 1,    alfa: 0,    luz: 0.45 },
    proyecto:  { x: 0,    y: 0.1,  s: 1.6,  rx: 0,     ry: 3.14,  abre: 1.4,  nucleo: 0.4,  alfa: 0,    luz: 0.8 },
    proceso:   { x: -1.4, y: -0.4, s: 0.9,  rx: 0.3,   ry: 4.4,   abre: 0,    nucleo: 1,    alfa: 0,    luz: 0 },
    precios:   { x: 0,    y: -1.4, s: 0.9,  rx: 0.2,   ry: 5.4,   abre: 0,    nucleo: 1,    alfa: 0,    luz: 0.35 },
    cierre:    { x: 0,    y: 0,    s: 0.92, rx: 0.08,  ry: 6.0,   abre: 0,    nucleo: 1,    alfa: 1,    luz: 1.3 },
};
const MOVIL: Record<string, Partial<Estado>> = {
    hero: { x: 0.1, y: -0.5, s: 0.62 },
    perdida: { x: 0.35, y: 0.35, s: 0.8, alfa: 0.45 },
    demo: { x: 0, y: 0.1, s: 0.9, alfa: 0.35 },
    cierre: { x: 0, s: 0.62 },
};

// ---------- geometría ----------
const MARCO: P[] = [[0, 28], [28, 0], [120, 0], [92, 28], [36, 28], [28, 36], [28, 72], [0, 44]];
const MARCO2 = MARCO.map(([x, y]) => [120 - x, 120 - y] as P);
const NUCLEO: P[] = [[44, 44], [76, 44], [76, 76], [44, 76]];

function malla(poly: P[], fondo: number, bisel: number, parte: number) {
    // a coordenadas centradas, y hacia arriba, sentido antihorario
    const p = poly.map(([x, y]) => [(x - 60) / 60, -(y - 60) / 60] as P).reverse();
    const n = p.length;
    const dentro = p.map((b, i) => {
        const a = p[(i + n - 1) % n], c = p[(i + 1) % n];
        const u = norm([b[0] - a[0], b[1] - a[1]]), v = norm([c[0] - b[0], c[1] - b[1]]);
        const n1: P = [-u[1], u[0]], n2: P = [-v[1], v[0]];
        const m = norm([n1[0] + n2[0], n1[1] + n2[1]]);
        const k = bisel / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1]);
        return [b[0] + m[0] * k, b[1] + m[1] * k] as P;
    });
    const out: number[] = [];
    const tri = (a: number[], b: number[], c: number[]) => {
        const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const l = Math.hypot(w[0], w[1], w[2]) || 1;
        for (const q of [a, b, c]) out.push(q[0], q[1], q[2], w[0] / l, w[1] / l, w[2] / l, parte);
    };
    const d = fondo;
    for (const [a, b, c] of orejas(dentro)) {
        tri([...dentro[a], d], [...dentro[b], d], [...dentro[c], d]);
        tri([...dentro[c], -d], [...dentro[b], -d], [...dentro[a], -d]);
    }
    const anillos: [P[], number][] = [[dentro, d], [p, d - bisel], [p, -d + bisel], [dentro, -d]];
    for (let r = 0; r < 3; r++) {
        const [A, za] = anillos[r], [B, zb] = anillos[r + 1];
        for (let i = 0; i < n; i++) {
            const j = (i + 1) % n;
            tri([...A[i], za], [...B[i], zb], [...B[j], zb]);
            tri([...A[i], za], [...B[j], zb], [...A[j], za]);
        }
    }
    return out;
}
function norm(v: P): P { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
function orejas(p: P[]) {
    const idx = p.map((_, i) => i), res: [number, number, number][] = [];
    const cr = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let vueltas = 0;
    while (idx.length > 3 && vueltas++ < 200) {
        for (let i = 0; i < idx.length; i++) {
            const a = idx[(i + idx.length - 1) % idx.length], b = idx[i], c = idx[(i + 1) % idx.length];
            if (cr(p[a], p[b], p[c]) <= 1e-9) continue;
            if (idx.some((k) => k !== a && k !== b && k !== c && cr(p[a], p[b], p[k]) >= 0 && cr(p[b], p[c], p[k]) >= 0 && cr(p[c], p[a], p[k]) >= 0)) continue;
            res.push([a, b, c]); idx.splice(i, 1); break;
        }
    }
    res.push([idx[0], idx[1], idx[2]]);
    return res;
}

// ---------- shaders ----------
const FONDO_V = 'attribute vec2 p;void main(){gl_Position=vec4(p,1.,1.);}';
const FONDO_F = `precision highp float;
uniform vec2 uRes,uRaton;uniform float uT,uScroll,uCelda,uFuerzaRaton;uniform vec3 uLuz;uniform vec3 uBanda;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec3 col=vec3(.0275,.0353,.0392),lima=vec3(.8,1.,0.);
  vec2 g=vec2(f.x,f.y+uScroll*.35)/uCelda; vec2 id=floor(g);
  float r=h(id),r2=h(id+7.7);
  float pulso=.5+.5*sin(uT*(.25+r2*.6)+r*40.);
  float celda=step(.66,r)*(.35+.65*pulso);
  col+=vec3(.75,.9,.9)*celda*(.012+.03*r2);
  float d=length((f-uLuz.xy)/uRes.y); float luz=uLuz.z*exp(-d*d*4.2);
  col+=lima*luz*(.13+celda*.13);
  float m=uFuerzaRaton*exp(-pow(length(f-uRaton)/uRes.y,2.)*38.);
  col+=lima*m*(.02+celda*.28);
  // banda Voltio: degradado + disolución en píxeles
  if(uBanda.y>uBanda.x){
    float c=smoothstep(uBanda.x-uBanda.z,uBanda.x+uBanda.z,f.y)*(1.-smoothstep(uBanda.y-uBanda.z,uBanda.y+uBanda.z,f.y));
    if(c>0.){
      vec2 q=floor(vec2(f.x,f.y+uScroll)/uCelda); float k=h(q+3.1);
      vec2 yc=vec2(0.,(q.y+.5)*uCelda-uScroll);
      float cc=smoothstep(uBanda.x-uBanda.z,uBanda.x+uBanda.z,yc.y)*(1.-smoothstep(uBanda.y-uBanda.z,uBanda.y+uBanda.z,yc.y));
      float lleno=smoothstep(k-.1,k+.1,cc*1.3-.15);
      float a=max(lleno*smoothstep(0.,.25,cc),smoothstep(.45,1.,c));
      a=max(a,c*c*.35);
      vec3 l=lima*(1.-.035*step(.7,h(q+9.)));
      col=mix(col,l,clamp(a,0.,1.));
    }
  }
  col+=(h(gl_FragCoord.xy*.71)-.5)*.012;
  gl_FragColor=vec4(col,1.);
}`;
const OBJ_V = `attribute vec3 p,n;attribute float k;uniform mat4 uP,uM;uniform float uAbre;varying vec3 vN,vW,vL;varying float vK;
void main(){vec3 q=p;float s=k<.5?1.:(k<1.5?-1.:0.);q+=vec3(-.34,.42,.55)*s*uAbre;
vec4 w=uM*vec4(q,1.);vW=w.xyz;vN=mat3(uM)*n;vL=q;vK=k;gl_Position=uP*w;}`;
const OBJ_F = `precision highp float;varying vec3 vN,vW,vL;varying float vK;uniform vec3 uOjo,uCentro;uniform float uNucleo,uAlfa,uEsc,uT;
vec3 estudio(vec3 r){
  float arriba=smoothstep(.25,.95,r.y)*.55;
  float tira=exp(-pow((r.x+.55-r.y*.25)*5.,2.))*1.15*smoothstep(-.5,.4,r.y+.3);
  float tira2=exp(-pow((r.x-.75)*7.,2.))*.7;
  float piso=smoothstep(.0,-1.,r.y)*.05;
  return vec3(.86,.93,1.)*(arriba+tira+tira2+piso)+vec3(.03,.035,.04);}
void main(){vec3 N=normalize(vN),V=normalize(uOjo-vW),lima=vec3(.8,1.,0.);vec3 col;
  if(vK>1.5){float f=.82+.18*max(dot(N,V),0.);vec3 on=lima*f*(1.+.05*sin(uT*2.));vec3 off=vec3(.05,.06,.062)+estudio(reflect(-V,N))*.18;col=mix(off,on,uNucleo);}
  else{vec3 R=reflect(-V,N);float fr=pow(1.-max(dot(N,V),0.),4.);
    col=estudio(R)*(.42+.58*fr)+vec3(.045,.053,.058);
    vec3 L=uCentro-vW;float d=length(L)/uEsc;float dif=max(dot(N,L/max(length(L),.001)),0.);
    col+=lima*uNucleo*(dif*1.15/(.25+d*d*2.2)+.02);}
  gl_FragColor=vec4(pow(col,vec3(.92))*uAlfa,uAlfa);}`;

export function iniciarEscena(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' });
    if (!gl) { document.documentElement.classList.add('sin-webgl'); return () => {}; }

    const compila = (v: string, f: string) => {
        const pr = gl.createProgram()!;
        for (const [t, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
            const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
            gl.attachShader(pr, s);
        }
        gl.linkProgram(pr);
        const u: Record<string, WebGLUniformLocation | null> = {};
        const nU = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < nU; i++) { const nm = gl.getActiveUniform(pr, i)!.name; u[nm] = gl.getUniformLocation(pr, nm); }
        return { pr, u, a: (nm: string) => gl.getAttribLocation(pr, nm) };
    };
    let fondo: ReturnType<typeof compila>, obj: ReturnType<typeof compila>;
    try { fondo = compila(FONDO_V, FONDO_F); obj = compila(OBJ_V, OBJ_F); }
    catch (e) { console.error(e); document.documentElement.classList.add('sin-webgl'); return () => {}; }

    const buf = (d: number[]) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
    const cuad = buf([-1, -1, 3, -1, -1, 3]);
    const datos = [...malla(MARCO, 0.2, 0.022, 0), ...malla(MARCO2, 0.2, 0.022, 1), ...malla(NUCLEO, 0.2, 0.018, 2)];
    const vert = buf(datos), nVert = datos.length / 7;

    let W = 0, H = 0, dpr = 1, movil = false;
    const medir = () => {
        movil = window.innerWidth < 900;
        dpr = Math.min(window.devicePixelRatio || 1, movil ? 1.5 : 1.35);
        // 100lvh evita saltos cuando el navegador móvil esconde su barra
        W = Math.round(canvas.clientWidth * dpr); H = Math.round(canvas.clientHeight * dpr);
        canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H);
    };
    medir();
    const ro = new ResizeObserver(() => { medir(); dibuja(0); }); ro.observe(canvas);

    const marcas = Array.from(document.querySelectorAll<HTMLElement>('[data-escena]'));
    const ancla = document.querySelector<HTMLElement>('[data-ancla]');
    const banda = document.querySelector<HTMLElement>('[data-banda]');
    const estado = (k: string): Estado => ({ ...ESCRITORIO[k], ...(movil ? MOVIL[k] : {}) });
    const act: Estado = { ...estado('hero') };
    const entrada = { v: 0 };
    const raton = { x: 0, y: 0, tx: 0, ty: 0, f: 0, tf: 0, px: 0, py: 0 };
    const quieto = prefersReducedMotion();

    const objetivo = (): Estado => {
        const vh = window.innerHeight;
        let a = estado(marcas[0]?.dataset.escena || 'hero');
        for (let i = 1; i < marcas.length; i++) {
            const t = gsap.utils.clamp(0, 1, 1 - (marcas[i].getBoundingClientRect().top - vh * 0.12) / (vh * 0.88));
            if (t <= 0) break;
            const e = t * t * (3 - 2 * t), b = estado(marcas[i].dataset.escena!);
            // En el cierre el símbolo ocupa su hueco en la página: nunca tapa el texto
            if (ancla && marcas[i].contains(ancla)) { const q = ancla.getBoundingClientRect(); a = { ...a, y: b.y = 1 - (2 * (q.top + q.height / 2)) / canvas.clientHeight }; }
            const m = {} as Estado;
            (Object.keys(b) as (keyof Estado)[]).forEach((k) => { m[k] = a[k] + (b[k] - a[k]) * e; });
            a = m;
        }
        return a;
    };

    const FOV = 1 / Math.tan((35 * Math.PI) / 360), CAM = 6;
    let t = 0;
    function dibuja(dt: number) {
        if (!W || !H) return;
        t += dt;
        const o = objetivo(), k = quieto || dt === 0 ? 1 : 1 - Math.exp(-dt * 6);
        (Object.keys(o) as (keyof Estado)[]).forEach((q) => { act[q] += (o[q] - act[q]) * k; });
        if (ancla && ancla.getBoundingClientRect().top < window.innerHeight) act.y = o.y;
        const kr = 1 - Math.exp(-dt * 5);
        raton.x += (raton.tx - raton.x) * kr; raton.y += (raton.ty - raton.y) * kr; raton.f += (raton.tf - raton.f) * kr;

        const asp = W / H, medioH = CAM / FOV, medioW = medioH * asp;
        const ent = quieto ? 1 : entrada.v;
        const X = act.x * medioW, Y = act.y * medioH + (quieto ? 0 : Math.sin(t * 0.8) * 0.05), S = act.s * (0.6 + 0.4 * ent);
        const cx = (X / medioW * 0.5 + 0.5) * W, cy = (0.5 - (Y / medioH) * 0.5) * H;

        // fondo
        gl!.disable(gl!.DEPTH_TEST); gl!.disable(gl!.BLEND); gl!.disable(gl!.CULL_FACE);
        gl!.useProgram(fondo.pr); gl!.bindBuffer(gl!.ARRAY_BUFFER, cuad);
        const ap = fondo.a('p'); gl!.enableVertexAttribArray(ap); gl!.vertexAttribPointer(ap, 2, gl!.FLOAT, false, 0, 0);
        const u = fondo.u;
        gl!.uniform2f(u.uRes, W, H); gl!.uniform1f(u.uT, quieto ? 3 : t); gl!.uniform1f(u.uScroll, window.scrollY * dpr);
        gl!.uniform1f(u.uCelda, (movil ? 44 : 72) * dpr);
        gl!.uniform3f(u.uLuz, cx, cy, act.luz * ent); gl!.uniform2f(u.uRaton, raton.px * dpr, raton.py * dpr); gl!.uniform1f(u.uFuerzaRaton, raton.f);
        const r = banda?.getBoundingClientRect();
        const suave = window.innerHeight * 0.3;
        gl!.uniform3f(u.uBanda, r ? (r.top + suave) * dpr : 0, r ? (r.bottom - suave) * dpr : -1, suave * dpr);
        gl!.drawArrays(gl!.TRIANGLES, 0, 3);

        // símbolo
        const alfa = act.alfa * ent;
        if (alfa < 0.01) return;
        const ry = act.ry + raton.x * 0.35 + (quieto ? 0 : Math.sin(t * 0.5) * 0.12) + (1 - ent) * -2.4, rx = act.rx + raton.y * 0.22;
        const cY = Math.cos(ry), sY = Math.sin(ry), cX = Math.cos(rx), sX = Math.sin(rx);
        const M = new Float32Array([cY * S, sX * sY * S, -cX * sY * S, 0, 0, cX * S, sX * S, 0, sY * S, -sX * cY * S, cX * cY * S, 0, X, Y, 0, 1]);
        const n = 0.5, fr = 30;
        // cámara en (0,0,CAM): se incorpora la traslación en la proyección
        const Pm = new Float32Array([FOV / asp, 0, 0, 0, 0, FOV, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, (2 * fr * n) / (n - fr) - ((fr + n) / (n - fr)) * CAM, CAM]);
        gl!.clear(gl!.DEPTH_BUFFER_BIT);
        gl!.enable(gl!.DEPTH_TEST); gl!.enable(gl!.CULL_FACE); gl!.enable(gl!.BLEND); gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
        gl!.useProgram(obj.pr); gl!.bindBuffer(gl!.ARRAY_BUFFER, vert);
        ([['p', 3, 0], ['n', 3, 12], ['k', 1, 24]] as const).forEach(([nm, c, of]) => { const l = obj.a(nm); gl!.enableVertexAttribArray(l); gl!.vertexAttribPointer(l, c, gl!.FLOAT, false, 28, of); });
        const v = obj.u;
        gl!.uniformMatrix4fv(v.uP, false, Pm); gl!.uniformMatrix4fv(v.uM, false, M);
        gl!.uniform1f(v.uAbre, act.abre + (1 - ent) * 1.6); gl!.uniform3f(v.uOjo, 0, 0, CAM); gl!.uniform3f(v.uCentro, X, Y, 0);
        gl!.uniform1f(v.uNucleo, act.nucleo * ent); gl!.uniform1f(v.uAlfa, alfa); gl!.uniform1f(v.uEsc, S); gl!.uniform1f(v.uT, t);
        gl!.drawArrays(gl!.TRIANGLES, 0, nVert);
    }

    const ac = new AbortController(), { signal } = ac;
    let tween: gsap.core.Tween | undefined;
    const paso = (_: number, ms: number) => { if (!document.hidden) dibuja(Math.min(ms, 60) / 1000); };
    if (quieto) {
        const una = () => requestAnimationFrame(() => dibuja(0));
        window.addEventListener('scroll', una, { passive: true, signal }); una();
    } else {
        tween = gsap.to(entrada, { v: 1, duration: 2.2, ease: 'expo.out', delay: 0.15 });
        gsap.ticker.add(paso);
        if (hasFinePointer()) window.addEventListener('pointermove', (e) => {
            raton.tx = (e.clientX / window.innerWidth) * 2 - 1; raton.ty = (e.clientY / window.innerHeight) * 2 - 1;
            raton.px = e.clientX; raton.py = e.clientY; raton.tf = 1;
        }, { passive: true, signal });
    }
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gsap.ticker.remove(paso); document.documentElement.classList.add('sin-webgl'); }, { signal });

    return () => { ac.abort(); ro.disconnect(); tween?.kill(); gsap.ticker.remove(paso); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}
