type RGBColor = { r: number; g: number; b: number };

type PointerData = {
  id: number;
  texcoordX: number;
  texcoordY: number;
  prevTexcoordX: number;
  prevTexcoordY: number;
  deltaX: number;
  deltaY: number;
  down: boolean;
  moved: boolean;
  color: RGBColor;
};

type FluidConfig = {
  SIM_RESOLUTION: number;
  DYE_RESOLUTION: number;
  CAPTURE_RESOLUTION: number;
  DENSITY_DISSIPATION: number;
  VELOCITY_DISSIPATION: number;
  PRESSURE: number;
  PRESSURE_ITERATIONS: number;
  CURL: number;
  SPLAT_RADIUS: number;
  SPLAT_FORCE: number;
  SHADING: boolean;
  COLOR_UPDATE_SPEED: number;
  PAUSED: boolean;
  BACK_COLOR: RGBColor;
  TRANSPARENT: boolean;
};

type WebGLContext = WebGL2RenderingContext | WebGLRenderingContext;
type TextureFormat = { internalFormat: number; format: number };
type TextureSpec = TextureFormat & { type: number };
type WebGLExtensions = {
  formatRGBA: TextureFormat;
  formatRG: TextureFormat;
  formatR: TextureFormat;
  halfFloatTexType: number;
  supportLinearFiltering: boolean;
};
type FluidContext = { gl: WebGLContext; ext: WebGLExtensions };
type Resolution = { width: number; height: number };
type FramebufferSpec = Resolution & TextureSpec & { filtering: number };
type Point = { x: number; y: number };
type Framebuffer = {
  texture: WebGLTexture | null;
  fbo: WebGLFramebuffer | null;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach: (id: number) => number;
};
type DoubleFramebuffer = {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: Framebuffer;
  write: Framebuffer;
  swap: () => void;
};
type UniformMap = Record<string, WebGLUniformLocation | null>;

function startFluidCursor(canvas: HTMLCanvasElement): (() => void) | undefined {
  const config: FluidConfig = {
    SIM_RESOLUTION: 128,
    DYE_RESOLUTION: 1440,
    CAPTURE_RESOLUTION: 512,
    DENSITY_DISSIPATION: 3.5,
    VELOCITY_DISSIPATION: 2,
    PRESSURE: 0.1,
    PRESSURE_ITERATIONS: 20,
    CURL: 3,
    SPLAT_RADIUS: 0.2,
    SPLAT_FORCE: 6000,
    SHADING: true,
    COLOR_UPDATE_SPEED: 10,
    PAUSED: false,
    BACK_COLOR: { r: 0.5, g: 0, b: 0 },
    TRANSPARENT: true,
  };

  function createPointer(): PointerData {
    return {
      id: -1,
      texcoordX: 0,
      texcoordY: 0,
      prevTexcoordX: 0,
      prevTexcoordY: 0,
      deltaX: 0,
      deltaY: 0,
      down: false,
      moved: false,
      color: { r: 0, g: 0, b: 0 },
    };
  }

  const pointers: PointerData[] = [createPointer()];

  const context = getWebGLContext(canvas);
  if (!context) return;
  const { gl, ext } = context;
  resizeCanvas();

  if (!ext.supportLinearFiltering) {
    config.DYE_RESOLUTION = 256;
    config.SHADING = false;
  }

  function isWebGL2Context(
    context: RenderingContext | null
  ): context is WebGL2RenderingContext {
    return context !== null && 'texStorage2D' in context;
  }

  function getWebGLContext(canvas: HTMLCanvasElement): FluidContext | null {
    const params = {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false,
    };

    const gl2Context = canvas.getContext('webgl2', params);
    if (isWebGL2Context(gl2Context)) {
      const gl2 = gl2Context;
      gl2.getExtension('EXT_color_buffer_float');
      const supportLinearFiltering = Boolean(
        gl2.getExtension('OES_texture_float_linear')
      );
      gl2.clearColor(0.0, 0.0, 0.0, 1.0);

      const formatRGBA = getSupportedFormat(gl2, {
        internalFormat: gl2.RGBA16F,
        format: gl2.RGBA,
        type: gl2.HALF_FLOAT,
      });
      const formatRG = getSupportedFormat(gl2, {
        internalFormat: gl2.RG16F,
        format: gl2.RG,
        type: gl2.HALF_FLOAT,
      });
      const formatR = getSupportedFormat(gl2, {
        internalFormat: gl2.R16F,
        format: gl2.RED,
        type: gl2.HALF_FLOAT,
      });
      if (!formatRGBA || !formatRG || !formatR) return null;

      return {
        gl: gl2,
        ext: {
          formatRGBA,
          formatRG,
          formatR,
          halfFloatTexType: gl2.HALF_FLOAT,
          supportLinearFiltering,
        },
      };
    }

    const gl1Context =
      canvas.getContext('webgl', params) ??
      canvas.getContext('experimental-webgl', params);
    if (!(gl1Context instanceof WebGLRenderingContext)) return null;
    const gl1 = gl1Context;

    const halfFloat = gl1.getExtension('OES_texture_half_float');
    if (!halfFloat) return null;
    const supportLinearFiltering = Boolean(
      gl1.getExtension('OES_texture_half_float_linear')
    );
    gl1.clearColor(0.0, 0.0, 0.0, 1.0);

    const formatRGBA = getSupportedFormat(gl1, {
      internalFormat: gl1.RGBA,
      format: gl1.RGBA,
      type: halfFloat.HALF_FLOAT_OES,
    });
    const formatRG = getSupportedFormat(gl1, {
      internalFormat: gl1.RGBA,
      format: gl1.RGBA,
      type: halfFloat.HALF_FLOAT_OES,
    });
    const formatR = getSupportedFormat(gl1, {
      internalFormat: gl1.RGBA,
      format: gl1.RGBA,
      type: halfFloat.HALF_FLOAT_OES,
    });
    if (!formatRGBA || !formatRG || !formatR) return null;

    return {
      gl: gl1,
      ext: {
        formatRGBA,
        formatRG,
        formatR,
        halfFloatTexType: halfFloat.HALF_FLOAT_OES,
        supportLinearFiltering,
      },
    };
  }

  function getSupportedFormat(
    gl: WebGLContext,
    spec: TextureSpec
  ): TextureFormat | null {
    const { internalFormat, format, type } = spec;
    if (!supportRenderTextureFormat(gl, spec)) {
      if (isWebGL2Context(gl)) {
        switch (internalFormat) {
          case gl.R16F:
            return getSupportedFormat(gl, {
              internalFormat: gl.RG16F,
              format: gl.RG,
              type,
            });
          case gl.RG16F:
            return getSupportedFormat(gl, {
              internalFormat: gl.RGBA16F,
              format: gl.RGBA,
              type,
            });
        }
      }
      return null;
    }

    return {
      internalFormat,
      format,
    };
  }

  function supportRenderTextureFormat(
    gl: WebGLContext,
    spec: TextureSpec
  ): boolean {
    const { internalFormat, format, type } = spec;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      internalFormat,
      4,
      4,
      0,
      format,
      type,
      null
    );

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0
    );

    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    return status == gl.FRAMEBUFFER_COMPLETE;
  }

  class Material {
    vertexShader: WebGLShader;
    fragmentShaderSource: string;
    programs: WebGLProgram[];
    activeProgram: WebGLProgram | null;
    uniforms: UniformMap;

    constructor(vertexShader: WebGLShader, fragmentShaderSource: string) {
      this.vertexShader = vertexShader;
      this.fragmentShaderSource = fragmentShaderSource;
      this.programs = [];
      this.activeProgram = null;
      this.uniforms = {};
    }

    setKeywords(keywords: string[]): void {
      let hash = 0;
      for (let index = 0; index < keywords.length; index++)
        hash += hashCode(keywords[index]);

      let program = this.programs[hash];
      if (program == null) {
        const fragmentShader = compileShader(
          gl.FRAGMENT_SHADER,
          this.fragmentShaderSource,
          keywords
        );
        program = createProgram(this.vertexShader, fragmentShader);
        this.programs[hash] = program;
      }

      if (program == this.activeProgram) return;

      this.uniforms = getUniforms(program);
      this.activeProgram = program;
    }

    bind(): void {
      gl.useProgram(this.activeProgram);
    }
  }

  class Program {
    program: WebGLProgram;
    uniforms: UniformMap;

    constructor(vertexShader: WebGLShader, fragmentShader: WebGLShader) {
      this.uniforms = {};
      this.program = createProgram(vertexShader, fragmentShader);
      this.uniforms = getUniforms(this.program);
    }

    bind(): void {
      gl.useProgram(this.program);
    }
  }

  function createProgram(
    vertexShader: WebGLShader,
    fragmentShader: WebGLShader
  ): WebGLProgram {
    const program = gl.createProgram();
    if (!program) {
      throw new Error('Unable to allocate the fluid cursor WebGL program.');
    }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const error = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(
        `Unable to link the fluid cursor WebGL program: ${error}`
      );
    }

    return program;
  }

  function getUniforms(program: WebGLProgram): UniformMap {
    const uniforms: UniformMap = {};
    const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let index = 0; index < uniformCount; index++) {
      const uniform = gl.getActiveUniform(program, index);
      if (uniform) {
        uniforms[uniform.name] = gl.getUniformLocation(program, uniform.name);
      }
    }
    return uniforms;
  }

  function compileShader(
    type: number,
    source: string,
    keywords: string[] | null = []
  ): WebGLShader {
    source = addKeywords(source, keywords);

    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error('Unable to allocate the fluid cursor WebGL shader.');
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const error = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(
        `Unable to compile the fluid cursor WebGL shader: ${error}`
      );
    }

    return shader;
  }

  function addKeywords(source: string, keywords?: string[] | null): string {
    if (keywords == null) return source;
    let keywordsString = '';
    keywords.forEach((keyword: string) => {
      keywordsString += '#define ' + keyword + '\n';
    });

    return keywordsString + source;
  }

  const baseVertexShader = compileShader(
    gl.VERTEX_SHADER,
    `
       precision highp float;
   
       attribute vec2 aPosition;
       varying vec2 vUv;
       varying vec2 vL;
       varying vec2 vR;
       varying vec2 vT;
       varying vec2 vB;
       uniform vec2 texelSize;
   
       void main () {
           vUv = aPosition * 0.5 + 0.5;
           vL = vUv - vec2(texelSize.x, 0.0);
           vR = vUv + vec2(texelSize.x, 0.0);
           vT = vUv + vec2(0.0, texelSize.y);
           vB = vUv - vec2(0.0, texelSize.y);
           gl_Position = vec4(aPosition, 0.0, 1.0);
       }
   `
  );

  const copyShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       uniform sampler2D uTexture;
   
       void main () {
           gl_FragColor = texture2D(uTexture, vUv);
       }
   `
  );

  const clearShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       uniform sampler2D uTexture;
       uniform float value;
   
       void main () {
           gl_FragColor = value * texture2D(uTexture, vUv);
       }
   `
  );

  const displayShaderSource = `
       precision highp float;
       precision highp sampler2D;
   
       varying vec2 vUv;
       varying vec2 vL;
       varying vec2 vR;
       varying vec2 vT;
       varying vec2 vB;
       uniform sampler2D uTexture;
       uniform sampler2D uDithering;
       uniform vec2 ditherScale;
       uniform vec2 texelSize;
   
       vec3 linearToGamma (vec3 color) {
           color = max(color, vec3(0));
           return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
       }
   
       void main () {
           vec3 c = texture2D(uTexture, vUv).rgb;
   
       #ifdef SHADING
           vec3 lc = texture2D(uTexture, vL).rgb;
           vec3 rc = texture2D(uTexture, vR).rgb;
           vec3 tc = texture2D(uTexture, vT).rgb;
           vec3 bc = texture2D(uTexture, vB).rgb;
   
           float dx = length(rc) - length(lc);
           float dy = length(tc) - length(bc);
   
           vec3 n = normalize(vec3(dx, dy, length(texelSize)));
           vec3 l = vec3(0.0, 0.0, 1.0);
   
           float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
           c *= diffuse;
       #endif
   
           float a = max(c.r, max(c.g, c.b));
           gl_FragColor = vec4(c, a);
       }
   `;

  const splatShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision highp float;
       precision highp sampler2D;
   
       varying vec2 vUv;
       uniform sampler2D uTarget;
       uniform float aspectRatio;
       uniform vec3 color;
       uniform vec2 point;
       uniform float radius;
   
       void main () {
           vec2 p = vUv - point.xy;
           p.x *= aspectRatio;
           vec3 splat = exp(-dot(p, p) / radius) * color;
           vec3 base = texture2D(uTarget, vUv).xyz;
           gl_FragColor = vec4(base + splat, 1.0);
       }
   `
  );

  const advectionShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision highp float;
       precision highp sampler2D;
   
       varying vec2 vUv;
       uniform sampler2D uVelocity;
       uniform sampler2D uSource;
       uniform vec2 texelSize;
       uniform vec2 dyeTexelSize;
       uniform float dt;
       uniform float dissipation;
   
       vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
           vec2 st = uv / tsize - 0.5;
   
           vec2 iuv = floor(st);
           vec2 fuv = fract(st);
   
           vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
           vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
           vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
           vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
   
           return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
       }
   
       void main () {
       #ifdef MANUAL_FILTERING
           vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
           vec4 result = bilerp(uSource, coord, dyeTexelSize);
       #else
           vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
           vec4 result = texture2D(uSource, coord);
       #endif
           float decay = 1.0 + dissipation * dt;
           gl_FragColor = result / decay;
       }`,
    ext.supportLinearFiltering ? null : ['MANUAL_FILTERING']
  );

  const divergenceShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       varying highp vec2 vL;
       varying highp vec2 vR;
       varying highp vec2 vT;
       varying highp vec2 vB;
       uniform sampler2D uVelocity;
   
       void main () {
           float L = texture2D(uVelocity, vL).x;
           float R = texture2D(uVelocity, vR).x;
           float T = texture2D(uVelocity, vT).y;
           float B = texture2D(uVelocity, vB).y;
   
           vec2 C = texture2D(uVelocity, vUv).xy;
           if (vL.x < 0.0) { L = -C.x; }
           if (vR.x > 1.0) { R = -C.x; }
           if (vT.y > 1.0) { T = -C.y; }
           if (vB.y < 0.0) { B = -C.y; }
   
           float div = 0.5 * (R - L + T - B);
           gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
       }
   `
  );

  const curlShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       varying highp vec2 vL;
       varying highp vec2 vR;
       varying highp vec2 vT;
       varying highp vec2 vB;
       uniform sampler2D uVelocity;
   
       void main () {
           float L = texture2D(uVelocity, vL).y;
           float R = texture2D(uVelocity, vR).y;
           float T = texture2D(uVelocity, vT).x;
           float B = texture2D(uVelocity, vB).x;
           float vorticity = R - L - T + B;
           gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
       }
   `
  );

  const vorticityShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision highp float;
       precision highp sampler2D;
   
       varying vec2 vUv;
       varying vec2 vL;
       varying vec2 vR;
       varying vec2 vT;
       varying vec2 vB;
       uniform sampler2D uVelocity;
       uniform sampler2D uCurl;
       uniform float curl;
       uniform float dt;
   
       void main () {
           float L = texture2D(uCurl, vL).x;
           float R = texture2D(uCurl, vR).x;
           float T = texture2D(uCurl, vT).x;
           float B = texture2D(uCurl, vB).x;
           float C = texture2D(uCurl, vUv).x;
   
           vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
           force /= length(force) + 0.0001;
           force *= curl * C;
           force.y *= -1.0;
   
           vec2 velocity = texture2D(uVelocity, vUv).xy;
           velocity += force * dt;
           velocity = min(max(velocity, -1000.0), 1000.0);
           gl_FragColor = vec4(velocity, 0.0, 1.0);
       }
   `
  );

  const pressureShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       varying highp vec2 vL;
       varying highp vec2 vR;
       varying highp vec2 vT;
       varying highp vec2 vB;
       uniform sampler2D uPressure;
       uniform sampler2D uDivergence;
   
       void main () {
           float L = texture2D(uPressure, vL).x;
           float R = texture2D(uPressure, vR).x;
           float T = texture2D(uPressure, vT).x;
           float B = texture2D(uPressure, vB).x;
           float C = texture2D(uPressure, vUv).x;
           float divergence = texture2D(uDivergence, vUv).x;
           float pressure = (L + R + B + T - divergence) * 0.25;
           gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
       }
   `
  );

  const gradientSubtractShader = compileShader(
    gl.FRAGMENT_SHADER,
    `
       precision mediump float;
       precision mediump sampler2D;
   
       varying highp vec2 vUv;
       varying highp vec2 vL;
       varying highp vec2 vR;
       varying highp vec2 vT;
       varying highp vec2 vB;
       uniform sampler2D uPressure;
       uniform sampler2D uVelocity;
   
       void main () {
           float L = texture2D(uPressure, vL).x;
           float R = texture2D(uPressure, vR).x;
           float T = texture2D(uPressure, vT).x;
           float B = texture2D(uPressure, vB).x;
           vec2 velocity = texture2D(uVelocity, vUv).xy;
           velocity.xy -= vec2(R - L, T - B);
           gl_FragColor = vec4(velocity, 0.0, 1.0);
       }
   `
  );

  const blit: (target: Framebuffer | null, clear?: boolean) => void = (() => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    );
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      gl.STATIC_DRAW
    );
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    return (target: Framebuffer | null, clear = false) => {
      if (target == null) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      if (clear) {
        gl.clearColor(0.0, 0.0, 0.0, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };
  })();

  let dye: DoubleFramebuffer | null = null;
  let velocity: DoubleFramebuffer | null = null;
  let divergence: Framebuffer | null = null;
  let curl: Framebuffer | null = null;
  let pressure: DoubleFramebuffer | null = null;

  const copyProgram = new Program(baseVertexShader, copyShader);
  const clearProgram = new Program(baseVertexShader, clearShader);
  const splatProgram = new Program(baseVertexShader, splatShader);
  const advectionProgram = new Program(baseVertexShader, advectionShader);
  const divergenceProgram = new Program(baseVertexShader, divergenceShader);
  const curlProgram = new Program(baseVertexShader, curlShader);
  const vorticityProgram = new Program(baseVertexShader, vorticityShader);
  const pressureProgram = new Program(baseVertexShader, pressureShader);
  const gradienSubtractProgram = new Program(
    baseVertexShader,
    gradientSubtractShader
  );

  const displayMaterial = new Material(baseVertexShader, displayShaderSource);

  function initFramebuffers(): void {
    const simRes = getResolution(config.SIM_RESOLUTION);
    const dyeRes = getResolution(config.DYE_RESOLUTION);

    const type = ext.halfFloatTexType;
    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST;
    const dyeSpec = { ...dyeRes, ...ext.formatRGBA, type, filtering };
    const velocitySpec = { ...simRes, ...ext.formatRG, type, filtering };
    const scalarSpec = {
      ...simRes,
      ...ext.formatR,
      type,
      filtering: gl.NEAREST,
    };

    gl.disable(gl.BLEND);

    if (dye == null) dye = createDoubleFBO(dyeSpec);
    else dye = resizeDoubleFBO(dye, dyeSpec);

    if (velocity == null) velocity = createDoubleFBO(velocitySpec);
    else velocity = resizeDoubleFBO(velocity, velocitySpec);

    divergence = createFBO(scalarSpec);
    curl = createFBO(scalarSpec);
    pressure = createDoubleFBO(scalarSpec);
  }

  function createFBO(spec: FramebufferSpec): Framebuffer {
    const { width, height, internalFormat, format, type, filtering } = spec;
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtering);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filtering);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      internalFormat,
      width,
      height,
      0,
      format,
      type,
      null
    );

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0
    );
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const texelSizeX = 1.0 / width;
    const texelSizeY = 1.0 / height;

    return {
      texture,
      fbo,
      width,
      height,
      texelSizeX,
      texelSizeY,
      attach(id: number) {
        gl.activeTexture(gl.TEXTURE0 + id);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        return id;
      },
    };
  }

  function createDoubleFBO(spec: FramebufferSpec): DoubleFramebuffer {
    const { width, height } = spec;
    let fbo1 = createFBO(spec);
    let fbo2 = createFBO(spec);

    return {
      width,
      height,
      texelSizeX: fbo1.texelSizeX,
      texelSizeY: fbo1.texelSizeY,
      get read() {
        return fbo1;
      },
      set read(value) {
        fbo1 = value;
      },
      get write() {
        return fbo2;
      },
      set write(value) {
        fbo2 = value;
      },
      swap() {
        const temp = fbo1;
        fbo1 = fbo2;
        fbo2 = temp;
      },
    };
  }

  function resizeFBO(target: Framebuffer, spec: FramebufferSpec): Framebuffer {
    const newFBO = createFBO(spec);
    copyProgram.bind();
    gl.uniform1i(copyProgram.uniforms.uTexture, target.attach(0));
    blit(newFBO);
    return newFBO;
  }

  function resizeDoubleFBO(
    target: DoubleFramebuffer,
    spec: FramebufferSpec
  ): DoubleFramebuffer {
    const { width, height } = spec;
    if (target.width == width && target.height == height) return target;
    target.read = resizeFBO(target.read, spec);
    target.write = createFBO(spec);
    target.width = width;
    target.height = height;
    target.texelSizeX = 1.0 / width;
    target.texelSizeY = 1.0 / height;
    return target;
  }

  function updateKeywords() {
    const displayKeywords = [];
    if (config.SHADING) displayKeywords.push('SHADING');
    displayMaterial.setKeywords(displayKeywords);
  }

  updateKeywords();
  initFramebuffers();

  let lastUpdateTime = Date.now();
  let colorUpdateTimer = 0.0;
  let animationFrameId = 0;
  let disposed = false;

  function update() {
    if (disposed) return;
    const dt = calcDeltaTime();
    if (resizeCanvas()) initFramebuffers();
    updateColors(dt);
    applyInputs();
    step(dt);
    render(null);
    animationFrameId = requestAnimationFrame(update);
  }

  function calcDeltaTime() {
    const now = Date.now();
    let dt = (now - lastUpdateTime) / 1000;
    dt = Math.min(dt, 0.016666);
    lastUpdateTime = now;
    return dt;
  }

  function resizeCanvas() {
    const width = scaleByPixelRatio(canvas.clientWidth);
    const height = scaleByPixelRatio(canvas.clientHeight);
    if (canvas.width != width || canvas.height != height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  }

  function updateColors(dt: number): void {
    colorUpdateTimer += dt * config.COLOR_UPDATE_SPEED;
    if (colorUpdateTimer >= 1) {
      colorUpdateTimer = wrap(colorUpdateTimer, 0, 1);
      pointers.forEach((pointer) => {
        pointer.color = generateColor();
      });
    }
  }

  function applyInputs() {
    pointers.forEach((pointer) => {
      if (pointer.moved) {
        pointer.moved = false;
        splatPointer(pointer);
      }
    });
  }

  function step(dt: number): void {
    const currentDye = dye;
    const currentVelocity = velocity;
    const currentDivergence = divergence;
    const currentCurl = curl;
    const currentPressure = pressure;
    if (
      !currentDye ||
      !currentVelocity ||
      !currentDivergence ||
      !currentCurl ||
      !currentPressure
    ) {
      return;
    }

    gl.disable(gl.BLEND);

    curlProgram.bind();
    gl.uniform2f(
      curlProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    gl.uniform1i(
      curlProgram.uniforms.uVelocity,
      currentVelocity.read.attach(0)
    );
    blit(currentCurl);

    vorticityProgram.bind();
    gl.uniform2f(
      vorticityProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    gl.uniform1i(
      vorticityProgram.uniforms.uVelocity,
      currentVelocity.read.attach(0)
    );
    gl.uniform1i(vorticityProgram.uniforms.uCurl, currentCurl.attach(1));
    gl.uniform1f(vorticityProgram.uniforms.curl, config.CURL);
    gl.uniform1f(vorticityProgram.uniforms.dt, dt);
    blit(currentVelocity.write);
    currentVelocity.swap();

    divergenceProgram.bind();
    gl.uniform2f(
      divergenceProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    gl.uniform1i(
      divergenceProgram.uniforms.uVelocity,
      currentVelocity.read.attach(0)
    );
    blit(currentDivergence);

    clearProgram.bind();
    gl.uniform1i(
      clearProgram.uniforms.uTexture,
      currentPressure.read.attach(0)
    );
    gl.uniform1f(clearProgram.uniforms.value, config.PRESSURE);
    blit(currentPressure.write);
    currentPressure.swap();

    pressureProgram.bind();
    gl.uniform2f(
      pressureProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    gl.uniform1i(
      pressureProgram.uniforms.uDivergence,
      currentDivergence.attach(0)
    );
    for (let index = 0; index < config.PRESSURE_ITERATIONS; index++) {
      gl.uniform1i(
        pressureProgram.uniforms.uPressure,
        currentPressure.read.attach(1)
      );
      blit(currentPressure.write);
      currentPressure.swap();
    }

    gradienSubtractProgram.bind();
    gl.uniform2f(
      gradienSubtractProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    gl.uniform1i(
      gradienSubtractProgram.uniforms.uPressure,
      currentPressure.read.attach(0)
    );
    gl.uniform1i(
      gradienSubtractProgram.uniforms.uVelocity,
      currentVelocity.read.attach(1)
    );
    blit(currentVelocity.write);
    currentVelocity.swap();

    advectionProgram.bind();
    gl.uniform2f(
      advectionProgram.uniforms.texelSize,
      currentVelocity.texelSizeX,
      currentVelocity.texelSizeY
    );
    if (!ext.supportLinearFiltering)
      gl.uniform2f(
        advectionProgram.uniforms.dyeTexelSize,
        currentVelocity.texelSizeX,
        currentVelocity.texelSizeY
      );
    const velocityId = currentVelocity.read.attach(0);
    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);
    gl.uniform1i(advectionProgram.uniforms.uSource, velocityId);
    gl.uniform1f(advectionProgram.uniforms.dt, dt);
    gl.uniform1f(
      advectionProgram.uniforms.dissipation,
      config.VELOCITY_DISSIPATION
    );
    blit(currentVelocity.write);
    currentVelocity.swap();

    if (!ext.supportLinearFiltering)
      gl.uniform2f(
        advectionProgram.uniforms.dyeTexelSize,
        currentDye.texelSizeX,
        currentDye.texelSizeY
      );
    gl.uniform1i(
      advectionProgram.uniforms.uVelocity,
      currentVelocity.read.attach(0)
    );
    gl.uniform1i(advectionProgram.uniforms.uSource, currentDye.read.attach(1));
    gl.uniform1f(
      advectionProgram.uniforms.dissipation,
      config.DENSITY_DISSIPATION
    );
    blit(currentDye.write);
    currentDye.swap();
  }

  function render(target: Framebuffer | null): void {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.BLEND);
    drawDisplay(target);
  }

  function drawDisplay(target: Framebuffer | null): void {
    const currentDye = dye;
    if (!currentDye) return;
    const width = target == null ? gl.drawingBufferWidth : target.width;
    const height = target == null ? gl.drawingBufferHeight : target.height;

    displayMaterial.bind();
    if (config.SHADING)
      gl.uniform2f(
        displayMaterial.uniforms.texelSize,
        1.0 / width,
        1.0 / height
      );
    gl.uniform1i(displayMaterial.uniforms.uTexture, currentDye.read.attach(0));
    blit(target);
  }

  function splatPointer(pointer: PointerData): void {
    const dx = pointer.deltaX * config.SPLAT_FORCE;
    const dy = pointer.deltaY * config.SPLAT_FORCE;
    splat(
      { x: pointer.texcoordX, y: pointer.texcoordY },
      { x: dx, y: dy },
      pointer.color
    );
  }

  function clickSplat(pointer: PointerData): void {
    const color = generateColor();
    color.r *= 10.0;
    color.g *= 10.0;
    color.b *= 10.0;
    const dx = 10 * (Math.random() - 0.5);
    const dy = 30 * (Math.random() - 0.5);
    splat(
      { x: pointer.texcoordX, y: pointer.texcoordY },
      { x: dx, y: dy },
      color
    );
  }

  function splat(point: Point, delta: Point, color: RGBColor): void {
    const currentVelocity = velocity;
    const currentDye = dye;
    if (!currentVelocity || !currentDye) return;
    splatProgram.bind();
    gl.uniform1i(splatProgram.uniforms.uTarget, currentVelocity.read.attach(0));
    gl.uniform1f(
      splatProgram.uniforms.aspectRatio,
      canvas.width / canvas.height
    );
    gl.uniform2f(splatProgram.uniforms.point, point.x, point.y);
    gl.uniform3f(splatProgram.uniforms.color, delta.x, delta.y, 0.0);
    gl.uniform1f(
      splatProgram.uniforms.radius,
      correctRadius(config.SPLAT_RADIUS / 100.0)
    );
    blit(currentVelocity.write);
    currentVelocity.swap();

    gl.uniform1i(splatProgram.uniforms.uTarget, currentDye.read.attach(0));
    gl.uniform3f(splatProgram.uniforms.color, color.r, color.g, color.b);
    blit(currentDye.write);
    currentDye.swap();
  }

  function correctRadius(radius: number): number {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio > 1) radius *= aspectRatio;
    return radius;
  }

  const onMouseDown = (event: MouseEvent) => {
    const pointer = pointers[0];
    const posX = scaleByPixelRatio(event.clientX);
    const posY = scaleByPixelRatio(event.clientY);
    updatePointerDownData(pointer, -1, { x: posX, y: posY });
    clickSplat(pointer);
  };

  const onFirstMouseMove = (event: MouseEvent) => {
    const pointer = pointers[0];
    const posX = scaleByPixelRatio(event.clientX);
    const posY = scaleByPixelRatio(event.clientY);
    const color = generateColor();

    update();
    updatePointerMoveData(pointer, { x: posX, y: posY }, color);
    document.body.removeEventListener('mousemove', onFirstMouseMove);
  };

  const onMouseMove = (event: MouseEvent) => {
    const pointer = pointers[0];
    const posX = scaleByPixelRatio(event.clientX);
    const posY = scaleByPixelRatio(event.clientY);
    const color = pointer.color;

    updatePointerMoveData(pointer, { x: posX, y: posY }, color);
  };

  const onFirstTouchStart = (event: TouchEvent) => {
    const touches = event.targetTouches;
    const pointer = pointers[0];

    for (let index = 0; index < touches.length; index++) {
      const posX = scaleByPixelRatio(touches[index].clientX);
      const posY = scaleByPixelRatio(touches[index].clientY);

      update();
      updatePointerDownData(pointer, touches[index].identifier, {
        x: posX,
        y: posY,
      });
    }

    document.body.removeEventListener('touchstart', onFirstTouchStart);
  };

  const onTouchStart = (event: TouchEvent) => {
    const touches = event.targetTouches;
    const pointer = pointers[0];
    for (let index = 0; index < touches.length; index++) {
      const posX = scaleByPixelRatio(touches[index].clientX);
      const posY = scaleByPixelRatio(touches[index].clientY);
      updatePointerDownData(pointer, touches[index].identifier, {
        x: posX,
        y: posY,
      });
    }
  };

  const onTouchMove = (event: TouchEvent) => {
    const touches = event.targetTouches;
    const pointer = pointers[0];
    for (let index = 0; index < touches.length; index++) {
      const posX = scaleByPixelRatio(touches[index].clientX);
      const posY = scaleByPixelRatio(touches[index].clientY);
      updatePointerMoveData(pointer, { x: posX, y: posY }, pointer.color);
    }
  };

  const onTouchEnd = (event: TouchEvent) => {
    const touches = event.changedTouches;
    const pointer = pointers[0];

    for (let index = 0; index < touches.length; index++) {
      updatePointerUpData(pointer);
    }
  };

  window.addEventListener('mousedown', onMouseDown);
  document.body.addEventListener('mousemove', onFirstMouseMove);
  window.addEventListener('mousemove', onMouseMove);
  document.body.addEventListener('touchstart', onFirstTouchStart);
  window.addEventListener('touchstart', onTouchStart);
  window.addEventListener('touchmove', onTouchMove, false);
  window.addEventListener('touchend', onTouchEnd);

  return () => {
    disposed = true;
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    window.removeEventListener('mousedown', onMouseDown);
    document.body.removeEventListener('mousemove', onFirstMouseMove);
    window.removeEventListener('mousemove', onMouseMove);
    document.body.removeEventListener('touchstart', onFirstTouchStart);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
  };

  function updatePointerDownData(
    pointer: PointerData,
    id: number,
    position: Point
  ): void {
    pointer.id = id;
    pointer.down = true;
    pointer.moved = false;
    pointer.texcoordX = position.x / canvas.width;
    pointer.texcoordY = 1.0 - position.y / canvas.height;
    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.deltaX = 0;
    pointer.deltaY = 0;
    pointer.color = generateColor();
  }

  function updatePointerMoveData(
    pointer: PointerData,
    position: Point,
    color: RGBColor
  ): void {
    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.texcoordX = position.x / canvas.width;
    pointer.texcoordY = 1.0 - position.y / canvas.height;
    pointer.deltaX = correctDeltaX(pointer.texcoordX - pointer.prevTexcoordX);
    pointer.deltaY = correctDeltaY(pointer.texcoordY - pointer.prevTexcoordY);
    pointer.moved =
      Math.abs(pointer.deltaX) > 0 || Math.abs(pointer.deltaY) > 0;
    pointer.color = color;
  }

  function updatePointerUpData(pointer: PointerData): void {
    pointer.down = false;
  }

  function correctDeltaX(delta: number): number {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio < 1) delta *= aspectRatio;
    return delta;
  }

  function correctDeltaY(delta: number): number {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio > 1) delta /= aspectRatio;
    return delta;
  }

  function generateColor(): RGBColor {
    const color = HSVtoRGB(Math.random(), 1.0, 1.0);
    color.r *= 0.15;
    color.g *= 0.15;
    color.b *= 0.15;
    return color;
  }

  function HSVtoRGB(
    hue: number,
    saturation: number,
    brightness: number
  ): RGBColor {
    const sector = Math.floor(hue * 6);
    const fraction = hue * 6 - sector;
    const low = brightness * (1 - saturation);
    const falling = brightness * (1 - fraction * saturation);
    const rising = brightness * (1 - (1 - fraction) * saturation);

    switch (sector % 6) {
      case 0:
        return { r: brightness, g: rising, b: low };
      case 1:
        return { r: falling, g: brightness, b: low };
      case 2:
        return { r: low, g: brightness, b: rising };
      case 3:
        return { r: low, g: falling, b: brightness };
      case 4:
        return { r: rising, g: low, b: brightness };
      case 5:
        return { r: brightness, g: low, b: falling };
      default:
        return { r: brightness, g: rising, b: low };
    }
  }

  function wrap(value: number, min: number, max: number): number {
    const range = max - min;
    if (range == 0) return min;
    return ((value - min) % range) + min;
  }

  function getResolution(resolution: number): Resolution {
    let aspectRatio = gl.drawingBufferWidth / gl.drawingBufferHeight;
    if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;

    const min = Math.round(resolution);
    const max = Math.round(resolution * aspectRatio);

    if (gl.drawingBufferWidth > gl.drawingBufferHeight)
      return { width: max, height: min };
    else return { width: min, height: max };
  }

  function scaleByPixelRatio(input: number): number {
    const pixelRatio = window.devicePixelRatio || 1;
    return Math.floor(input * pixelRatio);
  }

  function hashCode(text: string): number {
    if (text.length == 0) return 0;
    let hash = 0;
    for (let index = 0; index < text.length; index++) {
      hash = (hash << 5) - hash + text.charCodeAt(index);
      hash |= 0;
    }
    return hash;
  }
}

export default startFluidCursor;
