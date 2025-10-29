import { useEffect, useRef, useState } from 'react'
import 'boxicons/css/boxicons.min.css'

const Hero = () => {
  const canvasRef = useRef(null)
  const modelRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cleanup 

    Promise.all([
      import('three'),
      import('three/examples/jsm/controls/OrbitControls.js'),
      import('three/examples/jsm/loaders/GLTFLoader.js')
    ]).then(([threeModule, orbitModule, gltfModule]) => {
      const {
        Scene,
        PerspectiveCamera,
        WebGLRenderer,
        AmbientLight,
        DirectionalLight,
        HemisphereLight,
        Box3,
        Vector3,
        ACESFilmicToneMapping,
        PCFSoftShadowMap,
        SRGBColorSpace,
        sRGBEncoding
      } = threeModule 
      const { OrbitControls } = orbitModule 
      const { GLTFLoader } = gltfModule 

      if (!canvasRef.current) return

      // --- Scene & Renderer ---
      const scene = new Scene()

      const getSize = () => {
        const el = canvasRef.current
        const w = el.clientWidth || window.innerWidth
        const h = el.clientHeight || window.innerHeight
        return { w, h }
      }
      const { w, h } = getSize()

      const camera = new PerspectiveCamera(50, w / h, 0.1, 200)
      camera.position.set(0, 0.8, 10) // start farther away

      const renderer = new WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(w, h, false)

      // Color/tone mapping (support both pre/post r152)
      try {
        ;(renderer ).outputColorSpace = SRGBColorSpace
      } catch {
        ;(renderer ).outputEncoding = sRGBEncoding
      }
      renderer.toneMapping = ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = PCFSoftShadowMap

      // --- Lights ---
      const hemi = new HemisphereLight(0xffffff, 0x222244, 0.7)
      scene.add(hemi)

      const dir = new DirectionalLight(0xffffff, 1.0)
      dir.position.set(3, 5, 7)
      dir.castShadow = true
      scene.add(dir)

      const ambient = new AmbientLight(0xffffff, 0.35)
      scene.add(ambient)

      // --- Controls ---
      const controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.05
      controls.autoRotate = true
      controls.autoRotateSpeed = 1.5
      controls.enablePan = false

      // --- Load model ---
      const loader = new GLTFLoader()
      const box = new Box3()
      const size = new Vector3()
      const center = new Vector3()

      const frameModel = () => {
        if (!modelRef.current) return
        // compute bounds after scaling
        box.setFromObject(modelRef.current)
        box.getSize(size)
        box.getCenter(center)

        // center at origin
        modelRef.current.position.sub(center)

        // compute a good camera distance to fit model
        const fov = (camera.fov * Math.PI) / 180
        const fitHeightDistance = size.y / (2 * Math.tan(fov / 2))
        const fitWidthDistance = (size.x / (2 * Math.tan(fov / 2))) / camera.aspect
        const distance = 1.25 * Math.max(fitHeightDistance, fitWidthDistance)

        camera.near = Math.max(distance / 100, 0.01)
        camera.far = distance * 100
        camera.updateProjectionMatrix()

        camera.position.set(0, size.y * 0.15, distance) // slight tilt above center
        controls.target.set(0, size.y * 0.1, 0)
        controls.minDistance = distance * 0.75
        controls.maxDistance = distance * 3
        controls.update()
      }

      loader.load(
        '/models/camera.glb',
        (gltf) => {
          const model = gltf.scene
          // Soft shadows
          model.traverse((obj) => {
            if (obj.isMesh) {
              obj.castShadow = true
              obj.receiveShadow = true
            }
          })

          // Auto-scale to a reasonable size, then frame
          box.setFromObject(model)
          box.getSize(size)
          const maxDim = Math.max(size.x, size.y, size.z)
          const desired = 3 // target longest dimension in world units
          const scale = desired / (maxDim || 1)
          model.scale.setScalar(scale)

          scene.add(model)
          modelRef.current = model

          frameModel()
        },
        (e) => {
          // some servers don't provide total; guard divide-by-zero
          const pct = e.total ? Math.min(100, (e.loaded / e.total) * 100) : 30
          setProgress(Math.round(pct))
        },
        (error) => {
          // eslint-disable-next-line no-console
          console.error('Error loading GLB model:', error)
        }
      )

      // --- Animate ---
      let rafId = 0
      const animate = () => {
        rafId = requestAnimationFrame(animate)
        controls.update()
        renderer.render(scene, camera)
      }
      animate()

      // --- Resize ---
      const handleResize = () => {
        if (!canvasRef.current) return
        const { w: nw, h: nh } = getSize()
        camera.aspect = nw / nh
        camera.updateProjectionMatrix()
        renderer.setSize(nw, nh, false)
        frameModel() // keep fit on resize
      }
      window.addEventListener('resize', handleResize)

      cleanup = () => {
        window.removeEventListener('resize', handleResize)
        cancelAnimationFrame(rafId)
        controls.dispose()
        renderer.dispose()
      }
    })

    return () => {
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <main className="relative flex flex-col-reverse lg:mt-20 lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)] overflow-x-hidden">
      {/* LEFT: Text */}
      <div
        className="max-w-xl ml-[5%] z-10 mt-8 md:mt-12 lg:mt-0 relative"
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
      >
        {/* subtle floating blobs */}
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-xl animate-pulse" />
        <div className="absolute top-20 -right-5 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-transparent rounded-full blur-2xl animate-bounce" />
        <div className="absolute bottom-10 left-20 w-16 h-16 bg-gradient-to-br from-purple-500/15 to-transparent rounded-full blur-lg animate-pulse delay-1000" />

        {/* Tag pill */}
        <div className="relative w-[95%] sm:w-56 h-12 bg-gradient-to-r from-[#656565] via-[#8a8a8a] to-[#c084fc] shadow-[0_0_25px_rgba(192,132,252,0.6),0_0_40px_rgba(192,132,252,0.3)] rounded-full animate-pulse hover:animate-none transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/10">
          <div className="absolute inset-[2px] bg-gradient-to-r from-black/90 via-[#0a0a0a]/90 to-black/90 rounded-full flex items-center justify-center gap-2 text-sm font-medium tracking-wide backdrop-blur-sm">
            <i className="bx bx-movie text-purple-400 text-lg animate-bounce drop-shadow-lg" />
            <span className="bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
              Associate Director / Creative Writer
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="relative">
          <h1 className="relative text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-wider my-10 bg-gradient-to-r from-white via-gray-200 to-purple-400 bg-clip-text text-transparent leading-tight drop-shadow-[0_0_20px_rgba(192,132,252,0.3)] hover:scale-105 transition-transform duration-500">
            SAHIL
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-white to-gray-300 bg-clip-text text-transparent animate-pulse">
              SHARMA
            </span>
          </h1>
        </div>

        {/* Description */}
        <div className="relative p-6 rounded-2xl bg-gradient-to-br from-white/5 via-transparent to-white/5 backdrop-blur-sm border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:bg-white/10 transition-all duration-500 group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <p className="relative text-base sm:text-lg tracking-wide text-gray-300 max-w-[25rem] lg:max-w-[32rem] leading-relaxed font-light opacity-90 hover:opacity-100 transition-opacity duration-300">
            Passionate <span className="text-purple-400 font-medium drop-shadow-sm">Creative Director and Storyteller</span> with over 3 years of experience in direction, videography, editing, and post-production across music videos, social media content, and commercial projects. <span className="text-white font-medium drop-shadow-sm">Expertise in creative direction, visual storytelling, and production management.</span> <span className="text-purple-400 font-medium drop-shadow-sm">Proven ability to deliver compelling narratives under tight deadlines while maintaining exceptional production quality.</span>
          </p>
          <div className="absolute bottom-2 left-6 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-transparent opacity-60 group-hover:w-20 transition-all duration-500" />
        </div>

        {/* CTAs */}
        <div className="flex gap-5 mt-14">
          <a
            className="group relative border-2 border-purple-400 py-3 sm:py-4 px-6 sm:px-8 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-500 hover:bg-purple-400 hover:shadow-[0_0_30px_rgba(192,132,252,0.6)] hover:scale-105 transform active:scale-95 overflow-hidden backdrop-blur-sm bg-black/20"
            href="#contact"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-purple-400/20 to-purple-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <span className="relative z-10 group-hover:text-black transition-colors duration-300 drop-shadow-sm">Let's Collaborate</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-full" />
            <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-md scale-0 group-hover:scale-110 transition-transform duration-500" />
          </a>

          <a
            className="group relative border-2 border-gray-600 py-3 sm:py-4 px-8 sm:px-12 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-500 bg-gradient-to-r from-gray-200/90 to-white/90 text-black hover:from-purple-400 hover:to-pink-400 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(192,132,252,0.4)] hover:scale-105 transform active:scale-95 overflow-hidden backdrop-blur-sm"
            href="#skills"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <span className="relative z-10 font-bold drop-shadow-sm group-hover:text-black transition-colors duration-300">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-full" />
            <div className="absolute inset-0 rounded-full bg-white/20 blur-md scale-0 group-hover:scale-110 transition-transform duration-500" />
          </a>
        </div>

        <div className="absolute -bottom-5 right-10 opacity-20 hover:opacity-40 transition-opacity duration-500">
          <i className="bx bx-film text-purple-400 text-4xl animate-pulse" />
        </div>
      </div>

      {/* RIGHT: 3D Container */}
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-full lg:flex-1 mt-4 lg:mt-0 flex items-center justify-center">
        <div
          className="
            relative w-[92%] h-[92%] lg:w-[90%] lg:h-[90%] rounded-2xl overflow-hidden
            bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_60%)]
            before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none
            before:border before:border-white/10
            after:absolute after:inset-[-1px] after:rounded-2xl after:pointer-events-none
            after:bg-[conic-gradient(from_180deg_at_50%_50%,rgba(192,132,252,0.25),transparent_30%,transparent_70%,rgba(192,132,252,0.25))]
          "
        >
          {/* subtle grid */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:24px_24px]" />

          {/* Loading overlay */}
          {progress < 100 && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
              <div className="px-4 py-2 rounded-full border border-white/20 bg-black/40 text-sm text-white/90">
                Loading model… {progress}%
              </div>
            </div>
          )}

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="relative z-0 w-full h-full block rounded-2xl"
            data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0"
            data-aos-duration="3000"
          />
        </div>
      </div>
    </main>
  )
}

export default Hero
