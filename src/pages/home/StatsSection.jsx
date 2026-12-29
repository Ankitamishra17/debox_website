import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Users, Globe, Award } from 'lucide-react';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    projects: 0,
    users: 0,
    states: 0,
    satisfaction: 0
  });

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  /* ── Intersection Observer ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }          // lower threshold helps on small screens
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  /* ── Canvas particle network ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Fewer nodes on smaller screens for performance
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 25 : 50;

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach((other, j) => {
          if (i >= j) return;
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - dist / 150)})`;
            ctx.lineWidth = 1.5;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  /* ── Count-up animation ── */
  useEffect(() => {
    if (!isVisible) return;

    const targets = { projects: 300, users: 100, states: 25, satisfaction: 99 };
    const duration = 2000;
    const steps = 60;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounts({
        projects: Math.floor(targets.projects * progress),
        users: Math.floor(targets.users * progress),
        states: Math.floor(targets.states * progress),
        satisfaction: Math.floor(targets.satisfaction * progress),
      });
      if (currentStep >= steps) { clearInterval(timer); setCounts(targets); }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible]);

  const stats = [
    { icon: TrendingUp, value: counts.projects.toLocaleString(), suffix: '+', label: 'Projects Deployed' },
    { icon: Users, value: counts.users.toLocaleString(), suffix: '+', label: 'Active Users' },
    { icon: Globe, value: counts.states.toLocaleString(), suffix: '+', label: 'States Served' },
    { icon: Award, value: counts.satisfaction.toLocaleString(), suffix: '%', label: 'Client Satisfaction' },
  ];

  const BLUE = '#4795fe';

  return (
    <>
      {/* ── Responsive style block ── */}
      <style>{`
        .stats-section {
          background: #000;
          position: relative;
          padding: clamp(48px, 8vw, 96px) clamp(16px, 5vw, 40px);
          font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
          overflow: hidden;
        }

        /* Canvas fills the entire section as a background */
        .stats-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .stats-inner {
          position: relative;
          z-index: 10;
          max-width: 1280px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .stats-header {
          text-align: center;
          margin-bottom: clamp(32px, 6vw, 64px);
        }

        .stats-title {
          font-size: clamp(1.75rem, 5vw, 3.75rem);
          font-weight: 600;
          color: #fff;
          line-height: 1.15;
          margin: 0 0 clamp(10px, 2vw, 16px);
        }

        .stats-title span { color: ${BLUE}; }

        .stats-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.875rem, 2.2vw, 1.125rem);
          color: rgba(255,255,255,0.75);
          max-width: 720px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* ── Grid ── */
        .stats-grid {
          display: grid;
          gap: clamp(16px, 3vw, 32px);
          /* 1 col → 2 col → 4 col */
          grid-template-columns: 1fr;
        }

        @media (min-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }

          @media (min-width: 768px) {
          .stats-grid { grid-template-columns: repeat(1, 1fr); }
        }


        @media (min-width: 1024px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr); }
        }

        /* ── Card ── */
      .stat-card {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(
    200deg,
    rgba(30, 35, 45, 0.95),
    rgba(15, 17, 23, 0.98)
  );

  border: 1px solid rgba(71, 149, 254, 0.18);
  border-radius: 20px;

  padding: clamp(20px, 4vw, 36px)
           clamp(20px, 3vw, 32px);

  transition: all 0.4s ease;

  box-shadow:
    0 10px 35px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255,255,255,0.04);
}

.stat-card:hover {
  transform: translateY(-8px);
border-color: rgba(71, 149, 254, 0.7);
box-shadow:
    0 15px 45px rgba(71, 149, 254, 0.15),
    0 0 25px rgba(71, 149, 254, 0.08),
    inset 0 1px 0 rgba(255,255,255,0.08);
}

.stat-card::before {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  top: -100px;
  right: -80px;
 background: rgba(71, 149, 254, 0.15);
  filter: blur(65px);
  border-radius: 50%;
 opacity: 0;
  transition: opacity 0.4s ease;
  z-index: -1;
}

.stat-card:hover::before {
  opacity: 1;
}

        /* Icon wrapper */
       .stat-icon-wrap {
  background: linear-gradient(
    135deg,
    rgba(71,149,254,0.20),
    rgba(71,149,254,0.04)
  );

  width: 58px;
  height: 58px;
border: 1px solid rgba(71,149,254,0.25);
  border-radius: 16px;
 display: flex;
  align-items: center;
  justify-content: center;
 margin-bottom: 25px;
 transition: all 0.4s ease;
}

.stat-card:hover .stat-icon-wrap {
  transform: rotate(-8deg) scale(1.1);
 background: #fff;
box-shadow: 0 0 25px rgba(71,149,254,0.2);
}

        /* Number */
        .stat-value-row {
          display: flex;
          align-items: baseline;
          gap: 2px;
          margin-bottom: clamp(6px, 1.5vw, 10px);
        
        }

       .stat-number {
  font-size: clamp(2rem, 6vw, 3.25rem);
  font-weight: 700;
  color: #fff;
  line-height: 1;
  letter-spacing: -0.02em;
transition: all 0.3s ease;
}

.stat-card:hover .stat-number {
  text-shadow: 0 0 18px rgba(71,149,254,0.35);
}

.stat-suffix {
          font-family: 'Inter', sans-serif;
          font-size: clamp(1.5rem, 4vw, 2.25rem);
          font-weight: 700;
          color: ${BLUE};
          line-height: 1;
        }

        .stat-card::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;

  width: 0%;
  height: 3px;

  background: linear-gradient(
    90deg,
    transparent,
    #4795fe,
    #8cc4ff
  );
transition: width 0.5s ease;
}

.stat-card:hover::after {
  width: 100%;
}

        /* Label */
        .stat-label {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.75rem, 1.8vw, 0.9rem);
          color: rgba(255,255,255,0.65);
          font-weight: 500;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          
        }

        /* ── Very small screens (< 360px) ── */
        @media (max-width: 359px) {
          .stats-grid { grid-template-columns: 1fr; }
          .stat-card { padding: 18px; }
        }

        /* ── Landscape mobile ── */
        @media (max-height: 500px) and (orientation: landscape) {
          .stats-section { padding: 32px 24px; }
          .stats-header   { margin-bottom: 24px; }
          .stats-grid     { gap: 12px; }
        }
      `}</style>

      <div className="stats-section" ref={sectionRef}>
        {/* Particle canvas */}


        <div className="stats-inner">
          {/* Header */}
          <div className="stats-header">
            <h2 className="stats-title">
              Trusted by <span>Leading Brands</span>
            </h2>
            <p className="stats-subtitle">
              Debox Technology delivers measurable growth through performance-driven digital
              marketing — trusted by hundreds of businesses worldwide.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card">
                  <div className="stat-icon-wrap">
                    <Icon className="stat-icon" />
                  </div>

                  <div className="stat-value-row">
                    <span className="stat-number">{stat.value}</span>
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>

                  <p className="stat-label">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}