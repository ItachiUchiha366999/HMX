"use client"

import { useEffect, useRef } from "react"

interface FluidSimulation {
  canvas: HTMLCanvasElement
  gl: WebGLRenderingContext
  programs: {
    advection: WebGLProgram
    divergence: WebGLProgram
    pressure: WebGLProgram
    gradientSubtract: WebGLProgram
    splat: WebGLProgram
    display: WebGLProgram
  }
  framebuffers: {
    velocity: { read: WebGLFramebuffer; write: WebGLFramebuffer }
    density: { read: WebGLFramebuffer; write: WebGLFramebuffer }
    pressure: { read: WebGLFramebuffer; write: WebGLFramebuffer }
    divergence: WebGLFramebuffer
  }
  textures: {
    velocity: { read: WebGLTexture; write: WebGLTexture }
    density: { read: WebGLTexture; write: WebGLTexture }
    pressure: { read: WebGLTexture; write: WebGLTexture }
    divergence: WebGLTexture
  }
  mouse: { x: number; y: number; prevX: number; prevY: number; down: boolean }
  config: {
    densityDissipation: number
    velocityDissipation: number
    splatRadius: number
    splatForce: number
    color: { r: number; g: number; b: number }
  }
}

export function SmokeyCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simulationRef = useRef<FluidSimulation | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl")
    if (!gl) {
      console.warn("WebGL not supported")
      return
    }

    // Vertex shader source
    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

    // Fragment shaders
    const advectionFragmentSource = `
      precision mediump float;
      uniform sampler2D u_velocity;
      uniform sampler2D u_source;
      uniform vec2 u_texelSize;
      uniform float u_dt;
      uniform float u_dissipation;
      varying vec2 v_texCoord;
      
      void main() {
        vec2 coord = v_texCoord - u_dt * texture2D(u_velocity, v_texCoord).xy * u_texelSize;
        gl_FragColor = u_dissipation * texture2D(u_source, coord);
      }
    `

    const splatFragmentSource = `
      precision mediump float;
      uniform sampler2D u_target;
      uniform float u_aspectRatio;
      uniform vec3 u_color;
      uniform vec2 u_point;
      uniform float u_radius;
      varying vec2 v_texCoord;
      
      void main() {
        vec2 p = v_texCoord - u_point.xy;
        p.x *= u_aspectRatio;
        vec3 splat = exp(-dot(p, p) / u_radius) * u_color;
        vec3 base = texture2D(u_target, v_texCoord).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
    `

    const displayFragmentSource = `
      precision mediump float;
      uniform sampler2D u_texture;
      varying vec2 v_texCoord;
      
      void main() {
        vec3 color = texture2D(u_texture, v_texCoord).rgb;
        gl_FragColor = vec4(color, 1.0);
      }
    `

    const divergenceFragmentSource = `
      precision mediump float;
      uniform sampler2D u_velocity;
      uniform vec2 u_texelSize;
      varying vec2 v_texCoord;
      
      void main() {
        float L = texture2D(u_velocity, v_texCoord - vec2(u_texelSize.x, 0.0)).x;
        float R = texture2D(u_velocity, v_texCoord + vec2(u_texelSize.x, 0.0)).x;
        float T = texture2D(u_velocity, v_texCoord + vec2(0.0, u_texelSize.y)).y;
        float B = texture2D(u_velocity, v_texCoord - vec2(0.0, u_texelSize.y)).y;
        
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `

    const pressureFragmentSource = `
      precision mediump float;
      uniform sampler2D u_pressure;
      uniform sampler2D u_divergence;
      uniform vec2 u_texelSize;
      varying vec2 v_texCoord;
      
      void main() {
        float L = texture2D(u_pressure, v_texCoord - vec2(u_texelSize.x, 0.0)).x;
        float R = texture2D(u_pressure, v_texCoord + vec2(u_texelSize.x, 0.0)).x;
        float T = texture2D(u_pressure, v_texCoord + vec2(0.0, u_texelSize.y)).x;
        float B = texture2D(u_pressure, v_texCoord - vec2(0.0, u_texelSize.y)).x;
        float C = texture2D(u_pressure, v_texCoord).x;
        float divergence = texture2D(u_divergence, v_texCoord).x;
        
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `

    const gradientSubtractFragmentSource = `
      precision mediump float;
      uniform sampler2D u_pressure;
      uniform sampler2D u_velocity;
      uniform vec2 u_texelSize;
      varying vec2 v_texCoord;
      
      void main() {
        float L = texture2D(u_pressure, v_texCoord - vec2(u_texelSize.x, 0.0)).x;
        float R = texture2D(u_pressure, v_texCoord + vec2(u_texelSize.x, 0.0)).x;
        float T = texture2D(u_pressure, v_texCoord + vec2(0.0, u_texelSize.y)).x;
        float B = texture2D(u_pressure, v_texCoord - vec2(0.0, u_texelSize.y)).x;
        
        vec2 velocity = texture2D(u_velocity, v_texCoord).xy;
        velocity.xy -= vec2(R - L, T - B) * 0.5;
        gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `

    // Utility functions
    function createShader(type: number, source: string): WebGLShader | null {
      const shader = gl.createShader(type)
      if (!shader) return null

      gl.shaderSource(shader, source)
      gl.compileShader(shader)

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader))
        gl.deleteShader(shader)
        return null
      }

      return shader
    }

    function createProgram(vertexSource: string, fragmentSource: string): WebGLProgram | null {
      const vertexShader = createShader(gl.VERTEX_SHADER, vertexSource)
      const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentSource)

      if (!vertexShader || !fragmentShader) return null

      const program = gl.createProgram()
      if (!program) return null

      gl.attachShader(program, vertexShader)
      gl.attachShader(program, fragmentShader)
      gl.linkProgram(program)

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Program link error:", gl.getProgramInfoLog(program))
        return null
      }

      return program
    }

    function createTexture(): WebGLTexture | null {
      const texture = gl.createTexture()
      if (!texture) return null

      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

      return texture
    }

    function createFramebuffer(texture: WebGLTexture): WebGLFramebuffer | null {
      const framebuffer = gl.createFramebuffer()
      if (!framebuffer) return null

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)

      return framebuffer
    }

    // Initialize simulation
    const resize = () => {
      const displayWidth = canvas.clientWidth
      const displayHeight = canvas.clientHeight

      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth
        canvas.height = displayHeight
        gl.viewport(0, 0, displayWidth, displayHeight)

        // Reinitialize textures with new size
        const width = Math.floor(displayWidth / 4)
        const height = Math.floor(displayHeight / 4)

        if (simulation) {
          // Update texture sizes
          Object.values(simulation.textures).forEach((textureSet) => {
            if (typeof textureSet === "object" && "read" in textureSet) {
              gl.bindTexture(gl.TEXTURE_2D, textureSet.read)
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
              gl.bindTexture(gl.TEXTURE_2D, textureSet.write)
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
            } else {
              gl.bindTexture(gl.TEXTURE_2D, textureSet as WebGLTexture)
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
            }
          })
        }
      }
    }

    // Create programs
    const programs = {
      advection: createProgram(vertexShaderSource, advectionFragmentSource)!,
      divergence: createProgram(vertexShaderSource, divergenceFragmentSource)!,
      pressure: createProgram(vertexShaderSource, pressureFragmentSource)!,
      gradientSubtract: createProgram(vertexShaderSource, gradientSubtractFragmentSource)!,
      splat: createProgram(vertexShaderSource, splatFragmentSource)!,
      display: createProgram(vertexShaderSource, displayFragmentSource)!,
    }

    // Create textures
    const velocityTextures = { read: createTexture()!, write: createTexture()! }
    const densityTextures = { read: createTexture()!, write: createTexture()! }
    const pressureTextures = { read: createTexture()!, write: createTexture()! }
    const divergenceTexture = createTexture()!

    // Create framebuffers
    const velocityFramebuffers = {
      read: createFramebuffer(velocityTextures.read)!,
      write: createFramebuffer(velocityTextures.write)!,
    }
    const densityFramebuffers = {
      read: createFramebuffer(densityTextures.read)!,
      write: createFramebuffer(densityTextures.write)!,
    }
    const pressureFramebuffers = {
      read: createFramebuffer(pressureTextures.read)!,
      write: createFramebuffer(pressureTextures.write)!,
    }
    const divergenceFramebuffer = createFramebuffer(divergenceTexture)!

    // Create quad buffer
    const quadBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const simulation: FluidSimulation = {
      canvas,
      gl,
      programs,
      framebuffers: {
        velocity: velocityFramebuffers,
        density: densityFramebuffers,
        pressure: pressureFramebuffers,
        divergence: divergenceFramebuffer,
      },
      textures: {
        velocity: velocityTextures,
        density: densityTextures,
        pressure: pressureTextures,
        divergence: divergenceTexture,
      },
      mouse: { x: 0, y: 0, prevX: 0, prevY: 0, down: false },
      config: {
        densityDissipation: 0.97,
        velocityDissipation: 0.98,
        splatRadius: 0.005,
        splatForce: 6000,
        color: { r: 0.0, g: 0.8, b: 1.0 },
      },
    }

    simulationRef.current = simulation

    resize()

    // Initialize textures
    const width = Math.floor(canvas.width / 4)
    const height = Math.floor(canvas.height / 4)

    Object.values(simulation.textures).forEach((textureSet) => {
      if (typeof textureSet === "object" && "read" in textureSet) {
        gl.bindTexture(gl.TEXTURE_2D, textureSet.read)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
        gl.bindTexture(gl.TEXTURE_2D, textureSet.write)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
      } else {
        gl.bindTexture(gl.TEXTURE_2D, textureSet as WebGLTexture)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
      }
    })

    // Animation loop
    let lastTime = 0
    const animate = (currentTime: number) => {
      const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.016)
      lastTime = currentTime

      const splat = () => {
        const dx = simulation.mouse.x - simulation.mouse.prevX
        const dy = simulation.mouse.y - simulation.mouse.prevY

        if (Math.abs(dx) > 0 || Math.abs(dy) > 0) {
          // Add velocity splat
          gl.bindFramebuffer(gl.FRAMEBUFFER, simulation.framebuffers.velocity.write)
          gl.useProgram(simulation.programs.splat)

          gl.uniform1i(gl.getUniformLocation(simulation.programs.splat, "u_target"), 0)
          gl.uniform1f(gl.getUniformLocation(simulation.programs.splat, "u_aspectRatio"), canvas.width / canvas.height)
          gl.uniform3f(
            gl.getUniformLocation(simulation.programs.splat, "u_color"),
            dx * simulation.config.splatForce,
            -dy * simulation.config.splatForce,
            0,
          )
          gl.uniform2f(
            gl.getUniformLocation(simulation.programs.splat, "u_point"),
            simulation.mouse.x / canvas.width,
            1 - simulation.mouse.y / canvas.height,
          )
          gl.uniform1f(gl.getUniformLocation(simulation.programs.splat, "u_radius"), simulation.config.splatRadius)

          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, simulation.textures.velocity.read)

          gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
          gl.enableVertexAttribArray(0)
          gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

          // Swap velocity buffers
          const temp = simulation.framebuffers.velocity.read
          simulation.framebuffers.velocity.read = simulation.framebuffers.velocity.write
          simulation.framebuffers.velocity.write = temp

          const tempTex = simulation.textures.velocity.read
          simulation.textures.velocity.read = simulation.textures.velocity.write
          simulation.textures.velocity.write = tempTex

          // Add density splat
          gl.bindFramebuffer(gl.FRAMEBUFFER, simulation.framebuffers.density.write)
          gl.useProgram(simulation.programs.splat)

          gl.uniform3f(
            gl.getUniformLocation(simulation.programs.splat, "u_color"),
            simulation.config.color.r,
            simulation.config.color.g,
            simulation.config.color.b,
          )

          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, simulation.textures.density.read)
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

          // Swap density buffers
          const tempDens = simulation.framebuffers.density.read
          simulation.framebuffers.density.read = simulation.framebuffers.density.write
          simulation.framebuffers.density.write = tempDens

          const tempDensTex = simulation.textures.density.read
          simulation.textures.density.read = simulation.textures.density.write
          simulation.textures.density.write = tempDensTex
        }
      }

      const advection = () => {
        // Advection step for velocity
        gl.bindFramebuffer(gl.FRAMEBUFFER, simulation.framebuffers.velocity.write)
        gl.useProgram(simulation.programs.advection)

        gl.uniform1i(gl.getUniformLocation(simulation.programs.advection, "u_velocity"), 0)
        gl.uniform1i(gl.getUniformLocation(simulation.programs.advection, "u_source"), 1)
        gl.uniform2f(
          gl.getUniformLocation(simulation.programs.advection, "u_texelSize"),
          1 / canvas.width,
          1 / canvas.height,
        )
        gl.uniform1f(gl.getUniformLocation(simulation.programs.advection, "u_dt"), deltaTime)
        gl.uniform1f(
          gl.getUniformLocation(simulation.programs.advection, "u_dissipation"),
          simulation.config.velocityDissipation,
        )

        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, simulation.textures.velocity.read)
        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, simulation.textures.velocity.read)

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

        // Swap velocity buffers
        let temp = simulation.framebuffers.velocity.read
        simulation.framebuffers.velocity.read = simulation.framebuffers.velocity.write
        simulation.framebuffers.velocity.write = temp

        let tempTex = simulation.textures.velocity.read
        simulation.textures.velocity.read = simulation.textures.velocity.write
        simulation.textures.velocity.write = tempTex

        // Advection step for density
        gl.bindFramebuffer(gl.FRAMEBUFFER, simulation.framebuffers.density.write)
        gl.useProgram(simulation.programs.advection)

        gl.uniform1i(gl.getUniformLocation(simulation.programs.advection, "u_source"), 1)
        gl.uniform1f(
          gl.getUniformLocation(simulation.programs.advection, "u_dissipation"),
          simulation.config.densityDissipation,
        )

        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, simulation.textures.density.read)

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

        // Swap density buffers
        temp = simulation.framebuffers.density.read
        simulation.framebuffers.density.read = simulation.framebuffers.density.write
        simulation.framebuffers.density.write = temp

        tempTex = simulation.textures.density.read
        simulation.textures.density.read = simulation.textures.density.write
        simulation.textures.density.write = tempTex
      }

      const display = () => {
        // Display
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.useProgram(simulation.programs.display)

        gl.uniform1i(gl.getUniformLocation(simulation.programs.display, "u_texture"), 0)

        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, simulation.textures.density.read)

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }

      if (simulation.mouse.down) {
        splat()
      }

      advection()
      display()

      simulation.mouse.prevX = simulation.mouse.x
      simulation.mouse.prevY = simulation.mouse.y

      requestAnimationFrame(animate)
    }

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      simulation.mouse.x = e.clientX - rect.left
      simulation.mouse.y = e.clientY - rect.top
      simulation.mouse.down = true
    }

    const handleMouseLeave = () => {
      simulation.mouse.down = false
    }

    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseleave", handleMouseLeave)
    window.addEventListener("resize", resize)

    requestAnimationFrame(animate)

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }} />
}
