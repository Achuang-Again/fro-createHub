import { useEffect, useRef } from 'react'
import styles from './ParticleBackground.module.css'

/**
 * ParticleBackground — 轻量 Canvas 粒子背景系统
 *
 * 纯 Canvas 实现，不依赖第三方粒子库。
 * 粒子在画布上随机运动，鼠标附近粒子会被吸引产生交互效果。
 * 粒子间在近距离时绘制连线，形成动态网格效果。
 */

/** 粒子数量 */
const PARTICLE_COUNT = 80

/** 粒子间连线最大距离 */
const CONNECT_DISTANCE = 150

/** 鼠标吸引半径 */
const MOUSE_RADIUS = 120

/** 粒子基础速度 */
const BASE_SPEED = 0.4

/**
 * 单个粒子
 * @typedef {Object} Particle
 * @property {number} x - 当前 X 坐标
 * @property {number} y - 当前 Y 坐标
 * @property {number} vx - X 方向速度
 * @property {number} vy - Y 方向速度
 * @property {number} radius - 粒子半径
 * @property {number} opacity - 粒子透明度
 */

function ParticleBackground() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0

    /**
     * 创建粒子数组
     * @returns {Particle[]}
     */
    function createParticles() {
      return Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * BASE_SPEED,
        vy: (Math.random() - 0.5) * BASE_SPEED,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      }))
    }

    /** 更新画布尺寸 */
    function resize() {
      const parent = canvas.parentElement
      width = parent ? parent.offsetWidth : window.innerWidth
      height = parent ? parent.offsetHeight : window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    /** 绘制单帧 */
    function draw() {
      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      // 更新粒子位置
      for (const p of particles) {
        // 鼠标吸引效果
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const distToMouse = Math.sqrt(dx * dx + dy * dy)

        if (distToMouse < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - distToMouse) / MOUSE_RADIUS
          p.vx += (dx / distToMouse) * force * 0.03
          p.vy += (dy / distToMouse) * force * 0.03
        }

        // 速度阻尼（防止粒子速度无限增长）
        p.vx *= 0.998
        p.vy *= 0.998

        // 限制最大速度
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        const maxSpeed = 1.5
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed
          p.vy = (p.vy / speed) * maxSpeed
        }

        // 更新位置
        p.x += p.vx
        p.y += p.vy

        // 边界反弹（带缓冲）
        const margin = 50
        if (p.x < -margin) p.x = width + margin
        if (p.x > width + margin) p.x = -margin
        if (p.y < -margin) p.y = height + margin
        if (p.y > height + margin) p.y = -margin
      }

      // 绘制连线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECT_DISTANCE) {
            const alpha = (1 - dist / CONNECT_DISTANCE) * 0.15
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      // 绘制粒子
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(192, 132, 252, ${p.opacity})`
        ctx.fill()

        // 发光效果
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity * 0.1})`
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(draw)
    }

    /** 鼠标移动处理 */
    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    /** 鼠标离开时重置位置 */
    function handleMouseLeave() {
      mouseRef.current = { x: -1000, y: -1000 }
    }

    // 初始化
    resize()
    particlesRef.current = createParticles()

    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    animationRef.current = requestAnimationFrame(draw)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      aria-hidden="true"
    />
  )
}

export { ParticleBackground }
