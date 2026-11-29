/**
 * Hero background: a lower-triangular attention matrix (the causal mask) drawn
 * as 1px Frost grid lines. Cells near the pointer brighten in amber, cell by
 * cell, so there is no soft halo. One raw WebGL fragment shader, no library.
 * Renders only when asked (pointer or resize), never in a free-running loop.
 */

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision mediump float;
uniform vec2 uSize;      // CSS px
uniform float uDpr;
uniform float uCell;     // CSS px
uniform vec2 uPointer;   // CSS px, top-left origin
uniform float uPointerAmt;
const vec3 FROST = vec3(0.914, 0.933, 0.949);
const vec3 AMBER = vec3(1.0, 0.690, 0.125);

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 cell = floor(p / uCell);
  // Causal mask: query row i may attend to key column j only when j <= i.
  if (cell.x > cell.y) discard;

  vec2 local = p - cell * uCell;
  float onLine = max(step(local.x, 1.0), step(local.y, 1.0));

  vec2 center = (cell + 0.5) * uCell;
  float d = distance(center, uPointer);
  float near = uPointerAmt * (1.0 - smoothstep(uCell * 1.5, uCell * 5.0, d));

  // Lines: faint Frost, turning amber near the pointer. Cells: a light amber fill.
  float lineA = onLine * mix(0.07, 0.30, near);
  vec3 lineC = mix(FROST, AMBER, step(0.02, near));
  float fillA = (1.0 - onLine) * near * 0.10;
  vec3 color = lineC * lineA + AMBER * fillA;
  float alpha = lineA + fillA;
  gl_FragColor = vec4(color, alpha);
}
`;

export interface AttentionGrid {
  resize: (width: number, height: number) => void;
  setPointer: (x: number, y: number, amount: number) => void;
  render: () => void;
  destroy: () => void;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "compile");
  }
  return shader;
}

export function createAttentionGrid(
  canvas: HTMLCanvasElement,
  options: { cell: number; maxDpr: number }
): AttentionGrid | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  let program: WebGLProgram;
  try {
    program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  } catch {
    return null;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uSize = gl.getUniformLocation(program, "uSize");
  const uDpr = gl.getUniformLocation(program, "uDpr");
  const uCell = gl.getUniformLocation(program, "uCell");
  const uPointer = gl.getUniformLocation(program, "uPointer");
  const uPointerAmt = gl.getUniformLocation(program, "uPointerAmt");

  let width = 1;
  let height = 1;
  let dpr = 1;
  let pointer = { x: -9999, y: -9999, amount: 0 };

  const render = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uSize, width, height);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uCell, options.cell);
    gl.uniform2f(uPointer, pointer.x, pointer.y);
    gl.uniform1f(uPointerAmt, pointer.amount);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    resize(w, h) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      dpr = Math.min(window.devicePixelRatio || 1, options.maxDpr);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      render();
    },
    setPointer(x, y, amount) {
      pointer = { x, y, amount };
    },
    render,
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
