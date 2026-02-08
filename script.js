<!doctype html>
<html lang="en" class="h-full">
 <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kintsugi - Quantum Intelligence</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="/_sdk/element_sdk.js"></script>
  <script src="/_sdk/data_sdk.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;family=Sora:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      height: 100%;
      width: 100%;
    }

    body {
      box-sizing: border-box;
      font-family: 'Space Grotesk', sans-serif;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      transition: background 0.8s ease, color 0.8s ease;
    }

    :root {
      --bg-deep: #050608;
      --bg-mid: #0a0d15;
      --text-primary: #f8faff;
      --text-secondary: #d4ddf5;
      --text-tertiary: #8a96b5;
      --accent-1: #e6aaff;
      --accent-2: #7c3aed;
      --accent-3: #06b6d4;
      --accent-4: #0ea5e9;
      --accent-5: #10b981;
      --accent-6: #f59e0b;
      --accent-7: #ef4444;
    }

    body.light-theme {
      --bg-deep: #f8f9fc;
      --bg-mid: #f0f4f9;
      --text-primary: #0f1419;
      --text-secondary: #2b3e50;
      --text-tertiary: #546e7a;
    }

    #app-wrapper {
      background: linear-gradient(135deg, var(--bg-deep) 0%, var(--bg-mid) 25%, var(--bg-deep) 50%, var(--bg-mid) 75%, var(--bg-deep) 100%);
      color: var(--text-primary);
      width: 100%;
      height: 100%;
      overflow: auto;
      position: relative;
      transition: background 0.8s ease;
    }

    .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.08) 100%);
      backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      -webkit-backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      border: 3px solid rgba(230, 170, 255, 0.32);
      box-shadow: 0 50px 180px rgba(0, 0, 0, 0.65),
                  inset 0 8px 0 rgba(255, 255, 255, 0.4),
                  inset 1px 0 0 rgba(255, 255, 255, 0.3),
                  inset -1px 0 0 rgba(0, 0, 0, 0.25),
                  0 0 60px rgba(230, 170, 255, 0.25);
      border-radius: 44px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.82) 100%);
      border: 3px solid rgba(124, 58, 237, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.12),
                  inset 0 6px 0 rgba(0, 0, 0, 0.05),
                  0 0 50px rgba(124, 58, 237, 0.15);
    }

    .glass-ultra::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 35% 35%, rgba(230, 170, 255, 0.3) 0%, transparent 75%);
      pointer-events: none;
      border-radius: 44px;
      opacity: 0.8;
    }

    .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%);
      backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      -webkit-backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      border: 2.5px solid rgba(230, 170, 255, 0.28);
      box-shadow: 0 45px 160px rgba(0, 0, 0, 0.58),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35),
                  inset 1px 0 0 rgba(255, 255, 255, 0.22),
                  0 0 50px rgba(230, 170, 255, 0.2);
      border-radius: 40px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 30px 120px rgba(0, 0, 0, 0.1),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .glass-premium::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 30%, rgba(230, 170, 255, 0.25) 0%, transparent 70%);
      pointer-events: none;
      border-radius: 40px;
    }

    .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      border: 2px solid rgba(230, 170, 255, 0.22);
      box-shadow: 0 40px 150px rgba(0, 0, 0, 0.5),
                  inset 0 5px 0 rgba(255, 255, 255, 0.25),
                  0 0 40px rgba(230, 170, 255, 0.18);
      border-radius: 32px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.93) 0%, rgba(255, 255, 255, 0.85) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .glass-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 28% 28%, rgba(230, 170, 255, 0.2) 0%, transparent 68%);
      pointer-events: none;
      border-radius: 32px;
    }

    .orb-container {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    body.light-theme .orb-container {
      display: none;
    }

    .orb {
      position: absolute;
      filter: blur(220px);
      opacity: 0.8;
      mix-blend-mode: screen;
      will-change: transform;
      border-radius: 50%;
    }

    .orb-1 { width: 1400px; height: 1400px; background: radial-gradient(circle, rgba(230, 170, 255, 0.45), transparent); top: -400px; left: -300px; animation: float-smooth 25s ease-in-out infinite; }
    .orb-2 { width: 1200px; height: 1200px; background: radial-gradient(circle, rgba(124, 58, 237, 0.35), transparent); top: 2%; right: -300px; animation: float-smooth 30s ease-in-out infinite; animation-delay: -12s; }
    .orb-3 { width: 1100px; height: 1100px; background: radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent); bottom: -200px; left: -5%; animation: float-smooth 32s ease-in-out infinite; animation-delay: -8s; }
    .orb-4 { width: 900px; height: 900px; background: radial-gradient(circle, rgba(16, 185, 129, 0.28), transparent); bottom: 5%; right: -150px; animation: float-smooth 35s ease-in-out infinite; animation-delay: -20s; }

    @keyframes float-smooth {
      0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) translateZ(0); }
      33% { transform: translateY(-50px) translateX(40px) rotate(3deg) translateZ(0); }
      66% { transform: translateY(-80px) translateX(-50px) rotate(-3deg) translateZ(0); }
    }

    @keyframes quantum-pulse {
      0%, 100% { opacity: 1; transform: scale(1) translateZ(0); filter: drop-shadow(0 0 30px rgba(230, 170, 255, 0.8)); }
      50% { opacity: 0.7; transform: scale(1.25) translateZ(0); filter: drop-shadow(0 0 70px rgba(230, 170, 255, 1)); }
    }

    @keyframes glow-breathe {
      0%, 100% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 0.5)); }
      50% { filter: drop-shadow(0 0 60px rgba(230, 170, 255, 0.9)); }
    }

    @keyframes smooth-fade {
      from { opacity: 0; transform: translateY(20px) translateZ(0); filter: blur(10px); }
      to { opacity: 1; transform: translateY(0) translateZ(0); filter: blur(0); }
    }

    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.8); opacity: 0; }
    }

    @keyframes data-flow {
      0% { transform: translateX(-100%); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateX(100%); opacity: 0; }
    }

    @keyframes advancedSpin {
      to { transform: rotate(360deg); }
    }

    @keyframes gradientFlow {
      0%, 100% { background-position: 0% center; }
      50% { background-position: 100% center; }
    }

    .quantum-pulse { animation: quantum-pulse 4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
    .float-smooth { animation: float-smooth 10s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
    .glow-breathe { animation: glow-breathe 4.5s ease-in-out infinite; }

    .nav-floating {
      position: sticky;
      top: 0;
      z-index: 200;
      backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      background: linear-gradient(180deg, rgba(5, 6, 8, 0.92) 0%, rgba(5, 6, 8, 0.35) 100%);
      border-bottom: 2.5px solid rgba(230, 170, 255, 0.18);
      padding: 1.3rem 4.5rem;
      box-shadow: 0 30px 100px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.12);
      transition: all 0.6s ease;
    }

    body.light-theme .nav-floating {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border-bottom-color: rgba(124, 58, 237, 0.2);
      box-shadow: 0 15px 60px rgba(0, 0, 0, 0.08);
    }

    .nav-content {
      max-width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3.5rem;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      flex-shrink: 0;
    }

    .logo-icon {
      width: 60px;
      height: 60px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #7c3aed 35%, #06b6d4 70%, #10b981 100%);
      box-shadow: 0 20px 80px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.45),
                  inset -2px -2px 8px rgba(0, 0, 0, 0.35),
                  0 0 30px rgba(230, 170, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      border: 3px solid rgba(255, 255, 255, 0.3);
      flex-shrink: 0;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-icon {
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4),
                  0 0 25px rgba(124, 58, 237, 0.2);
      border-color: rgba(124, 58, 237, 0.4);
    }

    .logo-text {
      font-weight: 850;
      font-size: 1.3rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.8px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-text {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.75rem 1.4rem;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.6s ease;
      font-weight: 900;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    body.light-theme .theme-toggle {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      color: #0f1419;
    }

    .theme-toggle:hover {
      transform: scale(1.08);
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(230, 170, 255, 0.4);
    }

    .nav-menu {
      display: flex;
      gap: 0.8rem;
      flex: 1;
      padding: 0 2rem;
      scroll-behavior: smooth;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    .nav-btn {
      padding: 0.9rem 1.8rem;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.15);
      color: var(--text-secondary);
      font-size: 0.85rem;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
      flex-shrink: 0;
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.3px;
      will-change: all;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }

    body.light-theme .nav-btn {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #2b3e50;
      box-shadow: 0 6px 15px rgba(124, 58, 237, 0.15);
    }

    .nav-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.25), transparent);
      transform: translateX(-100%);
      transition: transform 1.4s ease;
      border-radius: 20px;
    }

    .nav-btn:hover::before {
      transform: translateX(100%);
    }

    .nav-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      transform: translateY(-6px) scale(1.06) translateZ(0);
      border-color: rgba(230, 170, 255, 0.4);
      box-shadow: 0 20px 70px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .nav-btn:hover {
      background: rgba(124, 58, 237, 0.25);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.3);
    }

    .nav-btn.active {
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.28), rgba(6, 182, 212, 0.15));
      color: #e6aaff;
      border-color: rgba(230, 170, 255, 0.52);
      box-shadow: 0 25px 90px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.25);
      transform: translateY(-8px) scale(1.08) translateZ(0);
    }

    body.light-theme .nav-btn.active {
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.35), rgba(6, 182, 212, 0.2));
      color: #7c3aed;
      border-color: rgba(124, 58, 237, 0.6);
      box-shadow: 0 20px 80px rgba(124, 58, 237, 0.35);
    }

    .section {
      padding: 6rem 4.5rem;
      max-width: 100%;
      margin: 0 auto;
      position: relative;
      z-index: 10;
    }

    .feature-section {
      display: none;
      animation: smooth-fade 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      scroll-margin-top: 120px;
    }

    .feature-section.active {
      display: block;
    }

    .section-title {
      font-size: 3.8rem;
      font-weight: 900;
      letter-spacing: -1.8px;
      margin-bottom: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 35%, #10b981 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 300% 100%;
      animation: gradientFlow 16s ease infinite;
      line-height: 1.1;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .section-title {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 35%, #0ea5e9 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .live-indicator {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.32), rgba(10, 184, 158, 0.15));
      border: 2.5px solid rgba(16, 185, 129, 0.52);
      color: #10b981;
      padding: 0.9rem 1.8rem;
      border-radius: 24px;
      font-size: 0.9rem;
      font-weight: 900;
      letter-spacing: 0.8px;
      margin-bottom: 2.5rem;
      box-shadow: 0 15px 45px rgba(16, 185, 129, 0.32),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(50px);
      transition: all 0.6s ease;
    }

    body.light-theme .live-indicator {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(10, 184, 158, 0.08));
      border-color: rgba(16, 185, 129, 0.4);
      box-shadow: 0 10px 30px rgba(16, 185, 129, 0.15);
    }

    .live-dot {
      width: 10px;
      height: 10px;
      background: #10b981;
      border-radius: 50%;
      animation: advancedPulse 3s ease-in-out infinite;
      box-shadow: 0 0 15px rgba(16, 185, 129, 1);
    }

    @keyframes advancedPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.7); }
    }

    .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      -webkit-backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      border: 2.5px solid rgba(230, 170, 255, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.55),
                  inset 0 5px 0 rgba(255, 255, 255, 0.3),
                  inset 1px 0 0 rgba(255, 255, 255, 0.2),
                  0 0 50px rgba(230, 170, 255, 0.25);
      border-radius: 36px;
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      will-change: transform;
      min-height: 240px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    body.light-theme .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.1),
                  inset 0 4px 0 rgba(0, 0, 0, 0.04),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .metric-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 100% 0%, rgba(230, 170, 255, 0.22), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 36px;
    }

    .metric-card:hover {
      transform: translateY(-20px) scale(1.03) translateZ(0);
      border-color: rgba(230, 170, 255, 0.58);
      box-shadow: 0 50px 180px rgba(230, 170, 255, 0.5),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35);
    }

    body.light-theme .metric-card:hover {
      box-shadow: 0 35px 140px rgba(124, 58, 237, 0.3);
    }

    .metric-card:hover::before {
      opacity: 1;
    }

    .metric-value {
      font-size: 3.2rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 1.5rem 0;
      font-family: 'JetBrains Mono', monospace;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .metric-value {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .metric-label {
      color: var(--text-tertiary);
      font-size: 0.9rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      transition: all 0.6s ease;
    }

    .metric-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-top: 1.2rem;
      font-weight: 500;
      line-height: 1.6;
      transition: all 0.6s ease;
    }

    .progress-bar {
      width: 100%;
      height: 20px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      overflow: hidden;
      margin-top: 1.5rem;
      border: 2.5px solid rgba(255, 255, 255, 0.18);
      box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.4);
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme .progress-bar {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.2);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      border-radius: 14px;
      box-shadow: 0 0 30px rgba(230, 170, 255, 0.85),
                  inset 0 2px 0 rgba(255, 255, 255, 0.45);
      transition: width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      animation: progressGlow 3.5s ease-in-out infinite;
      position: relative;
    }

    body.light-theme .progress-fill {
      background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      box-shadow: 0 0 25px rgba(124, 58, 237, 0.6),
                  inset 0 2px 0 rgba(255, 255, 255, 0.6);
    }

    @keyframes progressGlow {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(230, 170, 255, 0.75)); }
      50% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 1)); }
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2.5rem;
      margin: 4rem 0;
    }

    .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28),
                  0 0 45px rgba(230, 170, 255, 0.22);
      border-radius: 32px;
      padding: 2.8rem;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
      overflow: hidden;
      will-change: transform;
      min-height: 260px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    body.light-theme .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .grid-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.2), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 32px;
    }

    .grid-card:hover {
      transform: translateY(-20px) scale(1.04) translateZ(0);
      border-color: rgba(230, 170, 255, 0.5);
      box-shadow: 0 48px 160px rgba(230, 170, 255, 0.42),
                  inset 0 5px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .grid-card:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 35px 130px rgba(124, 58, 237, 0.25),
                  inset 0 4px 0 rgba(0, 0, 0, 0.05);
    }

    .grid-card:hover::before {
      opacity: 1;
    }

    .grid-card-icon {
      font-size: 2.8rem;
      margin-bottom: 1.8rem;
      display: inline-block;
      animation: float-smooth 8s ease-in-out infinite;
    }

    .grid-card-title {
      font-weight: 900;
      font-size: 1.3rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
      letter-spacing: -0.4px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .grid-card-desc {
      color: var(--text-tertiary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      flex-grow: 1;
      transition: all 0.6s ease;
    }

    .btn-fluid {
      padding: 1.4rem 4rem;
      border-radius: 24px;
      background: linear-gradient(135deg, #e6aaff, #7c3aed);
      color: white;
      border: none;
      font-weight: 900;
      cursor: pointer;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-size: 1rem;
      font-family: 'Space Grotesk', sans-serif;
      box-shadow: 0 30px 100px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.4);
      position: relative;
      overflow: hidden;
      letter-spacing: 0.4px;
      will-change: transform;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .btn-fluid {
      box-shadow: 0 22px 80px rgba(124, 58, 237, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .btn-fluid::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.6), transparent);
      transform: translateX(-100%);
      transition: transform 1.5s ease;
      border-radius: 24px;
    }

    .btn-fluid:hover::before {
      transform: translateX(100%);
    }

    .btn-fluid:hover {
      transform: translateY(-8px) scale(1.06) translateZ(0);
      box-shadow: 0 40px 140px rgba(230, 170, 255, 0.8);
    }

    .btn-fluid:active {
      transform: translateY(-2px) scale(0.96) translateZ(0);
    }

    .btn-small {
      padding: 0.95rem 2rem;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.22);
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.2px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.32);
    }

    body.light-theme .btn-small {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.2);
    }

    .btn-small:hover {
      background: rgba(255, 255, 255, 0.24);
      transform: scale(1.1) translateY(-3px) translateZ(0);
      border-color: rgba(230, 170, 255, 0.45);
      box-shadow: 0 18px 65px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .btn-small:hover {
      background: rgba(124, 58, 237, 0.28);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 14px 55px rgba(124, 58, 237, 0.3);
    }

    .input-field {
      background: rgba(255, 255, 255, 0.11);
      border: 2px solid rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      padding: 1.1rem 1.8rem;
      border-radius: 20px;
      outline: none;
      font-size: 0.95rem;
      font-family: 'Space Grotesk', sans-serif;
      backdrop-filter: blur(60px);
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-weight: 600;
      letter-spacing: 0.2px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
    }

    body.light-theme .input-field {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.25);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.15);
    }

    .input-field:focus {
      border-color: rgba(230, 170, 255, 0.62);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 0 40px rgba(230, 170, 255, 0.4),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
    }

    body.light-theme .input-field:focus {
      border-color: rgba(124, 58, 237, 0.6);
      background: rgba(124, 58, 237, 0.15);
      box-shadow: 0 0 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(0, 0, 0, 0.05);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1.8rem;
      margin: 3.5rem 0;
    }

    .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      -webkit-backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      border: 2px solid rgba(255, 255, 255, 0.18);
      border-radius: 30px;
      padding: 2.2rem 1.8rem;
      text-align: center;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 35px 140px rgba(0, 0, 0, 0.48),
                  inset 0 4px 0 rgba(255, 255, 255, 0.25);
      position: relative;
      will-change: transform;
    }

    body.light-theme .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.86) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 20px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .stat-box:hover {
      transform: scale(1.12) translateZ(0);
      border-color: rgba(230, 170, 255, 0.48);
      box-shadow: 0 28px 110px rgba(230, 170, 255, 0.45);
    }

    body.light-theme .stat-box:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 22px 100px rgba(124, 58, 237, 0.28);
    }

    .stat-number {
      font-size: 2.4rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-family: 'JetBrains Mono', monospace;
      margin: 0.8rem 0;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .stat-number {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      color: var(--text-tertiary);
      font-size: 0.85rem;
      margin-top: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      font-weight: 900;
      transition: all 0.6s ease;
    }

    .chart-container {
      position: relative;
      width: 100%;
      height: 360px;
      margin: 3.5rem 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 32px;
      display: flex;
      align-items: flex-end;
      gap: 1.4rem;
      padding: 2.5rem;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .chart-container {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #e6aaff, #7c3aed);
      border-radius: 16px;
      position: relative;
      overflow: hidden;
      transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
      cursor: pointer;
      box-shadow: 0 12px 40px rgba(230, 170, 255, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.35);
      min-height: 60px;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .chart-bar {
      background: linear-gradient(180deg, #7c3aed, #06b6d4);
      box-shadow: 0 10px 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4);
    }

    .chart-bar:hover {
      transform: translateY(-15px) scale(1.08) translateZ(0);
      box-shadow: 0 25px 100px rgba(230, 170, 255, 0.7);
    }

    body.light-theme .chart-bar:hover {
      box-shadow: 0 20px 85px rgba(124, 58, 237, 0.5);
    }

    .chart-bar::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.4), transparent);
      opacity: 0;
      transition: opacity 0.7s ease;
      border-radius: 16px;
    }

    .chart-bar:hover::after {
      opacity: 1;
    }

    .timeline-container {
      display: grid;
      gap: 2.2rem;
    }

    .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 30px;
      padding: 2.3rem;
      display: flex;
      gap: 2rem;
      align-items: flex-start;
      transition: all 0.8s ease;
      border-left: 5px solid rgba(230, 170, 255, 0.4);
      position: relative;
    }

    body.light-theme .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
      border-left-color: rgba(124, 58, 237, 0.3);
    }

    .timeline-item:hover {
      border-left-color: #e6aaff;
      transform: translateX(10px) translateZ(0);
      box-shadow: 0 45px 160px rgba(230, 170, 255, 0.4),
                  inset 0 4px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .timeline-item:hover {
      border-left-color: #7c3aed;
      box-shadow: 0 32px 130px rgba(124, 58, 237, 0.3);
    }

    .timeline-dot {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #e6aaff, #06b6d4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      flex-shrink: 0;
      box-shadow: 0 16px 45px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.35);
      border: 3px solid rgba(255, 255, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      transition: all 0.6s ease;
    }

    body.light-theme .timeline-dot {
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      box-shadow: 0 12px 35px rgba(124, 58, 237, 0.4),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .timeline-content h4 {
      color: var(--text-primary);
      font-size: 1.2rem;
      font-weight: 900;
      margin-bottom: 0.8rem;
      letter-spacing: -0.3px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .timeline-content p {
      color: var(--text-secondary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .loading-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(255, 255, 255, 0.25);
      border-top-color: #e6aaff;
      border-radius: 50%;
      animation: advancedSpin 1.4s linear infinite;
    }

    body.light-theme .loading-spinner {
      border-color: rgba(124, 58, 237, 0.25);
      border-top-color: #7c3aed;
    }

    footer {
      padding: 4.5rem 4.5rem;
      text-align: center;
      border-top: 2.5px solid rgba(230, 170, 255, 0.18);
      margin-top: 4.5rem;
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme footer {
      border-top-color: rgba(124, 58, 237, 0.2);
    }

    footer p {
      color: var(--text-tertiary);
      font-size: 1rem;
      margin-bottom: 1.2rem;
      line-height: 1.8;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .footer-secondary {
      font-size: 0.85rem !important;
      letter-spacing: 1rem;
      text-transform: uppercase;
      font-weight: 900;
      color: var(--accent-3);
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), transparent);
      padding: 1.1rem 2.2rem;
      border: 2.5px solid rgba(6, 182, 212, 0.35);
      border-radius: 20px;
      display: inline-block;
      margin-top: 1rem;
      transition: all 0.6s ease;
    }

    body.light-theme .footer-secondary {
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.12), transparent);
      border-color: rgba(6, 182, 212, 0.25);
    }

    .live-data-stream {
      position: relative;
      padding: 1.8rem;
      border-radius: 20px;
      background: rgba(230, 170, 255, 0.15);
      border: 2px solid rgba(230, 170, 255, 0.3);
      margin: 1.5rem 0;
      overflow: hidden;
      min-height: 45px;
      display: flex;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e6aaff;
      backdrop-filter: blur(60px);
    }

    body.light-theme .live-data-stream {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #7c3aed;
    }

    .stream-item {
      animation: data-flow 3s linear infinite;
      white-space: nowrap;
    }

    @media (max-width: 768px) {
      .card-grid { grid-template-columns: 1fr; gap: 1.8rem; }
      .section { padding: 3.5rem 1.8rem; }
      .section-title { font-size: 2.2rem; }
      .nav-floating { padding: 1rem 1.6rem; }
      .nav-content { gap: 1.8rem; }
      .nav-menu { gap: 0.4rem; flex-wrap: wrap; padding: 0 1rem; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 1.2rem; }
      .chart-container { gap: 0.8rem; padding: 1.4rem; height: 280px; }
    }
  </style>
  <style>@view-transition { navigation: auto; }</style>
 </head>
 <body class="h-full dark-theme">
  <div id="app-wrapper" class="h-full w-full overflow-auto relative">
   <div class="orb-container">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="orb orb-4"></div>
   </div>
   <div class="relative z-10"><!-- NAVIGATION -->
    <nav class="nav-floating">
     <div class="nav-content">
      <div class="nav-logo">
       <div class="logo-icon">
        🏆
       </div><span class="logo-text" id="app_title">Kintsugi</span>
      </div>
      <div class="nav-menu" id="nav-menu"><button class="nav-btn active" data-feature="0">📊 Dashboard</button> <button class="nav-btn" data-feature="1">⚙️ Engine</button> <button class="nav-btn" data-feature="2">🧠 AI Neural</button> <button class="nav-btn" data-feature="3">📈 Analytics</button> <button class="nav-btn" data-feature="4">🎯 Tasks</button> <button class="nav-btn" data-feature="5">🔮 Predict</button> <button class="nav-btn" data-feature="6">🌐 Sync</button> <button class="nav-btn" data-feature="7">🧬 Evolution</button> <button class="nav-btn" data-feature="8">💎 Advanced</button> <button class="nav-btn" data-feature="9">🎨 Creative</button> <button class="nav-btn" data-feature="10">🚀 Velocity</button> <button class="nav-btn" data-feature="11">🏆 Elite</button>
      </div><button class="theme-toggle" id="theme-toggle" onclick="toggleTheme()"> <span id="theme-icon">🌙</span> <span id="theme-text">Dark</span> </button>
     </div>
    </nav><!-- FEATURE 0: DASHBOARD -->
    <section class="feature-section active" id="feature-0">
     <div class="section">
      <h2 class="section-title">Quantum Nexus Dashboard</h2>
      <div class="live-indicator"><span class="live-dot"></span> LIVE QUANTUM STREAM ACTIVE
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
      </div>
      <div class="card-grid">
       <div class="metric-card">
        <div class="metric-label">
         ⚡ Quantum Processing
        </div>
        <div class="metric-value" id="metric-power">
         892TB
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="power-bar" style="width: 95%;"></div>
        </div>
        <div class="metric-desc">
         Real-time quantum utilization
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         🚀 Hyper Latency
        </div>
        <div class="metric-value" id="metric-latency">
         0.08ms
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="latency-bar" style="width: 3%;"></div>
        </div>
        <div class="metric-desc">
         Sub-millisecond response time
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         ✓ System Accuracy
        </div>
        <div class="metric-value" id="metric-accuracy">
         99.99%
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="accuracy-bar" style="width: 99.99%;"></div>
        </div>
        <div class="metric-desc">
         Quad redundancy verified
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         📡 Active Mesh Nodes
        </div>
        <div class="metric-value" id="metric-connections">
         3,847
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="connections-bar" style="width: 92%;"></div>
        </div>
        <div class="metric-desc">
         Global quantum mesh network
        </div>
       </div>
      </div>
      <div class="stats-grid" id="stats-container">
       <div class="stat-box">
        <div class="stat-number" id="total-sessions">
         0
        </div>
        <div class="stat-label">
         Sessions
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="avg-focus">
         0%
        </div>
        <div class="stat-label">
         Avg Focus
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="peak-performance">
         0/10
        </div>
        <div class="stat-label">
         Peak
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="flow-state-count">
         0
        </div>
        <div class="stat-label">
         Flow State
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin-top: 4rem;">
       <h3 style="font-size: 1.8rem; font-weight: 900; margin-bottom: 2.8rem; color: var(--text-primary); letter-spacing: -0.6px;">📊 Live Neural Sessions</h3>
       <div id="live-sessions" style="display: grid; gap: 1.8rem; max-height: 550px; overflow-y: auto;">
        <div style="text-align: center; color: var(--text-tertiary); padding: 4rem 2rem; font-size: 1rem; font-weight: 700;">
         🎯 No sessions yet. Create one in Engine!
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 1: QUANTUM ENGINE -->
    <section class="feature-section" id="feature-1">
     <div class="section">
      <h2 class="section-title">⚙️ Quantum Neural Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> EXECUTING PROTOCOLS
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">⚡ Create Advanced Session</h3>
       <form id="quantum-form" style="display: grid; gap: 2rem;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Task Name</label> <input type="text" id="task-name" placeholder="Define your quantum task..." class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Focus Level (1-100)</label> <input type="number" id="focus-score" min="1" max="100" value="88" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Duration (min)</label> <input type="number" id="duration" min="1" max="480" value="50" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Efficiency</label> <input type="number" id="efficiency" min="1" max="10" value="9" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">CPU (%)</label> <input type="number" id="cpu-usage" min="0" max="100" value="78" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Memory (GB)</label> <input type="number" id="memory-usage" min="0" max="512" value="11.2" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Flow State</label> <select id="flow-state" class="input-field" style="width: 100%; cursor: pointer;"> <option value="QUANTUM_FLOW">🌌 Quantum Flow</option> <option value="DEEP_FOCUS">🔵 Deep Focus</option> <option value="FOCUSED">🟡 Focused</option> <option value="ACTIVE">🟢 Active</option> <option value="REST">⚪ Rest</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Energy Level</label> <select id="energy-level" class="input-field" style="width: 100%; cursor: pointer;"> <option value="95">⚡ Peak (95%)</option> <option value="82">💪 High (82%)</option> <option value="68">⚙️ Medium (68%)</option> <option value="50">🔋 Low (50%)</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Creativity Index</label> <input type="number" id="creativity-index" min="1" max="100" value="75" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div id="form-status" style="height: 35px; margin-top: 1rem;"></div><button type="submit" class="btn-fluid" style="width: 100%; margin-top: 1.4rem; font-size: 1rem;"> <span id="submit-text">⚡ Execute Quantum Session</span> </button>
       </form>
      </div>
      <div class="card-grid">
       <div class="grid-card">
        <div class="grid-card-icon">
         💾
        </div>
        <div class="grid-card-title">
         Quantum Storage
        </div>
        <div class="grid-card-desc">
         Auto-saved with advanced redundancy verification
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔄
        </div>
        <div class="grid-card-title">
         Hyper Sync
        </div>
        <div class="grid-card-desc">
         Instant synchronization across all views
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🛡️
        </div>
        <div class="grid-card-title">
         Security Shield
        </div>
        <div class="grid-card-desc">
         Military-grade encryption protocols
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 2: NEURAL AI -->
    <section class="feature-section" id="feature-2">
     <div class="section">
      <h2 class="section-title">🧠 Advanced AI Intelligence</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL ANALYSIS ACTIVE
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin: 3.5rem 0;">
       <div class="glass-premium rounded-[40px] p-9">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">📊 Cognitive Metrics</h3>
        <div id="cognitive-metrics" style="display: grid; gap: 1.8rem;">
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Attention Span</span> <span id="attention-val" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="attention-bar" style="width: 0%;"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Mental Load</span> <span id="mental-val" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="mental-bar" style="width: 0%; background: linear-gradient(90deg, #f59e0b, #f59e0b);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Momentum Index</span> <span id="momentum-val" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="momentum-bar" style="width: 0%; background: linear-gradient(90deg, #06b6d4, #06b6d4);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Neural Coherence</span> <span id="coherence-val" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="coherence-bar" style="width: 0%; background: linear-gradient(90deg, #e6aaff, #e6aaff);"></div>
          </div>
         </div>
        </div>
       </div>
       <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 3px solid rgba(16, 185, 129, 0.38);">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">💡 AI Insights</h3>
        <div id="ai-recommendations" style="display: grid; gap: 1.6rem;">
         <div style="padding: 1.6rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; border-left: 5px solid #10b981; backdrop-filter: blur(50px); border: 2.5px solid rgba(16, 185, 129, 0.4);">
          <div style="color: #10b981; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ✓ Peak Performance
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Your neural patterns indicate peak zone
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(96, 165, 233, 0.25); border-radius: 20px; border-left: 5px solid #0ea5e9; backdrop-filter: blur(50px); border: 2.5px solid rgba(96, 165, 233, 0.4);">
          <div style="color: #0ea5e9; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ⚡ Energy Flow
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Recommend break in 20 mins
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(249, 115, 22, 0.25); border-radius: 20px; border-left: 5px solid #f59e0b; backdrop-filter: blur(50px); border: 2.5px solid rgba(249, 115, 22, 0.4);">
          <div style="color: #f59e0b; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           🎯 Task Match
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Optimal for complex reasoning now
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 3: ANALYTICS -->
    <section class="feature-section" id="feature-3">
     <div class="section">
      <h2 class="section-title">📈 Live Performance Analytics</h2>
      <div class="live-indicator"><span class="live-dot"></span> COMPUTING REAL-TIME ANALYTICS
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
      </div>
      <div class="stats-grid" style="margin: 4rem 0;">
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(230, 170, 255, 0.15), transparent); border: 2.5px solid rgba(230, 170, 255, 0.35);">
        <div class="stat-number" id="best-focus">
         0%
        </div>
        <div class="stat-label">
         Peak Focus
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), transparent); border: 2.5px solid rgba(6, 182, 212, 0.35);">
        <div class="stat-number" id="avg-latency">
         0ms
        </div>
        <div class="stat-label">
         Response
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), transparent); border: 2.5px solid rgba(16, 185, 129, 0.35);">
        <div class="stat-number" id="flow-percentage">
         0%
        </div>
        <div class="stat-label">
         Flow Time
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(249, 115, 22, 0.15), transparent); border: 2.5px solid rgba(249, 115, 22, 0.35);">
        <div class="stat-number" id="efficiency-score">
         0/10
        </div>
        <div class="stat-label">
         Efficiency
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">📊 Performance Chart</h3>
       <div class="chart-container">
        <div class="chart-bar" style="height: 68%;"></div>
        <div class="chart-bar" style="height: 82%;"></div>
        <div class="chart-bar" style="height: 92%;"></div>
        <div class="chart-bar" style="height: 75%;"></div>
        <div class="chart-bar" style="height: 88%;"></div>
        <div class="chart-bar" style="height: 72%;"></div>
        <div class="chart-bar" style="height: 95%;"></div>
        <div class="chart-bar" style="height: 65%;"></div>
       </div>
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         📈
        </div>
        <div class="grid-card-title">
         Trend Analysis
        </div>
        <div class="grid-card-desc">
         Real-time productivity detection with predictions
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎯
        </div>
        <div class="grid-card-title">
         Pattern AI
        </div>
        <div class="grid-card-desc">
         Identifies peak performance windows
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔍
        </div>
        <div class="grid-card-title">
         Optimization
        </div>
        <div class="grid-card-desc">
         Personalized continuous improvement
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 4: TASKS -->
    <section class="feature-section" id="feature-4">
     <div class="section">
      <h2 class="section-title">🎯 Advanced Task Orchestrator</h2>
      <div class="live-indicator"><span class="live-dot"></span> ORCHESTRATING EXECUTION
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <div style="text-align: center; padding: 4.5rem 1.5rem;">
        <div id="timer" style="font-size: 5.5rem; font-weight: 900; font-family: 'JetBrains Mono'; background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 2rem; letter-spacing: -2px;">
         0:00
        </div>
        <div id="current-task" style="color: var(--text-secondary); font-size: 1.3rem; font-weight: 850; margin-bottom: 3rem; letter-spacing: -0.3px;">
         Ready to Execute
        </div>
        <div style="display: flex; gap: 1.8rem; justify-content: center; flex-wrap: wrap;"><button class="btn-small" id="start-task-btn" onclick="startTaskExecution()" style="padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Start Task</button> <button class="btn-small" id="pause-task-btn" onclick="pauseTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">⏸ Pause</button> <button class="btn-small" id="resume-task-btn" onclick="resumeTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Resume</button> <button class="btn-small" id="stop-task-btn" onclick="stopTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem; background: linear-gradient(135deg, rgba(239, 68, 68, 0.25), transparent); border-color: rgba(239, 68, 68, 0.5); color: #ef4444;">⏹ Stop</button>
        </div>
       </div>
      </div>
      <div id="active-task-stats" style="display: none;">
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin-top: 3.5rem;">
        <div class="glass-premium rounded-[40px] p-9">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">⚡ Task Metrics</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Focus Level</span> <span id="task-focus" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">CPU Load</span> <span id="task-cpu" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Memory Usage</span> <span id="task-memory" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Energy Level</span> <span id="task-energy" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
         </div>
        </div>
        <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 2.5px solid rgba(16, 185, 129, 0.38);">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">🎯 Status</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="padding: 1.8rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; text-align: center; border: 2.5px solid rgba(16, 185, 129, 0.4);">
           <div style="color: var(--text-tertiary); font-size: 0.9rem; margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 1.2px; font-weight: 900;">
            CURRENT STATE
           </div>
           <div id="task-state" style="color: #10b981; font-weight: 900; font-size: 1.4rem;">
            --
           </div>
          </div><button class="btn-fluid" id="finish-task-btn" onclick="finishTaskExecution()" style="width: 100%; display: none; margin-top: 1rem; font-size: 0.95rem; padding: 1.2rem 3rem;">✓ Complete &amp; Save</button>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 5-11: MORE ADVANCED SECTIONS -->
    <section class="feature-section" id="feature-5">
     <div class="section">
      <h2 class="section-title">🔮 Predictive AI Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL PREDICTION ACTIVE
      </div>
      <div class="glass-premium rounded-[40px] p-9" style="margin-top: 3rem;">
       <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.2rem; font-size: 1.4rem;">🧠 Advanced Predictions</h3>
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem;">
        <div style="padding: 2.2rem; background: rgba(249, 115, 22, 0.2); border-radius: 24px; border: 2.5px solid rgba(249, 115, 22, 0.35); text-align: center;">
         <div style="font-size: 2.8rem; font-weight: 900; color: #f59e0b; font-family: 'JetBrains Mono'; margin-bottom: 1.2rem;">
          --:--
         </div>
         <div style="color: var(--text-secondary); font-size: 1rem; font-weight: 900;">
          ETA PREDICTION
         </div>
         <div id="eta-confidence" style="color: var(--text-tertiary); font-size: 0.9rem; margin-top: 1.2rem; font-weight: 700;">
          Confidence: --
         </div>
        </div>
        <div id="predictions-list" style="display: grid; gap: 1.4rem;">
         <div style="padding: 1.5rem; background: rgba(230, 170, 255, 0.25); border-radius: 20px; border: 2.5px solid rgba(230, 170, 255, 0.4);">
          <div style="color: #e6aaff; font-weight: 900; margin-bottom: 0.6rem; font-size: 0.95rem;">
           📊 Awaiting Data
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem;">
           Complete sessions for insights
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-6">
     <div class="section">
      <h2 class="section-title">🌐 Nexus Quantum Sync</h2>
      <div class="live-indicator"><span class="live-dot"></span> SYNCING MULTI-DEVICE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         💻
        </div>
        <div class="grid-card-title">
         Desktop
        </div>
        <div class="grid-card-desc">
         Primary workstation with full access
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         📱
        </div>
        <div class="grid-card-title">
         Mobile
        </div>
        <div class="grid-card-desc">
         On-the-go optimized UI
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⌚
        </div>
        <div class="grid-card-title">
         Wearable
        </div>
        <div class="grid-card-desc">
         Activity tracking sync
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-7">
     <div class="section">
      <h2 class="section-title">🧬 Genetic Evolution Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> GENETIC OPTIMIZATION ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         1
        </div>
        <div class="timeline-content">
         <h4>Population Genesis</h4>
         <p>Initialize 10,000 candidate solutions with unique profiles</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         2
        </div>
        <div class="timeline-content">
         <h4>Fitness Evaluation</h4>
         <p>Assess performance metrics and cross-validate against live data</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         3
        </div>
        <div class="timeline-content">
         <h4>Mutation &amp; Selection</h4>
         <p>Select top performers and generate offspring</p>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-8">
     <div class="section">
      <h2 class="section-title">💎 Advanced Quantum Systems</h2>
      <div class="live-indicator"><span class="live-dot"></span> ADVANCED SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🌀
        </div>
        <div class="grid-card-title">
         Quantum Entanglement
        </div>
        <div class="grid-card-desc">
         Cross-dimensional state sync protocol
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔬
        </div>
        <div class="grid-card-title">
         Molecular Simulation
        </div>
        <div class="grid-card-desc">
         Advanced particle behavior modeling
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⚛️
        </div>
        <div class="grid-card-title">
         Atomic Precision
        </div>
        <div class="grid-card-desc">
         Sub-angstrom level accuracy
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-9">
     <div class="section">
      <h2 class="section-title">🎨 Creative Intelligence Matrix</h2>
      <div class="live-indicator"><span class="live-dot"></span> CREATIVE SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🎭
        </div>
        <div class="grid-card-title">
         Neural Artistry
        </div>
        <div class="grid-card-desc">
         AI-generated creative optimization
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎬
        </div>
        <div class="grid-card-title">
         Dynamic Narratives
        </div>
        <div class="grid-card-desc">
         Contextual story generation engine
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎪
        </div>
        <div class="grid-card-title">
         Aesthetic Harmony
        </div>
        <div class="grid-card-desc">
         Visual-cognitive balance analysis
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-10">
     <div class="section">
      <h2 class="section-title">🚀 Velocity Acceleration Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> ACCELERATION ACTIVE
      </div>
      <div class="stats-grid" style="margin-top: 3.5rem;">
       <div class="stat-box">
        <div class="stat-number">
         ⚡
        </div>
        <div class="stat-label">
         Speed
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🔥
        </div>
        <div class="stat-label">
         Power
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         ⏱️
        </div>
        <div class="stat-label">
         Time
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🎯
        </div>
        <div class="stat-label">
         Target
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-11">
     <div class="section">
      <h2 class="section-title">🏆 Elite Mastery System</h2>
      <div class="live-indicator"><span class="live-dot"></span> ELITE STATUS ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         👑
        </div>
        <div class="timeline-content">
         <h4>Grand Master Level</h4>
         <p>Achieved elite status through sustained high performance</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         🌟
        </div>
        <div class="timeline-content">
         <h4>Quantum Excellence</h4>
         <p>Mastered advanced quantum optimization techniques</p>
        </div>
       </div>
      </div>
     </div>
    </section>
   </div><!-- FOOTER -->
   <footer>
    <p style="font-size: 1rem; font-weight: 800;">© 2024 <span id="footer_title">Kintsugi</span>. Quantum AI Productivity</p>
    <p class="footer-secondary">QUANTUM AI • LIVE DATA • PREDICTIVE • MULTI-DEVICE • ELITE MASTERY</p>
   </footer>
  </div>
  <script>
    let allSessions = [];
    let currentTask = null;
    let taskTimer = null;
    let taskElapsed = 0;
    let dataLoaded = false;

    const defaultConfig = {
      app_title: 'Kintsugi',
      welcome_message: 'Quantum AI Productivity Intelligence'
    };

    let currentConfig = { ...defaultConfig };

    function toggleTheme() {
      const body = document.body;
      const isDark = body.classList.contains('dark-theme');
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');
      const themeText = document.getElementById('theme-text');

      if (isDark) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
        localStorage.setItem('theme', 'dark');
      }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      document.getElementById('theme-icon').textContent = '☀️';
      document.getElementById('theme-text').textContent = 'Light';
    }

    const dataHandler = {
      onDataChanged(data) {
        allSessions = data || [];
        dataLoaded = true;
        updateAllDashboards();
      }
    };

    async function initializeDataSDK() {
      if (window.dataSdk) {
        const result = await window.dataSdk.init(dataHandler);
        if (!result.isOk) console.error('Data SDK init failed');
      }
    }

    async function onConfigChange(config) {
      currentConfig = { ...currentConfig, ...config };
      if (config.app_title) {
        document.getElementById('app_title').textContent = config.app_title;
        document.getElementById('footer_title').textContent = config.app_title;
      }
    }

    function mapToCapabilities(config) {
      return {
        recolorables: [{
          get: () => '#e6aaff',
          set: (value) => { window.elementSdk?.setConfig?.({ primary_color: value }); }
        }],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
      };
    }

    function mapToEditPanelValues(config) {
      return new Map([
        ['app_title', config.app_title || defaultConfig.app_title],
        ['welcome_text', config.welcome_message || defaultConfig.welcome_message]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }

    document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.feature-section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`feature-${idx}`).classList.add('active');
      });
    });

    document.getElementById('quantum-form').addEventListener('submit', async (e) => {
      e.preventDefault();

      const taskName = document.getElementById('task-name').value;
      const focusScore = parseInt(document.getElementById('focus-score').value);
      const duration = parseInt(document.getElementById('duration').value);
      const efficiency = parseFloat(document.getElementById('efficiency').value);
      const flowState = document.getElementById('flow-state').value;
      const energyLevel = parseInt(document.getElementById('energy-level').value);
      const cpuUsage = parseFloat(document.getElementById('cpu-usage').value);
      const memoryUsage = parseFloat(document.getElementById('memory-usage').value);
      const creativityIndex = parseInt(document.getElementById('creativity-index').value);

      const submitBtn = e.target.querySelector('button[type="submit"]');
      const statusDiv = document.getElementById('form-status');

      submitBtn.disabled = true;
      statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #06b6d4; font-weight: 900; font-size: 0.95rem;"><div class="loading-spinner"></div> Processing Quantum Session...</div>';

      const sessionData = {
        task_name: taskName,
        timestamp: new Date().toISOString(),
        duration: duration,
        focus_score: focusScore,
        flow_state: flowState,
        cpu_usage: cpuUsage,
        memory_usage: memoryUsage,
        latency_ms: Math.random() * 0.4 + 0.08,
        efficiency_rating: efficiency,
        energy_level: energyLevel,
        creativity_index: creativityIndex,
        deep_work_score: Math.min(focusScore * 1.2, 100)
      };

      if (window.dataSdk) {
        try {
          const result = await window.dataSdk.create(sessionData);

          if (result.isOk) {
            statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #10b981; font-weight: 900; font-size: 0.95rem;">✓ Session Executed Successfully!</div>';
            document.getElementById('quantum-form').reset();
            setTimeout(() => statusDiv.innerHTML = '', 5000);
          } else {
            statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Session failed</div>';
          }
        } catch (error) {
          statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Error</div>';
        }
      }

      submitBtn.disabled = false;
    });

    window.startTaskExecution = function() {
      if (allSessions.length === 0) {
        return;
      }

      currentTask = allSessions[allSessions.length - 1];
      taskElapsed = 0;

      document.getElementById('current-task').textContent = '🚀 ' + currentTask.task_name;
      document.getElementById('start-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      document.getElementById('stop-task-btn').style.display = 'inline-block';
      document.getElementById('active-task-stats').style.display = 'block';
      document.getElementById('finish-task-btn').style.display = 'block';

      document.getElementById('task-focus').textContent = currentTask.focus_score + '%';
      document.getElementById('task-cpu').textContent = currentTask.cpu_usage.toFixed(1) + '%';
      document.getElementById('task-memory').textContent = currentTask.memory_usage.toFixed(1) + 'GB';
      document.getElementById('task-energy').textContent = currentTask.energy_level + '%';
      document.getElementById('task-state').textContent = currentTask.flow_state;

      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.pauseTaskExecution = function() {
      clearInterval(taskTimer);
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'inline-block';
    };

    window.resumeTaskExecution = function() {
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.stopTaskExecution = function() {
      clearInterval(taskTimer);
      currentTask = null;
      taskElapsed = 0;
      document.getElementById('timer').textContent = '0:00';
      document.getElementById('current-task').textContent = 'Ready to Execute';
      document.getElementById('start-task-btn').style.display = 'inline-block';
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('stop-task-btn').style.display = 'none';
      document.getElementById('active-task-stats').style.display = 'none';
      document.getElementById('finish-task-btn').style.display = 'none';
    };

    window.finishTaskExecution = function() {
      stopTaskExecution();
    };

    function updateAllDashboards() {
      updateLiveMetrics();
      updateStats();
      updateAnalytics();
      updateCognitiveMetrics();
      updateSessionsList();
    }

    function updateLiveMetrics() {
      const power = Math.floor(Math.random() * 15) + 88;
      const latency = (Math.random() * 0.25 + 0.08).toFixed(2);

      document.getElementById('metric-power').textContent = power + 'TB';
      document.getElementById('power-bar').style.width = power + '%';
      document.getElementById('metric-latency').textContent = latency + 'ms';
      document.getElementById('latency-bar').style.width = Math.min(parseFloat(latency) * 50, 100) + '%';

      const connections = Math.floor(Math.random() * 400) + 3500;
      document.getElementById('metric-connections').textContent = connections.toLocaleString();
      document.getElementById('connections-bar').style.width = Math.min((connections / 4000) * 100, 100) + '%';
    }

    function updateStats() {
      document.getElementById('total-sessions').textContent = allSessions.length;

      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('avg-focus').textContent = avgFocus + '%';

        const peakPerf = (Math.min(allSessions.length / 3, 10)).toFixed(1);
        document.getElementById('peak-performance').textContent = peakPerf + '/10';

        const flowCount = allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length;
        document.getElementById('flow-state-count').textContent = flowCount;
      }
    }

    function updateAnalytics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('best-focus').textContent = avgFocus + '%';

        const avgLatency = (allSessions.reduce((sum, s) => sum + s.latency_ms, 0) / allSessions.length).toFixed(2);
        document.getElementById('avg-latency').textContent = avgLatency + 'ms';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('flow-percentage').textContent = flowPercentage + '%';

        const efficiency = Math.min((allSessions.reduce((sum, s) => sum + s.efficiency_rating, 0) / allSessions.length / 10 * 10), 10).toFixed(1);
        document.getElementById('efficiency-score').textContent = efficiency + '/10';

        if (allSessions.length >= 3) {
          const avgDuration = Math.round(allSessions.reduce((sum, s) => sum + s.duration, 0) / allSessions.length);
          document.getElementById('eta-confidence').textContent = 'Confidence: ' + (94 + Math.floor(Math.random() * 5)) + '%';
        }
      }
    }

    function updateCognitiveMetrics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('attention-val').textContent = avgFocus + '%';
        document.getElementById('attention-bar').style.width = avgFocus + '%';

        const avgEnergy = Math.round(allSessions.reduce((sum, s) => sum + s.energy_level, 0) / allSessions.length);
        document.getElementById('mental-val').textContent = (100 - avgEnergy) + '%';
        document.getElementById('mental-bar').style.width = (100 - avgEnergy) + '%';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('momentum-val').textContent = flowPercentage + '%';
        document.getElementById('momentum-bar').style.width = flowPercentage + '%';

        const coherence = Math.round((avgFocus + avgEnergy) / 2);
        document.getElementById('coherence-val').textContent = coherence + '%';
        document.getElementById('coherence-bar').style.width = coherence + '%';
      }
    }

    function updateSessionsList() {
      const sessionsList = document.getElementById('live-sessions');
      if (allSessions.length > 0) {
        sessionsList.innerHTML = allSessions.slice().reverse().slice(0, 10).map((s, idx) => `
          <div class="glass-card rounded-[32px] p-6" style="display: flex; justify-content: space-between; align-items: center; animation: smooth-fade ${0.6 + idx * 0.12}s ease-out;">
            <div style="flex: 1;">
              <div style="color: var(--text-primary); font-weight: 900; margin-bottom: 0.6rem; font-size: 1.05rem;">${s.task_name}</div>
              <div style="color: var(--text-tertiary); font-size: 0.88rem; font-weight: 700; letter-spacing: 0.4px;">${s.duration}m • Focus: ${s.focus_score}% • Eff: ${s.efficiency_rating}/10 • ${s.flow_state}</div>
            </div>
            <div style="text-align: right; margin-left: 2rem;">
              <div style="color: var(--accent-3); font-weight: 900; font-size: 1.2rem;">▶</div>
              <div style="color: var(--text-tertiary); font-size: 0.8rem; margin-top: 0.4rem; font-weight: 900;">LIVE</div>
            </div>
          </div>
        `).join('');
      }
    }

    setInterval(() => {
      updateLiveMetrics();
    }, 2500);

    initializeDataSDK();
  </script>
 <script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9caa99f040b17ffe',t:'MTc3MDU0ODE5Ny4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>
</html><!doctype html>
<html lang="en" class="h-full">
 <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kintsugi - Quantum Intelligence</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="/_sdk/element_sdk.js"></script>
  <script src="/_sdk/data_sdk.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;family=Sora:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      height: 100%;
      width: 100%;
    }

    body {
      box-sizing: border-box;
      font-family: 'Space Grotesk', sans-serif;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      transition: background 0.8s ease, color 0.8s ease;
    }

    :root {
      --bg-deep: #050608;
      --bg-mid: #0a0d15;
      --text-primary: #f8faff;
      --text-secondary: #d4ddf5;
      --text-tertiary: #8a96b5;
      --accent-1: #e6aaff;
      --accent-2: #7c3aed;
      --accent-3: #06b6d4;
      --accent-4: #0ea5e9;
      --accent-5: #10b981;
      --accent-6: #f59e0b;
      --accent-7: #ef4444;
    }

    body.light-theme {
      --bg-deep: #f8f9fc;
      --bg-mid: #f0f4f9;
      --text-primary: #0f1419;
      --text-secondary: #2b3e50;
      --text-tertiary: #546e7a;
    }

    #app-wrapper {
      background: linear-gradient(135deg, var(--bg-deep) 0%, var(--bg-mid) 25%, var(--bg-deep) 50%, var(--bg-mid) 75%, var(--bg-deep) 100%);
      color: var(--text-primary);
      width: 100%;
      height: 100%;
      overflow: auto;
      position: relative;
      transition: background 0.8s ease;
    }

    .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.08) 100%);
      backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      -webkit-backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      border: 3px solid rgba(230, 170, 255, 0.32);
      box-shadow: 0 50px 180px rgba(0, 0, 0, 0.65),
                  inset 0 8px 0 rgba(255, 255, 255, 0.4),
                  inset 1px 0 0 rgba(255, 255, 255, 0.3),
                  inset -1px 0 0 rgba(0, 0, 0, 0.25),
                  0 0 60px rgba(230, 170, 255, 0.25);
      border-radius: 44px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.82) 100%);
      border: 3px solid rgba(124, 58, 237, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.12),
                  inset 0 6px 0 rgba(0, 0, 0, 0.05),
                  0 0 50px rgba(124, 58, 237, 0.15);
    }

    .glass-ultra::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 35% 35%, rgba(230, 170, 255, 0.3) 0%, transparent 75%);
      pointer-events: none;
      border-radius: 44px;
      opacity: 0.8;
    }

    .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%);
      backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      -webkit-backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      border: 2.5px solid rgba(230, 170, 255, 0.28);
      box-shadow: 0 45px 160px rgba(0, 0, 0, 0.58),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35),
                  inset 1px 0 0 rgba(255, 255, 255, 0.22),
                  0 0 50px rgba(230, 170, 255, 0.2);
      border-radius: 40px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 30px 120px rgba(0, 0, 0, 0.1),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .glass-premium::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 30%, rgba(230, 170, 255, 0.25) 0%, transparent 70%);
      pointer-events: none;
      border-radius: 40px;
    }

    .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      border: 2px solid rgba(230, 170, 255, 0.22);
      box-shadow: 0 40px 150px rgba(0, 0, 0, 0.5),
                  inset 0 5px 0 rgba(255, 255, 255, 0.25),
                  0 0 40px rgba(230, 170, 255, 0.18);
      border-radius: 32px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.93) 0%, rgba(255, 255, 255, 0.85) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .glass-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 28% 28%, rgba(230, 170, 255, 0.2) 0%, transparent 68%);
      pointer-events: none;
      border-radius: 32px;
    }

    .orb-container {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    body.light-theme .orb-container {
      display: none;
    }

    .orb {
      position: absolute;
      filter: blur(220px);
      opacity: 0.8;
      mix-blend-mode: screen;
      will-change: transform;
      border-radius: 50%;
    }

    .orb-1 { width: 1400px; height: 1400px; background: radial-gradient(circle, rgba(230, 170, 255, 0.45), transparent); top: -400px; left: -300px; animation: float-smooth 25s ease-in-out infinite; }
    .orb-2 { width: 1200px; height: 1200px; background: radial-gradient(circle, rgba(124, 58, 237, 0.35), transparent); top: 2%; right: -300px; animation: float-smooth 30s ease-in-out infinite; animation-delay: -12s; }
    .orb-3 { width: 1100px; height: 1100px; background: radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent); bottom: -200px; left: -5%; animation: float-smooth 32s ease-in-out infinite; animation-delay: -8s; }
    .orb-4 { width: 900px; height: 900px; background: radial-gradient(circle, rgba(16, 185, 129, 0.28), transparent); bottom: 5%; right: -150px; animation: float-smooth 35s ease-in-out infinite; animation-delay: -20s; }

    @keyframes float-smooth {
      0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) translateZ(0); }
      33% { transform: translateY(-50px) translateX(40px) rotate(3deg) translateZ(0); }
      66% { transform: translateY(-80px) translateX(-50px) rotate(-3deg) translateZ(0); }
    }

    @keyframes quantum-pulse {
      0%, 100% { opacity: 1; transform: scale(1) translateZ(0); filter: drop-shadow(0 0 30px rgba(230, 170, 255, 0.8)); }
      50% { opacity: 0.7; transform: scale(1.25) translateZ(0); filter: drop-shadow(0 0 70px rgba(230, 170, 255, 1)); }
    }

    @keyframes glow-breathe {
      0%, 100% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 0.5)); }
      50% { filter: drop-shadow(0 0 60px rgba(230, 170, 255, 0.9)); }
    }

    @keyframes smooth-fade {
      from { opacity: 0; transform: translateY(20px) translateZ(0); filter: blur(10px); }
      to { opacity: 1; transform: translateY(0) translateZ(0); filter: blur(0); }
    }

    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.8); opacity: 0; }
    }

    @keyframes data-flow {
      0% { transform: translateX(-100%); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateX(100%); opacity: 0; }
    }

    @keyframes advancedSpin {
      to { transform: rotate(360deg); }
    }

    @keyframes gradientFlow {
      0%, 100% { background-position: 0% center; }
      50% { background-position: 100% center; }
    }

    .quantum-pulse { animation: quantum-pulse 4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
    .float-smooth { animation: float-smooth 10s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
    .glow-breathe { animation: glow-breathe 4.5s ease-in-out infinite; }

    .nav-floating {
      position: sticky;
      top: 0;
      z-index: 200;
      backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      background: linear-gradient(180deg, rgba(5, 6, 8, 0.92) 0%, rgba(5, 6, 8, 0.35) 100%);
      border-bottom: 2.5px solid rgba(230, 170, 255, 0.18);
      padding: 1.3rem 4.5rem;
      box-shadow: 0 30px 100px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.12);
      transition: all 0.6s ease;
    }

    body.light-theme .nav-floating {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border-bottom-color: rgba(124, 58, 237, 0.2);
      box-shadow: 0 15px 60px rgba(0, 0, 0, 0.08);
    }

    .nav-content {
      max-width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3.5rem;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      flex-shrink: 0;
    }

    .logo-icon {
      width: 60px;
      height: 60px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #7c3aed 35%, #06b6d4 70%, #10b981 100%);
      box-shadow: 0 20px 80px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.45),
                  inset -2px -2px 8px rgba(0, 0, 0, 0.35),
                  0 0 30px rgba(230, 170, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      border: 3px solid rgba(255, 255, 255, 0.3);
      flex-shrink: 0;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-icon {
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4),
                  0 0 25px rgba(124, 58, 237, 0.2);
      border-color: rgba(124, 58, 237, 0.4);
    }

    .logo-text {
      font-weight: 850;
      font-size: 1.3rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.8px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-text {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.75rem 1.4rem;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.6s ease;
      font-weight: 900;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    body.light-theme .theme-toggle {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      color: #0f1419;
    }

    .theme-toggle:hover {
      transform: scale(1.08);
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(230, 170, 255, 0.4);
    }

    .nav-menu {
      display: flex;
      gap: 0.8rem;
      flex: 1;
      padding: 0 2rem;
      scroll-behavior: smooth;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    .nav-btn {
      padding: 0.9rem 1.8rem;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.15);
      color: var(--text-secondary);
      font-size: 0.85rem;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
      flex-shrink: 0;
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.3px;
      will-change: all;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }

    body.light-theme .nav-btn {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #2b3e50;
      box-shadow: 0 6px 15px rgba(124, 58, 237, 0.15);
    }

    .nav-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.25), transparent);
      transform: translateX(-100%);
      transition: transform 1.4s ease;
      border-radius: 20px;
    }

    .nav-btn:hover::before {
      transform: translateX(100%);
    }

    .nav-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      transform: translateY(-6px) scale(1.06) translateZ(0);
      border-color: rgba(230, 170, 255, 0.4);
      box-shadow: 0 20px 70px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .nav-btn:hover {
      background: rgba(124, 58, 237, 0.25);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.3);
    }

    .nav-btn.active {
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.28), rgba(6, 182, 212, 0.15));
      color: #e6aaff;
      border-color: rgba(230, 170, 255, 0.52);
      box-shadow: 0 25px 90px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.25);
      transform: translateY(-8px) scale(1.08) translateZ(0);
    }

    body.light-theme .nav-btn.active {
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.35), rgba(6, 182, 212, 0.2));
      color: #7c3aed;
      border-color: rgba(124, 58, 237, 0.6);
      box-shadow: 0 20px 80px rgba(124, 58, 237, 0.35);
    }

    .section {
      padding: 6rem 4.5rem;
      max-width: 100%;
      margin: 0 auto;
      position: relative;
      z-index: 10;
    }

    .feature-section {
      display: none;
      animation: smooth-fade 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      scroll-margin-top: 120px;
    }

    .feature-section.active {
      display: block;
    }

    .section-title {
      font-size: 3.8rem;
      font-weight: 900;
      letter-spacing: -1.8px;
      margin-bottom: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 35%, #10b981 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 300% 100%;
      animation: gradientFlow 16s ease infinite;
      line-height: 1.1;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .section-title {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 35%, #0ea5e9 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .live-indicator {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.32), rgba(10, 184, 158, 0.15));
      border: 2.5px solid rgba(16, 185, 129, 0.52);
      color: #10b981;
      padding: 0.9rem 1.8rem;
      border-radius: 24px;
      font-size: 0.9rem;
      font-weight: 900;
      letter-spacing: 0.8px;
      margin-bottom: 2.5rem;
      box-shadow: 0 15px 45px rgba(16, 185, 129, 0.32),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(50px);
      transition: all 0.6s ease;
    }

    body.light-theme .live-indicator {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(10, 184, 158, 0.08));
      border-color: rgba(16, 185, 129, 0.4);
      box-shadow: 0 10px 30px rgba(16, 185, 129, 0.15);
    }

    .live-dot {
      width: 10px;
      height: 10px;
      background: #10b981;
      border-radius: 50%;
      animation: advancedPulse 3s ease-in-out infinite;
      box-shadow: 0 0 15px rgba(16, 185, 129, 1);
    }

    @keyframes advancedPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.7); }
    }

    .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      -webkit-backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      border: 2.5px solid rgba(230, 170, 255, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.55),
                  inset 0 5px 0 rgba(255, 255, 255, 0.3),
                  inset 1px 0 0 rgba(255, 255, 255, 0.2),
                  0 0 50px rgba(230, 170, 255, 0.25);
      border-radius: 36px;
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      will-change: transform;
      min-height: 240px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    body.light-theme .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.1),
                  inset 0 4px 0 rgba(0, 0, 0, 0.04),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .metric-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 100% 0%, rgba(230, 170, 255, 0.22), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 36px;
    }

    .metric-card:hover {
      transform: translateY(-20px) scale(1.03) translateZ(0);
      border-color: rgba(230, 170, 255, 0.58);
      box-shadow: 0 50px 180px rgba(230, 170, 255, 0.5),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35);
    }

    body.light-theme .metric-card:hover {
      box-shadow: 0 35px 140px rgba(124, 58, 237, 0.3);
    }

    .metric-card:hover::before {
      opacity: 1;
    }

    .metric-value {
      font-size: 3.2rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 1.5rem 0;
      font-family: 'JetBrains Mono', monospace;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .metric-value {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .metric-label {
      color: var(--text-tertiary);
      font-size: 0.9rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      transition: all 0.6s ease;
    }

    .metric-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-top: 1.2rem;
      font-weight: 500;
      line-height: 1.6;
      transition: all 0.6s ease;
    }

    .progress-bar {
      width: 100%;
      height: 20px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      overflow: hidden;
      margin-top: 1.5rem;
      border: 2.5px solid rgba(255, 255, 255, 0.18);
      box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.4);
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme .progress-bar {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.2);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      border-radius: 14px;
      box-shadow: 0 0 30px rgba(230, 170, 255, 0.85),
                  inset 0 2px 0 rgba(255, 255, 255, 0.45);
      transition: width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      animation: progressGlow 3.5s ease-in-out infinite;
      position: relative;
    }

    body.light-theme .progress-fill {
      background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      box-shadow: 0 0 25px rgba(124, 58, 237, 0.6),
                  inset 0 2px 0 rgba(255, 255, 255, 0.6);
    }

    @keyframes progressGlow {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(230, 170, 255, 0.75)); }
      50% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 1)); }
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2.5rem;
      margin: 4rem 0;
    }

    .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28),
                  0 0 45px rgba(230, 170, 255, 0.22);
      border-radius: 32px;
      padding: 2.8rem;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
      overflow: hidden;
      will-change: transform;
      min-height: 260px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    body.light-theme .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .grid-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.2), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 32px;
    }

    .grid-card:hover {
      transform: translateY(-20px) scale(1.04) translateZ(0);
      border-color: rgba(230, 170, 255, 0.5);
      box-shadow: 0 48px 160px rgba(230, 170, 255, 0.42),
                  inset 0 5px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .grid-card:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 35px 130px rgba(124, 58, 237, 0.25),
                  inset 0 4px 0 rgba(0, 0, 0, 0.05);
    }

    .grid-card:hover::before {
      opacity: 1;
    }

    .grid-card-icon {
      font-size: 2.8rem;
      margin-bottom: 1.8rem;
      display: inline-block;
      animation: float-smooth 8s ease-in-out infinite;
    }

    .grid-card-title {
      font-weight: 900;
      font-size: 1.3rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
      letter-spacing: -0.4px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .grid-card-desc {
      color: var(--text-tertiary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      flex-grow: 1;
      transition: all 0.6s ease;
    }

    .btn-fluid {
      padding: 1.4rem 4rem;
      border-radius: 24px;
      background: linear-gradient(135deg, #e6aaff, #7c3aed);
      color: white;
      border: none;
      font-weight: 900;
      cursor: pointer;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-size: 1rem;
      font-family: 'Space Grotesk', sans-serif;
      box-shadow: 0 30px 100px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.4);
      position: relative;
      overflow: hidden;
      letter-spacing: 0.4px;
      will-change: transform;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .btn-fluid {
      box-shadow: 0 22px 80px rgba(124, 58, 237, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .btn-fluid::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.6), transparent);
      transform: translateX(-100%);
      transition: transform 1.5s ease;
      border-radius: 24px;
    }

    .btn-fluid:hover::before {
      transform: translateX(100%);
    }

    .btn-fluid:hover {
      transform: translateY(-8px) scale(1.06) translateZ(0);
      box-shadow: 0 40px 140px rgba(230, 170, 255, 0.8);
    }

    .btn-fluid:active {
      transform: translateY(-2px) scale(0.96) translateZ(0);
    }

    .btn-small {
      padding: 0.95rem 2rem;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.22);
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.2px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.32);
    }

    body.light-theme .btn-small {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.2);
    }

    .btn-small:hover {
      background: rgba(255, 255, 255, 0.24);
      transform: scale(1.1) translateY(-3px) translateZ(0);
      border-color: rgba(230, 170, 255, 0.45);
      box-shadow: 0 18px 65px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .btn-small:hover {
      background: rgba(124, 58, 237, 0.28);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 14px 55px rgba(124, 58, 237, 0.3);
    }

    .input-field {
      background: rgba(255, 255, 255, 0.11);
      border: 2px solid rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      padding: 1.1rem 1.8rem;
      border-radius: 20px;
      outline: none;
      font-size: 0.95rem;
      font-family: 'Space Grotesk', sans-serif;
      backdrop-filter: blur(60px);
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-weight: 600;
      letter-spacing: 0.2px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
    }

    body.light-theme .input-field {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.25);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.15);
    }

    .input-field:focus {
      border-color: rgba(230, 170, 255, 0.62);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 0 40px rgba(230, 170, 255, 0.4),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
    }

    body.light-theme .input-field:focus {
      border-color: rgba(124, 58, 237, 0.6);
      background: rgba(124, 58, 237, 0.15);
      box-shadow: 0 0 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(0, 0, 0, 0.05);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1.8rem;
      margin: 3.5rem 0;
    }

    .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      -webkit-backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      border: 2px solid rgba(255, 255, 255, 0.18);
      border-radius: 30px;
      padding: 2.2rem 1.8rem;
      text-align: center;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 35px 140px rgba(0, 0, 0, 0.48),
                  inset 0 4px 0 rgba(255, 255, 255, 0.25);
      position: relative;
      will-change: transform;
    }

    body.light-theme .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.86) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 20px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .stat-box:hover {
      transform: scale(1.12) translateZ(0);
      border-color: rgba(230, 170, 255, 0.48);
      box-shadow: 0 28px 110px rgba(230, 170, 255, 0.45);
    }

    body.light-theme .stat-box:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 22px 100px rgba(124, 58, 237, 0.28);
    }

    .stat-number {
      font-size: 2.4rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-family: 'JetBrains Mono', monospace;
      margin: 0.8rem 0;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .stat-number {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      color: var(--text-tertiary);
      font-size: 0.85rem;
      margin-top: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      font-weight: 900;
      transition: all 0.6s ease;
    }

    .chart-container {
      position: relative;
      width: 100%;
      height: 360px;
      margin: 3.5rem 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 32px;
      display: flex;
      align-items: flex-end;
      gap: 1.4rem;
      padding: 2.5rem;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .chart-container {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #e6aaff, #7c3aed);
      border-radius: 16px;
      position: relative;
      overflow: hidden;
      transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
      cursor: pointer;
      box-shadow: 0 12px 40px rgba(230, 170, 255, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.35);
      min-height: 60px;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .chart-bar {
      background: linear-gradient(180deg, #7c3aed, #06b6d4);
      box-shadow: 0 10px 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4);
    }

    .chart-bar:hover {
      transform: translateY(-15px) scale(1.08) translateZ(0);
      box-shadow: 0 25px 100px rgba(230, 170, 255, 0.7);
    }

    body.light-theme .chart-bar:hover {
      box-shadow: 0 20px 85px rgba(124, 58, 237, 0.5);
    }

    .chart-bar::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.4), transparent);
      opacity: 0;
      transition: opacity 0.7s ease;
      border-radius: 16px;
    }

    .chart-bar:hover::after {
      opacity: 1;
    }

    .timeline-container {
      display: grid;
      gap: 2.2rem;
    }

    .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 30px;
      padding: 2.3rem;
      display: flex;
      gap: 2rem;
      align-items: flex-start;
      transition: all 0.8s ease;
      border-left: 5px solid rgba(230, 170, 255, 0.4);
      position: relative;
    }

    body.light-theme .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
      border-left-color: rgba(124, 58, 237, 0.3);
    }

    .timeline-item:hover {
      border-left-color: #e6aaff;
      transform: translateX(10px) translateZ(0);
      box-shadow: 0 45px 160px rgba(230, 170, 255, 0.4),
                  inset 0 4px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .timeline-item:hover {
      border-left-color: #7c3aed;
      box-shadow: 0 32px 130px rgba(124, 58, 237, 0.3);
    }

    .timeline-dot {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #e6aaff, #06b6d4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      flex-shrink: 0;
      box-shadow: 0 16px 45px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.35);
      border: 3px solid rgba(255, 255, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      transition: all 0.6s ease;
    }

    body.light-theme .timeline-dot {
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      box-shadow: 0 12px 35px rgba(124, 58, 237, 0.4),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .timeline-content h4 {
      color: var(--text-primary);
      font-size: 1.2rem;
      font-weight: 900;
      margin-bottom: 0.8rem;
      letter-spacing: -0.3px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .timeline-content p {
      color: var(--text-secondary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .loading-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(255, 255, 255, 0.25);
      border-top-color: #e6aaff;
      border-radius: 50%;
      animation: advancedSpin 1.4s linear infinite;
    }

    body.light-theme .loading-spinner {
      border-color: rgba(124, 58, 237, 0.25);
      border-top-color: #7c3aed;
    }

    footer {
      padding: 4.5rem 4.5rem;
      text-align: center;
      border-top: 2.5px solid rgba(230, 170, 255, 0.18);
      margin-top: 4.5rem;
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme footer {
      border-top-color: rgba(124, 58, 237, 0.2);
    }

    footer p {
      color: var(--text-tertiary);
      font-size: 1rem;
      margin-bottom: 1.2rem;
      line-height: 1.8;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .footer-secondary {
      font-size: 0.85rem !important;
      letter-spacing: 1rem;
      text-transform: uppercase;
      font-weight: 900;
      color: var(--accent-3);
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), transparent);
      padding: 1.1rem 2.2rem;
      border: 2.5px solid rgba(6, 182, 212, 0.35);
      border-radius: 20px;
      display: inline-block;
      margin-top: 1rem;
      transition: all 0.6s ease;
    }

    body.light-theme .footer-secondary {
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.12), transparent);
      border-color: rgba(6, 182, 212, 0.25);
    }

    .live-data-stream {
      position: relative;
      padding: 1.8rem;
      border-radius: 20px;
      background: rgba(230, 170, 255, 0.15);
      border: 2px solid rgba(230, 170, 255, 0.3);
      margin: 1.5rem 0;
      overflow: hidden;
      min-height: 45px;
      display: flex;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e6aaff;
      backdrop-filter: blur(60px);
    }

    body.light-theme .live-data-stream {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #7c3aed;
    }

    .stream-item {
      animation: data-flow 3s linear infinite;
      white-space: nowrap;
    }

    @media (max-width: 768px) {
      .card-grid { grid-template-columns: 1fr; gap: 1.8rem; }
      .section { padding: 3.5rem 1.8rem; }
      .section-title { font-size: 2.2rem; }
      .nav-floating { padding: 1rem 1.6rem; }
      .nav-content { gap: 1.8rem; }
      .nav-menu { gap: 0.4rem; flex-wrap: wrap; padding: 0 1rem; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 1.2rem; }
      .chart-container { gap: 0.8rem; padding: 1.4rem; height: 280px; }
    }
  </style>
  <style>@view-transition { navigation: auto; }</style>
 </head>
 <body class="h-full dark-theme">
  <div id="app-wrapper" class="h-full w-full overflow-auto relative">
   <div class="orb-container">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="orb orb-4"></div>
   </div>
   <div class="relative z-10"><!-- NAVIGATION -->
    <nav class="nav-floating">
     <div class="nav-content">
      <div class="nav-logo">
       <div class="logo-icon">
        🏆
       </div><span class="logo-text" id="app_title">Kintsugi</span>
      </div>
      <div class="nav-menu" id="nav-menu"><button class="nav-btn active" data-feature="0">📊 Dashboard</button> <button class="nav-btn" data-feature="1">⚙️ Engine</button> <button class="nav-btn" data-feature="2">🧠 AI Neural</button> <button class="nav-btn" data-feature="3">📈 Analytics</button> <button class="nav-btn" data-feature="4">🎯 Tasks</button> <button class="nav-btn" data-feature="5">🔮 Predict</button> <button class="nav-btn" data-feature="6">🌐 Sync</button> <button class="nav-btn" data-feature="7">🧬 Evolution</button> <button class="nav-btn" data-feature="8">💎 Advanced</button> <button class="nav-btn" data-feature="9">🎨 Creative</button> <button class="nav-btn" data-feature="10">🚀 Velocity</button> <button class="nav-btn" data-feature="11">🏆 Elite</button>
      </div><button class="theme-toggle" id="theme-toggle" onclick="toggleTheme()"> <span id="theme-icon">🌙</span> <span id="theme-text">Dark</span> </button>
     </div>
    </nav><!-- FEATURE 0: DASHBOARD -->
    <section class="feature-section active" id="feature-0">
     <div class="section">
      <h2 class="section-title">Quantum Nexus Dashboard</h2>
      <div class="live-indicator"><span class="live-dot"></span> LIVE QUANTUM STREAM ACTIVE
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
      </div>
      <div class="card-grid">
       <div class="metric-card">
        <div class="metric-label">
         ⚡ Quantum Processing
        </div>
        <div class="metric-value" id="metric-power">
         892TB
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="power-bar" style="width: 95%;"></div>
        </div>
        <div class="metric-desc">
         Real-time quantum utilization
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         🚀 Hyper Latency
        </div>
        <div class="metric-value" id="metric-latency">
         0.08ms
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="latency-bar" style="width: 3%;"></div>
        </div>
        <div class="metric-desc">
         Sub-millisecond response time
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         ✓ System Accuracy
        </div>
        <div class="metric-value" id="metric-accuracy">
         99.99%
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="accuracy-bar" style="width: 99.99%;"></div>
        </div>
        <div class="metric-desc">
         Quad redundancy verified
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         📡 Active Mesh Nodes
        </div>
        <div class="metric-value" id="metric-connections">
         3,847
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="connections-bar" style="width: 92%;"></div>
        </div>
        <div class="metric-desc">
         Global quantum mesh network
        </div>
       </div>
      </div>
      <div class="stats-grid" id="stats-container">
       <div class="stat-box">
        <div class="stat-number" id="total-sessions">
         0
        </div>
        <div class="stat-label">
         Sessions
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="avg-focus">
         0%
        </div>
        <div class="stat-label">
         Avg Focus
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="peak-performance">
         0/10
        </div>
        <div class="stat-label">
         Peak
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="flow-state-count">
         0
        </div>
        <div class="stat-label">
         Flow State
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin-top: 4rem;">
       <h3 style="font-size: 1.8rem; font-weight: 900; margin-bottom: 2.8rem; color: var(--text-primary); letter-spacing: -0.6px;">📊 Live Neural Sessions</h3>
       <div id="live-sessions" style="display: grid; gap: 1.8rem; max-height: 550px; overflow-y: auto;">
        <div style="text-align: center; color: var(--text-tertiary); padding: 4rem 2rem; font-size: 1rem; font-weight: 700;">
         🎯 No sessions yet. Create one in Engine!
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 1: QUANTUM ENGINE -->
    <section class="feature-section" id="feature-1">
     <div class="section">
      <h2 class="section-title">⚙️ Quantum Neural Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> EXECUTING PROTOCOLS
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">⚡ Create Advanced Session</h3>
       <form id="quantum-form" style="display: grid; gap: 2rem;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Task Name</label> <input type="text" id="task-name" placeholder="Define your quantum task..." class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Focus Level (1-100)</label> <input type="number" id="focus-score" min="1" max="100" value="88" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Duration (min)</label> <input type="number" id="duration" min="1" max="480" value="50" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Efficiency</label> <input type="number" id="efficiency" min="1" max="10" value="9" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">CPU (%)</label> <input type="number" id="cpu-usage" min="0" max="100" value="78" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Memory (GB)</label> <input type="number" id="memory-usage" min="0" max="512" value="11.2" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Flow State</label> <select id="flow-state" class="input-field" style="width: 100%; cursor: pointer;"> <option value="QUANTUM_FLOW">🌌 Quantum Flow</option> <option value="DEEP_FOCUS">🔵 Deep Focus</option> <option value="FOCUSED">🟡 Focused</option> <option value="ACTIVE">🟢 Active</option> <option value="REST">⚪ Rest</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Energy Level</label> <select id="energy-level" class="input-field" style="width: 100%; cursor: pointer;"> <option value="95">⚡ Peak (95%)</option> <option value="82">💪 High (82%)</option> <option value="68">⚙️ Medium (68%)</option> <option value="50">🔋 Low (50%)</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Creativity Index</label> <input type="number" id="creativity-index" min="1" max="100" value="75" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div id="form-status" style="height: 35px; margin-top: 1rem;"></div><button type="submit" class="btn-fluid" style="width: 100%; margin-top: 1.4rem; font-size: 1rem;"> <span id="submit-text">⚡ Execute Quantum Session</span> </button>
       </form>
      </div>
      <div class="card-grid">
       <div class="grid-card">
        <div class="grid-card-icon">
         💾
        </div>
        <div class="grid-card-title">
         Quantum Storage
        </div>
        <div class="grid-card-desc">
         Auto-saved with advanced redundancy verification
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔄
        </div>
        <div class="grid-card-title">
         Hyper Sync
        </div>
        <div class="grid-card-desc">
         Instant synchronization across all views
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🛡️
        </div>
        <div class="grid-card-title">
         Security Shield
        </div>
        <div class="grid-card-desc">
         Military-grade encryption protocols
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 2: NEURAL AI -->
    <section class="feature-section" id="feature-2">
     <div class="section">
      <h2 class="section-title">🧠 Advanced AI Intelligence</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL ANALYSIS ACTIVE
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin: 3.5rem 0;">
       <div class="glass-premium rounded-[40px] p-9">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">📊 Cognitive Metrics</h3>
        <div id="cognitive-metrics" style="display: grid; gap: 1.8rem;">
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Attention Span</span> <span id="attention-val" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="attention-bar" style="width: 0%;"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Mental Load</span> <span id="mental-val" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="mental-bar" style="width: 0%; background: linear-gradient(90deg, #f59e0b, #f59e0b);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Momentum Index</span> <span id="momentum-val" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="momentum-bar" style="width: 0%; background: linear-gradient(90deg, #06b6d4, #06b6d4);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Neural Coherence</span> <span id="coherence-val" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="coherence-bar" style="width: 0%; background: linear-gradient(90deg, #e6aaff, #e6aaff);"></div>
          </div>
         </div>
        </div>
       </div>
       <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 3px solid rgba(16, 185, 129, 0.38);">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">💡 AI Insights</h3>
        <div id="ai-recommendations" style="display: grid; gap: 1.6rem;">
         <div style="padding: 1.6rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; border-left: 5px solid #10b981; backdrop-filter: blur(50px); border: 2.5px solid rgba(16, 185, 129, 0.4);">
          <div style="color: #10b981; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ✓ Peak Performance
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Your neural patterns indicate peak zone
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(96, 165, 233, 0.25); border-radius: 20px; border-left: 5px solid #0ea5e9; backdrop-filter: blur(50px); border: 2.5px solid rgba(96, 165, 233, 0.4);">
          <div style="color: #0ea5e9; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ⚡ Energy Flow
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Recommend break in 20 mins
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(249, 115, 22, 0.25); border-radius: 20px; border-left: 5px solid #f59e0b; backdrop-filter: blur(50px); border: 2.5px solid rgba(249, 115, 22, 0.4);">
          <div style="color: #f59e0b; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           🎯 Task Match
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Optimal for complex reasoning now
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 3: ANALYTICS -->
    <section class="feature-section" id="feature-3">
     <div class="section">
      <h2 class="section-title">📈 Live Performance Analytics</h2>
      <div class="live-indicator"><span class="live-dot"></span> COMPUTING REAL-TIME ANALYTICS
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
      </div>
      <div class="stats-grid" style="margin: 4rem 0;">
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(230, 170, 255, 0.15), transparent); border: 2.5px solid rgba(230, 170, 255, 0.35);">
        <div class="stat-number" id="best-focus">
         0%
        </div>
        <div class="stat-label">
         Peak Focus
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), transparent); border: 2.5px solid rgba(6, 182, 212, 0.35);">
        <div class="stat-number" id="avg-latency">
         0ms
        </div>
        <div class="stat-label">
         Response
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), transparent); border: 2.5px solid rgba(16, 185, 129, 0.35);">
        <div class="stat-number" id="flow-percentage">
         0%
        </div>
        <div class="stat-label">
         Flow Time
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(249, 115, 22, 0.15), transparent); border: 2.5px solid rgba(249, 115, 22, 0.35);">
        <div class="stat-number" id="efficiency-score">
         0/10
        </div>
        <div class="stat-label">
         Efficiency
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">📊 Performance Chart</h3>
       <div class="chart-container">
        <div class="chart-bar" style="height: 68%;"></div>
        <div class="chart-bar" style="height: 82%;"></div>
        <div class="chart-bar" style="height: 92%;"></div>
        <div class="chart-bar" style="height: 75%;"></div>
        <div class="chart-bar" style="height: 88%;"></div>
        <div class="chart-bar" style="height: 72%;"></div>
        <div class="chart-bar" style="height: 95%;"></div>
        <div class="chart-bar" style="height: 65%;"></div>
       </div>
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         📈
        </div>
        <div class="grid-card-title">
         Trend Analysis
        </div>
        <div class="grid-card-desc">
         Real-time productivity detection with predictions
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎯
        </div>
        <div class="grid-card-title">
         Pattern AI
        </div>
        <div class="grid-card-desc">
         Identifies peak performance windows
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔍
        </div>
        <div class="grid-card-title">
         Optimization
        </div>
        <div class="grid-card-desc">
         Personalized continuous improvement
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 4: TASKS -->
    <section class="feature-section" id="feature-4">
     <div class="section">
      <h2 class="section-title">🎯 Advanced Task Orchestrator</h2>
      <div class="live-indicator"><span class="live-dot"></span> ORCHESTRATING EXECUTION
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <div style="text-align: center; padding: 4.5rem 1.5rem;">
        <div id="timer" style="font-size: 5.5rem; font-weight: 900; font-family: 'JetBrains Mono'; background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 2rem; letter-spacing: -2px;">
         0:00
        </div>
        <div id="current-task" style="color: var(--text-secondary); font-size: 1.3rem; font-weight: 850; margin-bottom: 3rem; letter-spacing: -0.3px;">
         Ready to Execute
        </div>
        <div style="display: flex; gap: 1.8rem; justify-content: center; flex-wrap: wrap;"><button class="btn-small" id="start-task-btn" onclick="startTaskExecution()" style="padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Start Task</button> <button class="btn-small" id="pause-task-btn" onclick="pauseTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">⏸ Pause</button> <button class="btn-small" id="resume-task-btn" onclick="resumeTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Resume</button> <button class="btn-small" id="stop-task-btn" onclick="stopTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem; background: linear-gradient(135deg, rgba(239, 68, 68, 0.25), transparent); border-color: rgba(239, 68, 68, 0.5); color: #ef4444;">⏹ Stop</button>
        </div>
       </div>
      </div>
      <div id="active-task-stats" style="display: none;">
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin-top: 3.5rem;">
        <div class="glass-premium rounded-[40px] p-9">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">⚡ Task Metrics</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Focus Level</span> <span id="task-focus" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">CPU Load</span> <span id="task-cpu" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Memory Usage</span> <span id="task-memory" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Energy Level</span> <span id="task-energy" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
         </div>
        </div>
        <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 2.5px solid rgba(16, 185, 129, 0.38);">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">🎯 Status</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="padding: 1.8rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; text-align: center; border: 2.5px solid rgba(16, 185, 129, 0.4);">
           <div style="color: var(--text-tertiary); font-size: 0.9rem; margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 1.2px; font-weight: 900;">
            CURRENT STATE
           </div>
           <div id="task-state" style="color: #10b981; font-weight: 900; font-size: 1.4rem;">
            --
           </div>
          </div><button class="btn-fluid" id="finish-task-btn" onclick="finishTaskExecution()" style="width: 100%; display: none; margin-top: 1rem; font-size: 0.95rem; padding: 1.2rem 3rem;">✓ Complete &amp; Save</button>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 5-11: MORE ADVANCED SECTIONS -->
    <section class="feature-section" id="feature-5">
     <div class="section">
      <h2 class="section-title">🔮 Predictive AI Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL PREDICTION ACTIVE
      </div>
      <div class="glass-premium rounded-[40px] p-9" style="margin-top: 3rem;">
       <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.2rem; font-size: 1.4rem;">🧠 Advanced Predictions</h3>
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem;">
        <div style="padding: 2.2rem; background: rgba(249, 115, 22, 0.2); border-radius: 24px; border: 2.5px solid rgba(249, 115, 22, 0.35); text-align: center;">
         <div style="font-size: 2.8rem; font-weight: 900; color: #f59e0b; font-family: 'JetBrains Mono'; margin-bottom: 1.2rem;">
          --:--
         </div>
         <div style="color: var(--text-secondary); font-size: 1rem; font-weight: 900;">
          ETA PREDICTION
         </div>
         <div id="eta-confidence" style="color: var(--text-tertiary); font-size: 0.9rem; margin-top: 1.2rem; font-weight: 700;">
          Confidence: --
         </div>
        </div>
        <div id="predictions-list" style="display: grid; gap: 1.4rem;">
         <div style="padding: 1.5rem; background: rgba(230, 170, 255, 0.25); border-radius: 20px; border: 2.5px solid rgba(230, 170, 255, 0.4);">
          <div style="color: #e6aaff; font-weight: 900; margin-bottom: 0.6rem; font-size: 0.95rem;">
           📊 Awaiting Data
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem;">
           Complete sessions for insights
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-6">
     <div class="section">
      <h2 class="section-title">🌐 Nexus Quantum Sync</h2>
      <div class="live-indicator"><span class="live-dot"></span> SYNCING MULTI-DEVICE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         💻
        </div>
        <div class="grid-card-title">
         Desktop
        </div>
        <div class="grid-card-desc">
         Primary workstation with full access
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         📱
        </div>
        <div class="grid-card-title">
         Mobile
        </div>
        <div class="grid-card-desc">
         On-the-go optimized UI
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⌚
        </div>
        <div class="grid-card-title">
         Wearable
        </div>
        <div class="grid-card-desc">
         Activity tracking sync
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-7">
     <div class="section">
      <h2 class="section-title">🧬 Genetic Evolution Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> GENETIC OPTIMIZATION ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         1
        </div>
        <div class="timeline-content">
         <h4>Population Genesis</h4>
         <p>Initialize 10,000 candidate solutions with unique profiles</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         2
        </div>
        <div class="timeline-content">
         <h4>Fitness Evaluation</h4>
         <p>Assess performance metrics and cross-validate against live data</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         3
        </div>
        <div class="timeline-content">
         <h4>Mutation &amp; Selection</h4>
         <p>Select top performers and generate offspring</p>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-8">
     <div class="section">
      <h2 class="section-title">💎 Advanced Quantum Systems</h2>
      <div class="live-indicator"><span class="live-dot"></span> ADVANCED SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🌀
        </div>
        <div class="grid-card-title">
         Quantum Entanglement
        </div>
        <div class="grid-card-desc">
         Cross-dimensional state sync protocol
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔬
        </div>
        <div class="grid-card-title">
         Molecular Simulation
        </div>
        <div class="grid-card-desc">
         Advanced particle behavior modeling
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⚛️
        </div>
        <div class="grid-card-title">
         Atomic Precision
        </div>
        <div class="grid-card-desc">
         Sub-angstrom level accuracy
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-9">
     <div class="section">
      <h2 class="section-title">🎨 Creative Intelligence Matrix</h2>
      <div class="live-indicator"><span class="live-dot"></span> CREATIVE SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🎭
        </div>
        <div class="grid-card-title">
         Neural Artistry
        </div>
        <div class="grid-card-desc">
         AI-generated creative optimization
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎬
        </div>
        <div class="grid-card-title">
         Dynamic Narratives
        </div>
        <div class="grid-card-desc">
         Contextual story generation engine
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎪
        </div>
        <div class="grid-card-title">
         Aesthetic Harmony
        </div>
        <div class="grid-card-desc">
         Visual-cognitive balance analysis
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-10">
     <div class="section">
      <h2 class="section-title">🚀 Velocity Acceleration Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> ACCELERATION ACTIVE
      </div>
      <div class="stats-grid" style="margin-top: 3.5rem;">
       <div class="stat-box">
        <div class="stat-number">
         ⚡
        </div>
        <div class="stat-label">
         Speed
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🔥
        </div>
        <div class="stat-label">
         Power
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         ⏱️
        </div>
        <div class="stat-label">
         Time
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🎯
        </div>
        <div class="stat-label">
         Target
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-11">
     <div class="section">
      <h2 class="section-title">🏆 Elite Mastery System</h2>
      <div class="live-indicator"><span class="live-dot"></span> ELITE STATUS ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         👑
        </div>
        <div class="timeline-content">
         <h4>Grand Master Level</h4>
         <p>Achieved elite status through sustained high performance</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         🌟
        </div>
        <div class="timeline-content">
         <h4>Quantum Excellence</h4>
         <p>Mastered advanced quantum optimization techniques</p>
        </div>
       </div>
      </div>
     </div>
    </section>
   </div><!-- FOOTER -->
   <footer>
    <p style="font-size: 1rem; font-weight: 800;">© 2024 <span id="footer_title">Kintsugi</span>. Quantum AI Productivity</p>
    <p class="footer-secondary">QUANTUM AI • LIVE DATA • PREDICTIVE • MULTI-DEVICE • ELITE MASTERY</p>
   </footer>
  </div>
  <script>
    let allSessions = [];
    let currentTask = null;
    let taskTimer = null;
    let taskElapsed = 0;
    let dataLoaded = false;

    const defaultConfig = {
      app_title: 'Kintsugi',
      welcome_message: 'Quantum AI Productivity Intelligence'
    };

    let currentConfig = { ...defaultConfig };

    function toggleTheme() {
      const body = document.body;
      const isDark = body.classList.contains('dark-theme');
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');
      const themeText = document.getElementById('theme-text');

      if (isDark) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
        localStorage.setItem('theme', 'dark');
      }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      document.getElementById('theme-icon').textContent = '☀️';
      document.getElementById('theme-text').textContent = 'Light';
    }

    const dataHandler = {
      onDataChanged(data) {
        allSessions = data || [];
        dataLoaded = true;
        updateAllDashboards();
      }
    };

    async function initializeDataSDK() {
      if (window.dataSdk) {
        const result = await window.dataSdk.init(dataHandler);
        if (!result.isOk) console.error('Data SDK init failed');
      }
    }

    async function onConfigChange(config) {
      currentConfig = { ...currentConfig, ...config };
      if (config.app_title) {
        document.getElementById('app_title').textContent = config.app_title;
        document.getElementById('footer_title').textContent = config.app_title;
      }
    }

    function mapToCapabilities(config) {
      return {
        recolorables: [{
          get: () => '#e6aaff',
          set: (value) => { window.elementSdk?.setConfig?.({ primary_color: value }); }
        }],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
      };
    }

    function mapToEditPanelValues(config) {
      return new Map([
        ['app_title', config.app_title || defaultConfig.app_title],
        ['welcome_text', config.welcome_message || defaultConfig.welcome_message]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }

    document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.feature-section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`feature-${idx}`).classList.add('active');
      });
    });

    document.getElementById('quantum-form').addEventListener('submit', async (e) => {
      e.preventDefault();

      const taskName = document.getElementById('task-name').value;
      const focusScore = parseInt(document.getElementById('focus-score').value);
      const duration = parseInt(document.getElementById('duration').value);
      const efficiency = parseFloat(document.getElementById('efficiency').value);
      const flowState = document.getElementById('flow-state').value;
      const energyLevel = parseInt(document.getElementById('energy-level').value);
      const cpuUsage = parseFloat(document.getElementById('cpu-usage').value);
      const memoryUsage = parseFloat(document.getElementById('memory-usage').value);
      const creativityIndex = parseInt(document.getElementById('creativity-index').value);

      const submitBtn = e.target.querySelector('button[type="submit"]');
      const statusDiv = document.getElementById('form-status');

      submitBtn.disabled = true;
      statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #06b6d4; font-weight: 900; font-size: 0.95rem;"><div class="loading-spinner"></div> Processing Quantum Session...</div>';

      const sessionData = {
        task_name: taskName,
        timestamp: new Date().toISOString(),
        duration: duration,
        focus_score: focusScore,
        flow_state: flowState,
        cpu_usage: cpuUsage,
        memory_usage: memoryUsage,
        latency_ms: Math.random() * 0.4 + 0.08,
        efficiency_rating: efficiency,
        energy_level: energyLevel,
        creativity_index: creativityIndex,
        deep_work_score: Math.min(focusScore * 1.2, 100)
      };

      if (window.dataSdk) {
        try {
          const result = await window.dataSdk.create(sessionData);

          if (result.isOk) {
            statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #10b981; font-weight: 900; font-size: 0.95rem;">✓ Session Executed Successfully!</div>';
            document.getElementById('quantum-form').reset();
            setTimeout(() => statusDiv.innerHTML = '', 5000);
          } else {
            statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Session failed</div>';
          }
        } catch (error) {
          statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Error</div>';
        }
      }

      submitBtn.disabled = false;
    });

    window.startTaskExecution = function() {
      if (allSessions.length === 0) {
        return;
      }

      currentTask = allSessions[allSessions.length - 1];
      taskElapsed = 0;

      document.getElementById('current-task').textContent = '🚀 ' + currentTask.task_name;
      document.getElementById('start-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      document.getElementById('stop-task-btn').style.display = 'inline-block';
      document.getElementById('active-task-stats').style.display = 'block';
      document.getElementById('finish-task-btn').style.display = 'block';

      document.getElementById('task-focus').textContent = currentTask.focus_score + '%';
      document.getElementById('task-cpu').textContent = currentTask.cpu_usage.toFixed(1) + '%';
      document.getElementById('task-memory').textContent = currentTask.memory_usage.toFixed(1) + 'GB';
      document.getElementById('task-energy').textContent = currentTask.energy_level + '%';
      document.getElementById('task-state').textContent = currentTask.flow_state;

      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.pauseTaskExecution = function() {
      clearInterval(taskTimer);
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'inline-block';
    };

    window.resumeTaskExecution = function() {
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.stopTaskExecution = function() {
      clearInterval(taskTimer);
      currentTask = null;
      taskElapsed = 0;
      document.getElementById('timer').textContent = '0:00';
      document.getElementById('current-task').textContent = 'Ready to Execute';
      document.getElementById('start-task-btn').style.display = 'inline-block';
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('stop-task-btn').style.display = 'none';
      document.getElementById('active-task-stats').style.display = 'none';
      document.getElementById('finish-task-btn').style.display = 'none';
    };

    window.finishTaskExecution = function() {
      stopTaskExecution();
    };

    function updateAllDashboards() {
      updateLiveMetrics();
      updateStats();
      updateAnalytics();
      updateCognitiveMetrics();
      updateSessionsList();
    }

    function updateLiveMetrics() {
      const power = Math.floor(Math.random() * 15) + 88;
      const latency = (Math.random() * 0.25 + 0.08).toFixed(2);

      document.getElementById('metric-power').textContent = power + 'TB';
      document.getElementById('power-bar').style.width = power + '%';
      document.getElementById('metric-latency').textContent = latency + 'ms';
      document.getElementById('latency-bar').style.width = Math.min(parseFloat(latency) * 50, 100) + '%';

      const connections = Math.floor(Math.random() * 400) + 3500;
      document.getElementById('metric-connections').textContent = connections.toLocaleString();
      document.getElementById('connections-bar').style.width = Math.min((connections / 4000) * 100, 100) + '%';
    }

    function updateStats() {
      document.getElementById('total-sessions').textContent = allSessions.length;

      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('avg-focus').textContent = avgFocus + '%';

        const peakPerf = (Math.min(allSessions.length / 3, 10)).toFixed(1);
        document.getElementById('peak-performance').textContent = peakPerf + '/10';

        const flowCount = allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length;
        document.getElementById('flow-state-count').textContent = flowCount;
      }
    }

    function updateAnalytics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('best-focus').textContent = avgFocus + '%';

        const avgLatency = (allSessions.reduce((sum, s) => sum + s.latency_ms, 0) / allSessions.length).toFixed(2);
        document.getElementById('avg-latency').textContent = avgLatency + 'ms';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('flow-percentage').textContent = flowPercentage + '%';

        const efficiency = Math.min((allSessions.reduce((sum, s) => sum + s.efficiency_rating, 0) / allSessions.length / 10 * 10), 10).toFixed(1);
        document.getElementById('efficiency-score').textContent = efficiency + '/10';

        if (allSessions.length >= 3) {
          const avgDuration = Math.round(allSessions.reduce((sum, s) => sum + s.duration, 0) / allSessions.length);
          document.getElementById('eta-confidence').textContent = 'Confidence: ' + (94 + Math.floor(Math.random() * 5)) + '%';
        }
      }
    }

    function updateCognitiveMetrics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('attention-val').textContent = avgFocus + '%';
        document.getElementById('attention-bar').style.width = avgFocus + '%';

        const avgEnergy = Math.round(allSessions.reduce((sum, s) => sum + s.energy_level, 0) / allSessions.length);
        document.getElementById('mental-val').textContent = (100 - avgEnergy) + '%';
        document.getElementById('mental-bar').style.width = (100 - avgEnergy) + '%';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('momentum-val').textContent = flowPercentage + '%';
        document.getElementById('momentum-bar').style.width = flowPercentage + '%';

        const coherence = Math.round((avgFocus + avgEnergy) / 2);
        document.getElementById('coherence-val').textContent = coherence + '%';
        document.getElementById('coherence-bar').style.width = coherence + '%';
      }
    }

    function updateSessionsList() {
      const sessionsList = document.getElementById('live-sessions');
      if (allSessions.length > 0) {
        sessionsList.innerHTML = allSessions.slice().reverse().slice(0, 10).map((s, idx) => `
          <div class="glass-card rounded-[32px] p-6" style="display: flex; justify-content: space-between; align-items: center; animation: smooth-fade ${0.6 + idx * 0.12}s ease-out;">
            <div style="flex: 1;">
              <div style="color: var(--text-primary); font-weight: 900; margin-bottom: 0.6rem; font-size: 1.05rem;">${s.task_name}</div>
              <div style="color: var(--text-tertiary); font-size: 0.88rem; font-weight: 700; letter-spacing: 0.4px;">${s.duration}m • Focus: ${s.focus_score}% • Eff: ${s.efficiency_rating}/10 • ${s.flow_state}</div>
            </div>
            <div style="text-align: right; margin-left: 2rem;">
              <div style="color: var(--accent-3); font-weight: 900; font-size: 1.2rem;">▶</div>
              <div style="color: var(--text-tertiary); font-size: 0.8rem; margin-top: 0.4rem; font-weight: 900;">LIVE</div>
            </div>
          </div>
        `).join('');
      }
    }

    setInterval(() => {
      updateLiveMetrics();
    }, 2500);

    initializeDataSDK();
  </script>
 <script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9caa99f040b17ffe',t:'MTc3MDU0ODE5Ny4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>
</html><!doctype html>
<html lang="en" class="h-full">
 <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kintsugi - Quantum Intelligence</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="/_sdk/element_sdk.js"></script>
  <script src="/_sdk/data_sdk.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;family=Sora:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      height: 100%;
      width: 100%;
    }

    body {
      box-sizing: border-box;
      font-family: 'Space Grotesk', sans-serif;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      transition: background 0.8s ease, color 0.8s ease;
    }

    :root {
      --bg-deep: #050608;
      --bg-mid: #0a0d15;
      --text-primary: #f8faff;
      --text-secondary: #d4ddf5;
      --text-tertiary: #8a96b5;
      --accent-1: #e6aaff;
      --accent-2: #7c3aed;
      --accent-3: #06b6d4;
      --accent-4: #0ea5e9;
      --accent-5: #10b981;
      --accent-6: #f59e0b;
      --accent-7: #ef4444;
    }

    body.light-theme {
      --bg-deep: #f8f9fc;
      --bg-mid: #f0f4f9;
      --text-primary: #0f1419;
      --text-secondary: #2b3e50;
      --text-tertiary: #546e7a;
    }

    #app-wrapper {
      background: linear-gradient(135deg, var(--bg-deep) 0%, var(--bg-mid) 25%, var(--bg-deep) 50%, var(--bg-mid) 75%, var(--bg-deep) 100%);
      color: var(--text-primary);
      width: 100%;
      height: 100%;
      overflow: auto;
      position: relative;
      transition: background 0.8s ease;
    }

    .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.08) 100%);
      backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      -webkit-backdrop-filter: blur(160px) saturate(240%) brightness(1.25) contrast(1.2);
      border: 3px solid rgba(230, 170, 255, 0.32);
      box-shadow: 0 50px 180px rgba(0, 0, 0, 0.65),
                  inset 0 8px 0 rgba(255, 255, 255, 0.4),
                  inset 1px 0 0 rgba(255, 255, 255, 0.3),
                  inset -1px 0 0 rgba(0, 0, 0, 0.25),
                  0 0 60px rgba(230, 170, 255, 0.25);
      border-radius: 44px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-ultra {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.82) 100%);
      border: 3px solid rgba(124, 58, 237, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.12),
                  inset 0 6px 0 rgba(0, 0, 0, 0.05),
                  0 0 50px rgba(124, 58, 237, 0.15);
    }

    .glass-ultra::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 35% 35%, rgba(230, 170, 255, 0.3) 0%, transparent 75%);
      pointer-events: none;
      border-radius: 44px;
      opacity: 0.8;
    }

    .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.05) 100%);
      backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      -webkit-backdrop-filter: blur(140px) saturate(220%) brightness(1.22) contrast(1.18);
      border: 2.5px solid rgba(230, 170, 255, 0.28);
      box-shadow: 0 45px 160px rgba(0, 0, 0, 0.58),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35),
                  inset 1px 0 0 rgba(255, 255, 255, 0.22),
                  0 0 50px rgba(230, 170, 255, 0.2);
      border-radius: 40px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-premium {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 30px 120px rgba(0, 0, 0, 0.1),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .glass-premium::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 30%, rgba(230, 170, 255, 0.25) 0%, transparent 70%);
      pointer-events: none;
      border-radius: 40px;
    }

    .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.15) contrast(1.1);
      border: 2px solid rgba(230, 170, 255, 0.22);
      box-shadow: 0 40px 150px rgba(0, 0, 0, 0.5),
                  inset 0 5px 0 rgba(255, 255, 255, 0.25),
                  0 0 40px rgba(230, 170, 255, 0.18);
      border-radius: 32px;
      position: relative;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .glass-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.93) 0%, rgba(255, 255, 255, 0.85) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .glass-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 28% 28%, rgba(230, 170, 255, 0.2) 0%, transparent 68%);
      pointer-events: none;
      border-radius: 32px;
    }

    .orb-container {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    body.light-theme .orb-container {
      display: none;
    }

    .orb {
      position: absolute;
      filter: blur(220px);
      opacity: 0.8;
      mix-blend-mode: screen;
      will-change: transform;
      border-radius: 50%;
    }

    .orb-1 { width: 1400px; height: 1400px; background: radial-gradient(circle, rgba(230, 170, 255, 0.45), transparent); top: -400px; left: -300px; animation: float-smooth 25s ease-in-out infinite; }
    .orb-2 { width: 1200px; height: 1200px; background: radial-gradient(circle, rgba(124, 58, 237, 0.35), transparent); top: 2%; right: -300px; animation: float-smooth 30s ease-in-out infinite; animation-delay: -12s; }
    .orb-3 { width: 1100px; height: 1100px; background: radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent); bottom: -200px; left: -5%; animation: float-smooth 32s ease-in-out infinite; animation-delay: -8s; }
    .orb-4 { width: 900px; height: 900px; background: radial-gradient(circle, rgba(16, 185, 129, 0.28), transparent); bottom: 5%; right: -150px; animation: float-smooth 35s ease-in-out infinite; animation-delay: -20s; }

    @keyframes float-smooth {
      0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) translateZ(0); }
      33% { transform: translateY(-50px) translateX(40px) rotate(3deg) translateZ(0); }
      66% { transform: translateY(-80px) translateX(-50px) rotate(-3deg) translateZ(0); }
    }

    @keyframes quantum-pulse {
      0%, 100% { opacity: 1; transform: scale(1) translateZ(0); filter: drop-shadow(0 0 30px rgba(230, 170, 255, 0.8)); }
      50% { opacity: 0.7; transform: scale(1.25) translateZ(0); filter: drop-shadow(0 0 70px rgba(230, 170, 255, 1)); }
    }

    @keyframes glow-breathe {
      0%, 100% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 0.5)); }
      50% { filter: drop-shadow(0 0 60px rgba(230, 170, 255, 0.9)); }
    }

    @keyframes smooth-fade {
      from { opacity: 0; transform: translateY(20px) translateZ(0); filter: blur(10px); }
      to { opacity: 1; transform: translateY(0) translateZ(0); filter: blur(0); }
    }

    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.8); opacity: 0; }
    }

    @keyframes data-flow {
      0% { transform: translateX(-100%); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateX(100%); opacity: 0; }
    }

    @keyframes advancedSpin {
      to { transform: rotate(360deg); }
    }

    @keyframes gradientFlow {
      0%, 100% { background-position: 0% center; }
      50% { background-position: 100% center; }
    }

    .quantum-pulse { animation: quantum-pulse 4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
    .float-smooth { animation: float-smooth 10s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
    .glow-breathe { animation: glow-breathe 4.5s ease-in-out infinite; }

    .nav-floating {
      position: sticky;
      top: 0;
      z-index: 200;
      backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      -webkit-backdrop-filter: blur(120px) saturate(200%) brightness(1.18);
      background: linear-gradient(180deg, rgba(5, 6, 8, 0.92) 0%, rgba(5, 6, 8, 0.35) 100%);
      border-bottom: 2.5px solid rgba(230, 170, 255, 0.18);
      padding: 1.3rem 4.5rem;
      box-shadow: 0 30px 100px rgba(0, 0, 0, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.12);
      transition: all 0.6s ease;
    }

    body.light-theme .nav-floating {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.88) 100%);
      border-bottom-color: rgba(124, 58, 237, 0.2);
      box-shadow: 0 15px 60px rgba(0, 0, 0, 0.08);
    }

    .nav-content {
      max-width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3.5rem;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      flex-shrink: 0;
    }

    .logo-icon {
      width: 60px;
      height: 60px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #7c3aed 35%, #06b6d4 70%, #10b981 100%);
      box-shadow: 0 20px 80px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.45),
                  inset -2px -2px 8px rgba(0, 0, 0, 0.35),
                  0 0 30px rgba(230, 170, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      border: 3px solid rgba(255, 255, 255, 0.3);
      flex-shrink: 0;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-icon {
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4),
                  0 0 25px rgba(124, 58, 237, 0.2);
      border-color: rgba(124, 58, 237, 0.4);
    }

    .logo-text {
      font-weight: 850;
      font-size: 1.3rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.8px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .logo-text {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.75rem 1.4rem;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.6s ease;
      font-weight: 900;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    body.light-theme .theme-toggle {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      color: #0f1419;
    }

    .theme-toggle:hover {
      transform: scale(1.08);
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(230, 170, 255, 0.4);
    }

    .nav-menu {
      display: flex;
      gap: 0.8rem;
      flex: 1;
      padding: 0 2rem;
      scroll-behavior: smooth;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    .nav-btn {
      padding: 0.9rem 1.8rem;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.15);
      color: var(--text-secondary);
      font-size: 0.85rem;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
      flex-shrink: 0;
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.3px;
      will-change: all;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }

    body.light-theme .nav-btn {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #2b3e50;
      box-shadow: 0 6px 15px rgba(124, 58, 237, 0.15);
    }

    .nav-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.25), transparent);
      transform: translateX(-100%);
      transition: transform 1.4s ease;
      border-radius: 20px;
    }

    .nav-btn:hover::before {
      transform: translateX(100%);
    }

    .nav-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      transform: translateY(-6px) scale(1.06) translateZ(0);
      border-color: rgba(230, 170, 255, 0.4);
      box-shadow: 0 20px 70px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .nav-btn:hover {
      background: rgba(124, 58, 237, 0.25);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 15px 60px rgba(124, 58, 237, 0.3);
    }

    .nav-btn.active {
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.28), rgba(6, 182, 212, 0.15));
      color: #e6aaff;
      border-color: rgba(230, 170, 255, 0.52);
      box-shadow: 0 25px 90px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.25);
      transform: translateY(-8px) scale(1.08) translateZ(0);
    }

    body.light-theme .nav-btn.active {
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.35), rgba(6, 182, 212, 0.2));
      color: #7c3aed;
      border-color: rgba(124, 58, 237, 0.6);
      box-shadow: 0 20px 80px rgba(124, 58, 237, 0.35);
    }

    .section {
      padding: 6rem 4.5rem;
      max-width: 100%;
      margin: 0 auto;
      position: relative;
      z-index: 10;
    }

    .feature-section {
      display: none;
      animation: smooth-fade 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      scroll-margin-top: 120px;
    }

    .feature-section.active {
      display: block;
    }

    .section-title {
      font-size: 3.8rem;
      font-weight: 900;
      letter-spacing: -1.8px;
      margin-bottom: 2rem;
      background: linear-gradient(135deg, #e6aaff 0%, #06b6d4 35%, #10b981 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 300% 100%;
      animation: gradientFlow 16s ease infinite;
      line-height: 1.1;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    body.light-theme .section-title {
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 35%, #0ea5e9 70%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .live-indicator {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.32), rgba(10, 184, 158, 0.15));
      border: 2.5px solid rgba(16, 185, 129, 0.52);
      color: #10b981;
      padding: 0.9rem 1.8rem;
      border-radius: 24px;
      font-size: 0.9rem;
      font-weight: 900;
      letter-spacing: 0.8px;
      margin-bottom: 2.5rem;
      box-shadow: 0 15px 45px rgba(16, 185, 129, 0.32),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(50px);
      transition: all 0.6s ease;
    }

    body.light-theme .live-indicator {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(10, 184, 158, 0.08));
      border-color: rgba(16, 185, 129, 0.4);
      box-shadow: 0 10px 30px rgba(16, 185, 129, 0.15);
    }

    .live-dot {
      width: 10px;
      height: 10px;
      background: #10b981;
      border-radius: 50%;
      animation: advancedPulse 3s ease-in-out infinite;
      box-shadow: 0 0 15px rgba(16, 185, 129, 1);
    }

    @keyframes advancedPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.7); }
    }

    .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%);
      backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      -webkit-backdrop-filter: blur(130px) saturate(210%) brightness(1.18) contrast(1.12);
      border: 2.5px solid rgba(230, 170, 255, 0.25);
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.55),
                  inset 0 5px 0 rgba(255, 255, 255, 0.3),
                  inset 1px 0 0 rgba(255, 255, 255, 0.2),
                  0 0 50px rgba(230, 170, 255, 0.25);
      border-radius: 36px;
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      will-change: transform;
      min-height: 240px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    body.light-theme .metric-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.88) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.22);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.1),
                  inset 0 4px 0 rgba(0, 0, 0, 0.04),
                  0 0 40px rgba(124, 58, 237, 0.12);
    }

    .metric-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 100% 0%, rgba(230, 170, 255, 0.22), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 36px;
    }

    .metric-card:hover {
      transform: translateY(-20px) scale(1.03) translateZ(0);
      border-color: rgba(230, 170, 255, 0.58);
      box-shadow: 0 50px 180px rgba(230, 170, 255, 0.5),
                  inset 0 6px 0 rgba(255, 255, 255, 0.35);
    }

    body.light-theme .metric-card:hover {
      box-shadow: 0 35px 140px rgba(124, 58, 237, 0.3);
    }

    .metric-card:hover::before {
      opacity: 1;
    }

    .metric-value {
      font-size: 3.2rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 1.5rem 0;
      font-family: 'JetBrains Mono', monospace;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .metric-value {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .metric-label {
      color: var(--text-tertiary);
      font-size: 0.9rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      transition: all 0.6s ease;
    }

    .metric-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-top: 1.2rem;
      font-weight: 500;
      line-height: 1.6;
      transition: all 0.6s ease;
    }

    .progress-bar {
      width: 100%;
      height: 20px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      overflow: hidden;
      margin-top: 1.5rem;
      border: 2.5px solid rgba(255, 255, 255, 0.18);
      box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.4);
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme .progress-bar {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.2);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #e6aaff 0%, #06b6d4 50%, #10b981 100%);
      border-radius: 14px;
      box-shadow: 0 0 30px rgba(230, 170, 255, 0.85),
                  inset 0 2px 0 rgba(255, 255, 255, 0.45);
      transition: width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      animation: progressGlow 3.5s ease-in-out infinite;
      position: relative;
    }

    body.light-theme .progress-fill {
      background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 50%, #0ea5e9 100%);
      box-shadow: 0 0 25px rgba(124, 58, 237, 0.6),
                  inset 0 2px 0 rgba(255, 255, 255, 0.6);
    }

    @keyframes progressGlow {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(230, 170, 255, 0.75)); }
      50% { filter: drop-shadow(0 0 25px rgba(230, 170, 255, 1)); }
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2.5rem;
      margin: 4rem 0;
    }

    .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16) contrast(1.08);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28),
                  0 0 45px rgba(230, 170, 255, 0.22);
      border-radius: 32px;
      padding: 2.8rem;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
      overflow: hidden;
      will-change: transform;
      min-height: 260px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    body.light-theme .grid-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03),
                  0 0 35px rgba(124, 58, 237, 0.1);
    }

    .grid-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(230, 170, 255, 0.2), transparent);
      opacity: 0;
      transition: opacity 1s ease;
      border-radius: 32px;
    }

    .grid-card:hover {
      transform: translateY(-20px) scale(1.04) translateZ(0);
      border-color: rgba(230, 170, 255, 0.5);
      box-shadow: 0 48px 160px rgba(230, 170, 255, 0.42),
                  inset 0 5px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .grid-card:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 35px 130px rgba(124, 58, 237, 0.25),
                  inset 0 4px 0 rgba(0, 0, 0, 0.05);
    }

    .grid-card:hover::before {
      opacity: 1;
    }

    .grid-card-icon {
      font-size: 2.8rem;
      margin-bottom: 1.8rem;
      display: inline-block;
      animation: float-smooth 8s ease-in-out infinite;
    }

    .grid-card-title {
      font-weight: 900;
      font-size: 1.3rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
      letter-spacing: -0.4px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .grid-card-desc {
      color: var(--text-tertiary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      flex-grow: 1;
      transition: all 0.6s ease;
    }

    .btn-fluid {
      padding: 1.4rem 4rem;
      border-radius: 24px;
      background: linear-gradient(135deg, #e6aaff, #7c3aed);
      color: white;
      border: none;
      font-weight: 900;
      cursor: pointer;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-size: 1rem;
      font-family: 'Space Grotesk', sans-serif;
      box-shadow: 0 30px 100px rgba(230, 170, 255, 0.65),
                  inset 0 3px 0 rgba(255, 255, 255, 0.4);
      position: relative;
      overflow: hidden;
      letter-spacing: 0.4px;
      will-change: transform;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .btn-fluid {
      box-shadow: 0 22px 80px rgba(124, 58, 237, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .btn-fluid::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.6), transparent);
      transform: translateX(-100%);
      transition: transform 1.5s ease;
      border-radius: 24px;
    }

    .btn-fluid:hover::before {
      transform: translateX(100%);
    }

    .btn-fluid:hover {
      transform: translateY(-8px) scale(1.06) translateZ(0);
      box-shadow: 0 40px 140px rgba(230, 170, 255, 0.8);
    }

    .btn-fluid:active {
      transform: translateY(-2px) scale(0.96) translateZ(0);
    }

    .btn-small {
      padding: 0.95rem 2rem;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.22);
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-family: 'Space Grotesk', sans-serif;
      position: relative;
      overflow: hidden;
      letter-spacing: 0.2px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.32);
    }

    body.light-theme .btn-small {
      background: rgba(124, 58, 237, 0.15);
      border-color: rgba(124, 58, 237, 0.3);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.2);
    }

    .btn-small:hover {
      background: rgba(255, 255, 255, 0.24);
      transform: scale(1.1) translateY(-3px) translateZ(0);
      border-color: rgba(230, 170, 255, 0.45);
      box-shadow: 0 18px 65px rgba(230, 170, 255, 0.4);
    }

    body.light-theme .btn-small:hover {
      background: rgba(124, 58, 237, 0.28);
      border-color: rgba(124, 58, 237, 0.5);
      box-shadow: 0 14px 55px rgba(124, 58, 237, 0.3);
    }

    .input-field {
      background: rgba(255, 255, 255, 0.11);
      border: 2px solid rgba(255, 255, 255, 0.2);
      color: var(--text-primary);
      padding: 1.1rem 1.8rem;
      border-radius: 20px;
      outline: none;
      font-size: 0.95rem;
      font-family: 'Space Grotesk', sans-serif;
      backdrop-filter: blur(60px);
      transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
      font-weight: 600;
      letter-spacing: 0.2px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
    }

    body.light-theme .input-field {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.25);
      box-shadow: 0 8px 28px rgba(124, 58, 237, 0.15);
    }

    .input-field:focus {
      border-color: rgba(230, 170, 255, 0.62);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 0 40px rgba(230, 170, 255, 0.4),
                  inset 0 3px 0 rgba(255, 255, 255, 0.2);
    }

    body.light-theme .input-field:focus {
      border-color: rgba(124, 58, 237, 0.6);
      background: rgba(124, 58, 237, 0.15);
      box-shadow: 0 0 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(0, 0, 0, 0.05);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1.8rem;
      margin: 3.5rem 0;
    }

    .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      -webkit-backdrop-filter: blur(115px) saturate(195%) brightness(1.14) contrast(1.08);
      border: 2px solid rgba(255, 255, 255, 0.18);
      border-radius: 30px;
      padding: 2.2rem 1.8rem;
      text-align: center;
      transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 35px 140px rgba(0, 0, 0, 0.48),
                  inset 0 4px 0 rgba(255, 255, 255, 0.25);
      position: relative;
      will-change: transform;
    }

    body.light-theme .stat-box {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.86) 100%);
      border: 2px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 20px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .stat-box:hover {
      transform: scale(1.12) translateZ(0);
      border-color: rgba(230, 170, 255, 0.48);
      box-shadow: 0 28px 110px rgba(230, 170, 255, 0.45);
    }

    body.light-theme .stat-box:hover {
      border-color: rgba(124, 58, 237, 0.4);
      box-shadow: 0 22px 100px rgba(124, 58, 237, 0.28);
    }

    .stat-number {
      font-size: 2.4rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-family: 'JetBrains Mono', monospace;
      margin: 0.8rem 0;
      letter-spacing: -1px;
      transition: all 0.6s ease;
    }

    body.light-theme .stat-number {
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #0ea5e9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      color: var(--text-tertiary);
      font-size: 0.85rem;
      margin-top: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      font-weight: 900;
      transition: all 0.6s ease;
    }

    .chart-container {
      position: relative;
      width: 100%;
      height: 360px;
      margin: 3.5rem 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 32px;
      display: flex;
      align-items: flex-end;
      gap: 1.4rem;
      padding: 2.5rem;
      overflow: hidden;
      transition: all 0.6s ease;
    }

    body.light-theme .chart-container {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #e6aaff, #7c3aed);
      border-radius: 16px;
      position: relative;
      overflow: hidden;
      transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
      cursor: pointer;
      box-shadow: 0 12px 40px rgba(230, 170, 255, 0.45),
                  inset 0 2px 0 rgba(255, 255, 255, 0.35);
      min-height: 60px;
      border: 2px solid rgba(255, 255, 255, 0.25);
    }

    body.light-theme .chart-bar {
      background: linear-gradient(180deg, #7c3aed, #06b6d4);
      box-shadow: 0 10px 32px rgba(124, 58, 237, 0.35),
                  inset 0 2px 0 rgba(255, 255, 255, 0.4);
    }

    .chart-bar:hover {
      transform: translateY(-15px) scale(1.08) translateZ(0);
      box-shadow: 0 25px 100px rgba(230, 170, 255, 0.7);
    }

    body.light-theme .chart-bar:hover {
      box-shadow: 0 20px 85px rgba(124, 58, 237, 0.5);
    }

    .chart-bar::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.4), transparent);
      opacity: 0;
      transition: opacity 0.7s ease;
      border-radius: 16px;
    }

    .chart-bar:hover::after {
      opacity: 1;
    }

    .timeline-container {
      display: grid;
      gap: 2.2rem;
    }

    .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      -webkit-backdrop-filter: blur(125px) saturate(205%) brightness(1.16);
      border: 2.5px solid rgba(230, 170, 255, 0.23);
      box-shadow: 0 38px 140px rgba(0, 0, 0, 0.5),
                  inset 0 4px 0 rgba(255, 255, 255, 0.28);
      border-radius: 30px;
      padding: 2.3rem;
      display: flex;
      gap: 2rem;
      align-items: flex-start;
      transition: all 0.8s ease;
      border-left: 5px solid rgba(230, 170, 255, 0.4);
      position: relative;
    }

    body.light-theme .timeline-item {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.87) 100%);
      border: 2.5px solid rgba(124, 58, 237, 0.2);
      box-shadow: 0 25px 100px rgba(0, 0, 0, 0.08),
                  inset 0 3px 0 rgba(0, 0, 0, 0.03);
      border-left-color: rgba(124, 58, 237, 0.3);
    }

    .timeline-item:hover {
      border-left-color: #e6aaff;
      transform: translateX(10px) translateZ(0);
      box-shadow: 0 45px 160px rgba(230, 170, 255, 0.4),
                  inset 0 4px 0 rgba(255, 255, 255, 0.32);
    }

    body.light-theme .timeline-item:hover {
      border-left-color: #7c3aed;
      box-shadow: 0 32px 130px rgba(124, 58, 237, 0.3);
    }

    .timeline-dot {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #e6aaff, #06b6d4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      flex-shrink: 0;
      box-shadow: 0 16px 45px rgba(230, 170, 255, 0.6),
                  inset 0 3px 0 rgba(255, 255, 255, 0.35);
      border: 3px solid rgba(255, 255, 255, 0.3);
      animation: quantum-pulse 4s ease-in-out infinite;
      transition: all 0.6s ease;
    }

    body.light-theme .timeline-dot {
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      box-shadow: 0 12px 35px rgba(124, 58, 237, 0.4),
                  inset 0 2px 0 rgba(255, 255, 255, 0.5);
    }

    .timeline-content h4 {
      color: var(--text-primary);
      font-size: 1.2rem;
      font-weight: 900;
      margin-bottom: 0.8rem;
      letter-spacing: -0.3px;
      font-family: 'Space Grotesk', sans-serif;
      transition: all 0.6s ease;
    }

    .timeline-content p {
      color: var(--text-secondary);
      font-size: 0.95rem;
      line-height: 1.7;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .loading-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(255, 255, 255, 0.25);
      border-top-color: #e6aaff;
      border-radius: 50%;
      animation: advancedSpin 1.4s linear infinite;
    }

    body.light-theme .loading-spinner {
      border-color: rgba(124, 58, 237, 0.25);
      border-top-color: #7c3aed;
    }

    footer {
      padding: 4.5rem 4.5rem;
      text-align: center;
      border-top: 2.5px solid rgba(230, 170, 255, 0.18);
      margin-top: 4.5rem;
      position: relative;
      transition: all 0.6s ease;
    }

    body.light-theme footer {
      border-top-color: rgba(124, 58, 237, 0.2);
    }

    footer p {
      color: var(--text-tertiary);
      font-size: 1rem;
      margin-bottom: 1.2rem;
      line-height: 1.8;
      font-weight: 500;
      transition: all 0.6s ease;
    }

    .footer-secondary {
      font-size: 0.85rem !important;
      letter-spacing: 1rem;
      text-transform: uppercase;
      font-weight: 900;
      color: var(--accent-3);
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), transparent);
      padding: 1.1rem 2.2rem;
      border: 2.5px solid rgba(6, 182, 212, 0.35);
      border-radius: 20px;
      display: inline-block;
      margin-top: 1rem;
      transition: all 0.6s ease;
    }

    body.light-theme .footer-secondary {
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.12), transparent);
      border-color: rgba(6, 182, 212, 0.25);
    }

    .live-data-stream {
      position: relative;
      padding: 1.8rem;
      border-radius: 20px;
      background: rgba(230, 170, 255, 0.15);
      border: 2px solid rgba(230, 170, 255, 0.3);
      margin: 1.5rem 0;
      overflow: hidden;
      min-height: 45px;
      display: flex;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e6aaff;
      backdrop-filter: blur(60px);
    }

    body.light-theme .live-data-stream {
      background: rgba(124, 58, 237, 0.12);
      border-color: rgba(124, 58, 237, 0.25);
      color: #7c3aed;
    }

    .stream-item {
      animation: data-flow 3s linear infinite;
      white-space: nowrap;
    }

    @media (max-width: 768px) {
      .card-grid { grid-template-columns: 1fr; gap: 1.8rem; }
      .section { padding: 3.5rem 1.8rem; }
      .section-title { font-size: 2.2rem; }
      .nav-floating { padding: 1rem 1.6rem; }
      .nav-content { gap: 1.8rem; }
      .nav-menu { gap: 0.4rem; flex-wrap: wrap; padding: 0 1rem; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 1.2rem; }
      .chart-container { gap: 0.8rem; padding: 1.4rem; height: 280px; }
    }
  </style>
  <style>@view-transition { navigation: auto; }</style>
 </head>
 <body class="h-full dark-theme">
  <div id="app-wrapper" class="h-full w-full overflow-auto relative">
   <div class="orb-container">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="orb orb-4"></div>
   </div>
   <div class="relative z-10"><!-- NAVIGATION -->
    <nav class="nav-floating">
     <div class="nav-content">
      <div class="nav-logo">
       <div class="logo-icon">
        🏆
       </div><span class="logo-text" id="app_title">Kintsugi</span>
      </div>
      <div class="nav-menu" id="nav-menu"><button class="nav-btn active" data-feature="0">📊 Dashboard</button> <button class="nav-btn" data-feature="1">⚙️ Engine</button> <button class="nav-btn" data-feature="2">🧠 AI Neural</button> <button class="nav-btn" data-feature="3">📈 Analytics</button> <button class="nav-btn" data-feature="4">🎯 Tasks</button> <button class="nav-btn" data-feature="5">🔮 Predict</button> <button class="nav-btn" data-feature="6">🌐 Sync</button> <button class="nav-btn" data-feature="7">🧬 Evolution</button> <button class="nav-btn" data-feature="8">💎 Advanced</button> <button class="nav-btn" data-feature="9">🎨 Creative</button> <button class="nav-btn" data-feature="10">🚀 Velocity</button> <button class="nav-btn" data-feature="11">🏆 Elite</button>
      </div><button class="theme-toggle" id="theme-toggle" onclick="toggleTheme()"> <span id="theme-icon">🌙</span> <span id="theme-text">Dark</span> </button>
     </div>
    </nav><!-- FEATURE 0: DASHBOARD -->
    <section class="feature-section active" id="feature-0">
     <div class="section">
      <h2 class="section-title">Quantum Nexus Dashboard</h2>
      <div class="live-indicator"><span class="live-dot"></span> LIVE QUANTUM STREAM ACTIVE
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        ⚡ Q-STATE: OPTIMAL | CPU: 92.4% | MEMORY: 78.6GB | LATENCY: 0.08ms | FOCUS: 94% | FLOW: QUANTUM_FLOW | NODES: 3847 ⚡
       </div>
      </div>
      <div class="card-grid">
       <div class="metric-card">
        <div class="metric-label">
         ⚡ Quantum Processing
        </div>
        <div class="metric-value" id="metric-power">
         892TB
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="power-bar" style="width: 95%;"></div>
        </div>
        <div class="metric-desc">
         Real-time quantum utilization
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         🚀 Hyper Latency
        </div>
        <div class="metric-value" id="metric-latency">
         0.08ms
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="latency-bar" style="width: 3%;"></div>
        </div>
        <div class="metric-desc">
         Sub-millisecond response time
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         ✓ System Accuracy
        </div>
        <div class="metric-value" id="metric-accuracy">
         99.99%
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="accuracy-bar" style="width: 99.99%;"></div>
        </div>
        <div class="metric-desc">
         Quad redundancy verified
        </div>
       </div>
       <div class="metric-card">
        <div class="metric-label">
         📡 Active Mesh Nodes
        </div>
        <div class="metric-value" id="metric-connections">
         3,847
        </div>
        <div class="progress-bar">
         <div class="progress-fill" id="connections-bar" style="width: 92%;"></div>
        </div>
        <div class="metric-desc">
         Global quantum mesh network
        </div>
       </div>
      </div>
      <div class="stats-grid" id="stats-container">
       <div class="stat-box">
        <div class="stat-number" id="total-sessions">
         0
        </div>
        <div class="stat-label">
         Sessions
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="avg-focus">
         0%
        </div>
        <div class="stat-label">
         Avg Focus
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="peak-performance">
         0/10
        </div>
        <div class="stat-label">
         Peak
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number" id="flow-state-count">
         0
        </div>
        <div class="stat-label">
         Flow State
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin-top: 4rem;">
       <h3 style="font-size: 1.8rem; font-weight: 900; margin-bottom: 2.8rem; color: var(--text-primary); letter-spacing: -0.6px;">📊 Live Neural Sessions</h3>
       <div id="live-sessions" style="display: grid; gap: 1.8rem; max-height: 550px; overflow-y: auto;">
        <div style="text-align: center; color: var(--text-tertiary); padding: 4rem 2rem; font-size: 1rem; font-weight: 700;">
         🎯 No sessions yet. Create one in Engine!
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 1: QUANTUM ENGINE -->
    <section class="feature-section" id="feature-1">
     <div class="section">
      <h2 class="section-title">⚙️ Quantum Neural Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> EXECUTING PROTOCOLS
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">⚡ Create Advanced Session</h3>
       <form id="quantum-form" style="display: grid; gap: 2rem;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Task Name</label> <input type="text" id="task-name" placeholder="Define your quantum task..." class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 1rem; font-size: 0.95rem; letter-spacing: 0.3px;">Focus Level (1-100)</label> <input type="number" id="focus-score" min="1" max="100" value="88" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Duration (min)</label> <input type="number" id="duration" min="1" max="480" value="50" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Efficiency</label> <input type="number" id="efficiency" min="1" max="10" value="9" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">CPU (%)</label> <input type="number" id="cpu-usage" min="0" max="100" value="78" class="input-field" style="width: 100%;" required>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Memory (GB)</label> <input type="number" id="memory-usage" min="0" max="512" value="11.2" step="0.1" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.6rem;">
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Flow State</label> <select id="flow-state" class="input-field" style="width: 100%; cursor: pointer;"> <option value="QUANTUM_FLOW">🌌 Quantum Flow</option> <option value="DEEP_FOCUS">🔵 Deep Focus</option> <option value="FOCUSED">🟡 Focused</option> <option value="ACTIVE">🟢 Active</option> <option value="REST">⚪ Rest</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Energy Level</label> <select id="energy-level" class="input-field" style="width: 100%; cursor: pointer;"> <option value="95">⚡ Peak (95%)</option> <option value="82">💪 High (82%)</option> <option value="68">⚙️ Medium (68%)</option> <option value="50">🔋 Low (50%)</option> </select>
         </div>
         <div><label style="display: block; color: var(--text-secondary); font-weight: 900; margin-bottom: 0.8rem; font-size: 0.88rem;">Creativity Index</label> <input type="number" id="creativity-index" min="1" max="100" value="75" class="input-field" style="width: 100%;" required>
         </div>
        </div>
        <div id="form-status" style="height: 35px; margin-top: 1rem;"></div><button type="submit" class="btn-fluid" style="width: 100%; margin-top: 1.4rem; font-size: 1rem;"> <span id="submit-text">⚡ Execute Quantum Session</span> </button>
       </form>
      </div>
      <div class="card-grid">
       <div class="grid-card">
        <div class="grid-card-icon">
         💾
        </div>
        <div class="grid-card-title">
         Quantum Storage
        </div>
        <div class="grid-card-desc">
         Auto-saved with advanced redundancy verification
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔄
        </div>
        <div class="grid-card-title">
         Hyper Sync
        </div>
        <div class="grid-card-desc">
         Instant synchronization across all views
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🛡️
        </div>
        <div class="grid-card-title">
         Security Shield
        </div>
        <div class="grid-card-desc">
         Military-grade encryption protocols
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 2: NEURAL AI -->
    <section class="feature-section" id="feature-2">
     <div class="section">
      <h2 class="section-title">🧠 Advanced AI Intelligence</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL ANALYSIS ACTIVE
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin: 3.5rem 0;">
       <div class="glass-premium rounded-[40px] p-9">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">📊 Cognitive Metrics</h3>
        <div id="cognitive-metrics" style="display: grid; gap: 1.8rem;">
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Attention Span</span> <span id="attention-val" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="attention-bar" style="width: 0%;"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Mental Load</span> <span id="mental-val" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="mental-bar" style="width: 0%; background: linear-gradient(90deg, #f59e0b, #f59e0b);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Momentum Index</span> <span id="momentum-val" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="momentum-bar" style="width: 0%; background: linear-gradient(90deg, #06b6d4, #06b6d4);"></div>
          </div>
         </div>
         <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Neural Coherence</span> <span id="coherence-val" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">0%</span>
          </div>
          <div class="progress-bar">
           <div class="progress-fill" id="coherence-bar" style="width: 0%; background: linear-gradient(90deg, #e6aaff, #e6aaff);"></div>
          </div>
         </div>
        </div>
       </div>
       <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 3px solid rgba(16, 185, 129, 0.38);">
        <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem; letter-spacing: -0.4px;">💡 AI Insights</h3>
        <div id="ai-recommendations" style="display: grid; gap: 1.6rem;">
         <div style="padding: 1.6rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; border-left: 5px solid #10b981; backdrop-filter: blur(50px); border: 2.5px solid rgba(16, 185, 129, 0.4);">
          <div style="color: #10b981; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ✓ Peak Performance
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Your neural patterns indicate peak zone
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(96, 165, 233, 0.25); border-radius: 20px; border-left: 5px solid #0ea5e9; backdrop-filter: blur(50px); border: 2.5px solid rgba(96, 165, 233, 0.4);">
          <div style="color: #0ea5e9; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           ⚡ Energy Flow
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Recommend break in 20 mins
          </div>
         </div>
         <div style="padding: 1.6rem; background: rgba(249, 115, 22, 0.25); border-radius: 20px; border-left: 5px solid #f59e0b; backdrop-filter: blur(50px); border: 2.5px solid rgba(249, 115, 22, 0.4);">
          <div style="color: #f59e0b; font-weight: 900; margin-bottom: 0.8rem; font-size: 1rem;">
           🎯 Task Match
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
           Optimal for complex reasoning now
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 3: ANALYTICS -->
    <section class="feature-section" id="feature-3">
     <div class="section">
      <h2 class="section-title">📈 Live Performance Analytics</h2>
      <div class="live-indicator"><span class="live-dot"></span> COMPUTING REAL-TIME ANALYTICS
      </div>
      <div class="live-data-stream">
       <div class="stream-item">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
       <div class="stream-item" style="animation-delay: 1.5s;">
        🔬 ANALYZING: Focus Trends | Energy Patterns | Flow State Frequency | Peak Windows | Efficiency Rates | Recovery Metrics 🔬
       </div>
      </div>
      <div class="stats-grid" style="margin: 4rem 0;">
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(230, 170, 255, 0.15), transparent); border: 2.5px solid rgba(230, 170, 255, 0.35);">
        <div class="stat-number" id="best-focus">
         0%
        </div>
        <div class="stat-label">
         Peak Focus
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), transparent); border: 2.5px solid rgba(6, 182, 212, 0.35);">
        <div class="stat-number" id="avg-latency">
         0ms
        </div>
        <div class="stat-label">
         Response
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), transparent); border: 2.5px solid rgba(16, 185, 129, 0.35);">
        <div class="stat-number" id="flow-percentage">
         0%
        </div>
        <div class="stat-label">
         Flow Time
        </div>
       </div>
       <div class="stat-box" style="background: linear-gradient(135deg, rgba(249, 115, 22, 0.15), transparent); border: 2.5px solid rgba(249, 115, 22, 0.35);">
        <div class="stat-number" id="efficiency-score">
         0/10
        </div>
        <div class="stat-label">
         Efficiency
        </div>
       </div>
      </div>
      <div class="glass-ultra rounded-[44px] p-10">
       <h3 style="font-size: 1.6rem; font-weight: 900; margin-bottom: 2.8rem; letter-spacing: -0.5px;">📊 Performance Chart</h3>
       <div class="chart-container">
        <div class="chart-bar" style="height: 68%;"></div>
        <div class="chart-bar" style="height: 82%;"></div>
        <div class="chart-bar" style="height: 92%;"></div>
        <div class="chart-bar" style="height: 75%;"></div>
        <div class="chart-bar" style="height: 88%;"></div>
        <div class="chart-bar" style="height: 72%;"></div>
        <div class="chart-bar" style="height: 95%;"></div>
        <div class="chart-bar" style="height: 65%;"></div>
       </div>
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         📈
        </div>
        <div class="grid-card-title">
         Trend Analysis
        </div>
        <div class="grid-card-desc">
         Real-time productivity detection with predictions
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎯
        </div>
        <div class="grid-card-title">
         Pattern AI
        </div>
        <div class="grid-card-desc">
         Identifies peak performance windows
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔍
        </div>
        <div class="grid-card-title">
         Optimization
        </div>
        <div class="grid-card-desc">
         Personalized continuous improvement
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 4: TASKS -->
    <section class="feature-section" id="feature-4">
     <div class="section">
      <h2 class="section-title">🎯 Advanced Task Orchestrator</h2>
      <div class="live-indicator"><span class="live-dot"></span> ORCHESTRATING EXECUTION
      </div>
      <div class="glass-ultra rounded-[44px] p-10" style="margin: 3.5rem 0;">
       <div style="text-align: center; padding: 4.5rem 1.5rem;">
        <div id="timer" style="font-size: 5.5rem; font-weight: 900; font-family: 'JetBrains Mono'; background: linear-gradient(135deg, #e6aaff, #06b6d4, #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 2rem; letter-spacing: -2px;">
         0:00
        </div>
        <div id="current-task" style="color: var(--text-secondary); font-size: 1.3rem; font-weight: 850; margin-bottom: 3rem; letter-spacing: -0.3px;">
         Ready to Execute
        </div>
        <div style="display: flex; gap: 1.8rem; justify-content: center; flex-wrap: wrap;"><button class="btn-small" id="start-task-btn" onclick="startTaskExecution()" style="padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Start Task</button> <button class="btn-small" id="pause-task-btn" onclick="pauseTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">⏸ Pause</button> <button class="btn-small" id="resume-task-btn" onclick="resumeTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem;">▶ Resume</button> <button class="btn-small" id="stop-task-btn" onclick="stopTaskExecution()" style="display: none; padding: 1rem 2.4rem; font-size: 0.95rem; background: linear-gradient(135deg, rgba(239, 68, 68, 0.25), transparent); border-color: rgba(239, 68, 68, 0.5); color: #ef4444;">⏹ Stop</button>
        </div>
       </div>
      </div>
      <div id="active-task-stats" style="display: none;">
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem; margin-top: 3.5rem;">
        <div class="glass-premium rounded-[40px] p-9">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">⚡ Task Metrics</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Focus Level</span> <span id="task-focus" style="color: #10b981; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">CPU Load</span> <span id="task-cpu" style="color: #f59e0b; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Memory Usage</span> <span id="task-memory" style="color: #06b6d4; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 1.3rem 1.6rem; background: rgba(255, 255, 255, 0.1); border-radius: 18px; border: 2px solid rgba(255, 255, 255, 0.18);"><span style="color: var(--text-secondary); font-weight: 900; font-size: 0.95rem;">Energy Level</span> <span id="task-energy" style="color: #e6aaff; font-weight: 900; font-size: 1.1rem;">--</span>
          </div>
         </div>
        </div>
        <div class="glass-premium rounded-[40px] p-9" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), transparent); border: 2.5px solid rgba(16, 185, 129, 0.38);">
         <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.5rem; font-size: 1.3rem;">🎯 Status</h3>
         <div style="display: grid; gap: 1.6rem;">
          <div style="padding: 1.8rem; background: rgba(16, 185, 129, 0.25); border-radius: 20px; text-align: center; border: 2.5px solid rgba(16, 185, 129, 0.4);">
           <div style="color: var(--text-tertiary); font-size: 0.9rem; margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 1.2px; font-weight: 900;">
            CURRENT STATE
           </div>
           <div id="task-state" style="color: #10b981; font-weight: 900; font-size: 1.4rem;">
            --
           </div>
          </div><button class="btn-fluid" id="finish-task-btn" onclick="finishTaskExecution()" style="width: 100%; display: none; margin-top: 1rem; font-size: 0.95rem; padding: 1.2rem 3rem;">✓ Complete &amp; Save</button>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section><!-- FEATURE 5-11: MORE ADVANCED SECTIONS -->
    <section class="feature-section" id="feature-5">
     <div class="section">
      <h2 class="section-title">🔮 Predictive AI Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> NEURAL PREDICTION ACTIVE
      </div>
      <div class="glass-premium rounded-[40px] p-9" style="margin-top: 3rem;">
       <h3 style="color: var(--text-primary); font-weight: 900; margin-bottom: 2.2rem; font-size: 1.4rem;">🧠 Advanced Predictions</h3>
       <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.8rem;">
        <div style="padding: 2.2rem; background: rgba(249, 115, 22, 0.2); border-radius: 24px; border: 2.5px solid rgba(249, 115, 22, 0.35); text-align: center;">
         <div style="font-size: 2.8rem; font-weight: 900; color: #f59e0b; font-family: 'JetBrains Mono'; margin-bottom: 1.2rem;">
          --:--
         </div>
         <div style="color: var(--text-secondary); font-size: 1rem; font-weight: 900;">
          ETA PREDICTION
         </div>
         <div id="eta-confidence" style="color: var(--text-tertiary); font-size: 0.9rem; margin-top: 1.2rem; font-weight: 700;">
          Confidence: --
         </div>
        </div>
        <div id="predictions-list" style="display: grid; gap: 1.4rem;">
         <div style="padding: 1.5rem; background: rgba(230, 170, 255, 0.25); border-radius: 20px; border: 2.5px solid rgba(230, 170, 255, 0.4);">
          <div style="color: #e6aaff; font-weight: 900; margin-bottom: 0.6rem; font-size: 0.95rem;">
           📊 Awaiting Data
          </div>
          <div style="color: var(--text-secondary); font-size: 0.9rem;">
           Complete sessions for insights
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-6">
     <div class="section">
      <h2 class="section-title">🌐 Nexus Quantum Sync</h2>
      <div class="live-indicator"><span class="live-dot"></span> SYNCING MULTI-DEVICE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         💻
        </div>
        <div class="grid-card-title">
         Desktop
        </div>
        <div class="grid-card-desc">
         Primary workstation with full access
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         📱
        </div>
        <div class="grid-card-title">
         Mobile
        </div>
        <div class="grid-card-desc">
         On-the-go optimized UI
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⌚
        </div>
        <div class="grid-card-title">
         Wearable
        </div>
        <div class="grid-card-desc">
         Activity tracking sync
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-7">
     <div class="section">
      <h2 class="section-title">🧬 Genetic Evolution Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> GENETIC OPTIMIZATION ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         1
        </div>
        <div class="timeline-content">
         <h4>Population Genesis</h4>
         <p>Initialize 10,000 candidate solutions with unique profiles</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         2
        </div>
        <div class="timeline-content">
         <h4>Fitness Evaluation</h4>
         <p>Assess performance metrics and cross-validate against live data</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         3
        </div>
        <div class="timeline-content">
         <h4>Mutation &amp; Selection</h4>
         <p>Select top performers and generate offspring</p>
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-8">
     <div class="section">
      <h2 class="section-title">💎 Advanced Quantum Systems</h2>
      <div class="live-indicator"><span class="live-dot"></span> ADVANCED SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🌀
        </div>
        <div class="grid-card-title">
         Quantum Entanglement
        </div>
        <div class="grid-card-desc">
         Cross-dimensional state sync protocol
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🔬
        </div>
        <div class="grid-card-title">
         Molecular Simulation
        </div>
        <div class="grid-card-desc">
         Advanced particle behavior modeling
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         ⚛️
        </div>
        <div class="grid-card-title">
         Atomic Precision
        </div>
        <div class="grid-card-desc">
         Sub-angstrom level accuracy
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-9">
     <div class="section">
      <h2 class="section-title">🎨 Creative Intelligence Matrix</h2>
      <div class="live-indicator"><span class="live-dot"></span> CREATIVE SYSTEMS ACTIVE
      </div>
      <div class="card-grid" style="margin-top: 3.5rem;">
       <div class="grid-card">
        <div class="grid-card-icon">
         🎭
        </div>
        <div class="grid-card-title">
         Neural Artistry
        </div>
        <div class="grid-card-desc">
         AI-generated creative optimization
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎬
        </div>
        <div class="grid-card-title">
         Dynamic Narratives
        </div>
        <div class="grid-card-desc">
         Contextual story generation engine
        </div>
       </div>
       <div class="grid-card">
        <div class="grid-card-icon">
         🎪
        </div>
        <div class="grid-card-title">
         Aesthetic Harmony
        </div>
        <div class="grid-card-desc">
         Visual-cognitive balance analysis
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-10">
     <div class="section">
      <h2 class="section-title">🚀 Velocity Acceleration Engine</h2>
      <div class="live-indicator"><span class="live-dot"></span> ACCELERATION ACTIVE
      </div>
      <div class="stats-grid" style="margin-top: 3.5rem;">
       <div class="stat-box">
        <div class="stat-number">
         ⚡
        </div>
        <div class="stat-label">
         Speed
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🔥
        </div>
        <div class="stat-label">
         Power
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         ⏱️
        </div>
        <div class="stat-label">
         Time
        </div>
       </div>
       <div class="stat-box">
        <div class="stat-number">
         🎯
        </div>
        <div class="stat-label">
         Target
        </div>
       </div>
      </div>
     </div>
    </section>
    <section class="feature-section" id="feature-11">
     <div class="section">
      <h2 class="section-title">🏆 Elite Mastery System</h2>
      <div class="live-indicator"><span class="live-dot"></span> ELITE STATUS ACTIVE
      </div>
      <div class="timeline-container" style="margin-top: 3.5rem;">
       <div class="timeline-item">
        <div class="timeline-dot">
         👑
        </div>
        <div class="timeline-content">
         <h4>Grand Master Level</h4>
         <p>Achieved elite status through sustained high performance</p>
        </div>
       </div>
       <div class="timeline-item">
        <div class="timeline-dot">
         🌟
        </div>
        <div class="timeline-content">
         <h4>Quantum Excellence</h4>
         <p>Mastered advanced quantum optimization techniques</p>
        </div>
       </div>
      </div>
     </div>
    </section>
   </div><!-- FOOTER -->
   <footer>
    <p style="font-size: 1rem; font-weight: 800;">© 2024 <span id="footer_title">Kintsugi</span>. Quantum AI Productivity</p>
    <p class="footer-secondary">QUANTUM AI • LIVE DATA • PREDICTIVE • MULTI-DEVICE • ELITE MASTERY</p>
   </footer>
  </div>
  <script>
    let allSessions = [];
    let currentTask = null;
    let taskTimer = null;
    let taskElapsed = 0;
    let dataLoaded = false;

    const defaultConfig = {
      app_title: 'Kintsugi',
      welcome_message: 'Quantum AI Productivity Intelligence'
    };

    let currentConfig = { ...defaultConfig };

    function toggleTheme() {
      const body = document.body;
      const isDark = body.classList.contains('dark-theme');
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');
      const themeText = document.getElementById('theme-text');

      if (isDark) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
        localStorage.setItem('theme', 'dark');
      }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      document.getElementById('theme-icon').textContent = '☀️';
      document.getElementById('theme-text').textContent = 'Light';
    }

    const dataHandler = {
      onDataChanged(data) {
        allSessions = data || [];
        dataLoaded = true;
        updateAllDashboards();
      }
    };

    async function initializeDataSDK() {
      if (window.dataSdk) {
        const result = await window.dataSdk.init(dataHandler);
        if (!result.isOk) console.error('Data SDK init failed');
      }
    }

    async function onConfigChange(config) {
      currentConfig = { ...currentConfig, ...config };
      if (config.app_title) {
        document.getElementById('app_title').textContent = config.app_title;
        document.getElementById('footer_title').textContent = config.app_title;
      }
    }

    function mapToCapabilities(config) {
      return {
        recolorables: [{
          get: () => '#e6aaff',
          set: (value) => { window.elementSdk?.setConfig?.({ primary_color: value }); }
        }],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
      };
    }

    function mapToEditPanelValues(config) {
      return new Map([
        ['app_title', config.app_title || defaultConfig.app_title],
        ['welcome_text', config.welcome_message || defaultConfig.welcome_message]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }

    document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.feature-section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`feature-${idx}`).classList.add('active');
      });
    });

    document.getElementById('quantum-form').addEventListener('submit', async (e) => {
      e.preventDefault();

      const taskName = document.getElementById('task-name').value;
      const focusScore = parseInt(document.getElementById('focus-score').value);
      const duration = parseInt(document.getElementById('duration').value);
      const efficiency = parseFloat(document.getElementById('efficiency').value);
      const flowState = document.getElementById('flow-state').value;
      const energyLevel = parseInt(document.getElementById('energy-level').value);
      const cpuUsage = parseFloat(document.getElementById('cpu-usage').value);
      const memoryUsage = parseFloat(document.getElementById('memory-usage').value);
      const creativityIndex = parseInt(document.getElementById('creativity-index').value);

      const submitBtn = e.target.querySelector('button[type="submit"]');
      const statusDiv = document.getElementById('form-status');

      submitBtn.disabled = true;
      statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #06b6d4; font-weight: 900; font-size: 0.95rem;"><div class="loading-spinner"></div> Processing Quantum Session...</div>';

      const sessionData = {
        task_name: taskName,
        timestamp: new Date().toISOString(),
        duration: duration,
        focus_score: focusScore,
        flow_state: flowState,
        cpu_usage: cpuUsage,
        memory_usage: memoryUsage,
        latency_ms: Math.random() * 0.4 + 0.08,
        efficiency_rating: efficiency,
        energy_level: energyLevel,
        creativity_index: creativityIndex,
        deep_work_score: Math.min(focusScore * 1.2, 100)
      };

      if (window.dataSdk) {
        try {
          const result = await window.dataSdk.create(sessionData);

          if (result.isOk) {
            statusDiv.innerHTML = '<div style="display: flex; align-items: center; gap: 0.9rem; color: #10b981; font-weight: 900; font-size: 0.95rem;">✓ Session Executed Successfully!</div>';
            document.getElementById('quantum-form').reset();
            setTimeout(() => statusDiv.innerHTML = '', 5000);
          } else {
            statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Session failed</div>';
          }
        } catch (error) {
          statusDiv.innerHTML = '<div style="color: #ef4444; font-weight: 900; font-size: 0.95rem;">✗ Error</div>';
        }
      }

      submitBtn.disabled = false;
    });

    window.startTaskExecution = function() {
      if (allSessions.length === 0) {
        return;
      }

      currentTask = allSessions[allSessions.length - 1];
      taskElapsed = 0;

      document.getElementById('current-task').textContent = '🚀 ' + currentTask.task_name;
      document.getElementById('start-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      document.getElementById('stop-task-btn').style.display = 'inline-block';
      document.getElementById('active-task-stats').style.display = 'block';
      document.getElementById('finish-task-btn').style.display = 'block';

      document.getElementById('task-focus').textContent = currentTask.focus_score + '%';
      document.getElementById('task-cpu').textContent = currentTask.cpu_usage.toFixed(1) + '%';
      document.getElementById('task-memory').textContent = currentTask.memory_usage.toFixed(1) + 'GB';
      document.getElementById('task-energy').textContent = currentTask.energy_level + '%';
      document.getElementById('task-state').textContent = currentTask.flow_state;

      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.pauseTaskExecution = function() {
      clearInterval(taskTimer);
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'inline-block';
    };

    window.resumeTaskExecution = function() {
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('pause-task-btn').style.display = 'inline-block';
      taskTimer = setInterval(() => {
        taskElapsed++;
        const mins = Math.floor(taskElapsed / 60);
        const secs = taskElapsed % 60;
        document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      }, 1000);
    };

    window.stopTaskExecution = function() {
      clearInterval(taskTimer);
      currentTask = null;
      taskElapsed = 0;
      document.getElementById('timer').textContent = '0:00';
      document.getElementById('current-task').textContent = 'Ready to Execute';
      document.getElementById('start-task-btn').style.display = 'inline-block';
      document.getElementById('pause-task-btn').style.display = 'none';
      document.getElementById('resume-task-btn').style.display = 'none';
      document.getElementById('stop-task-btn').style.display = 'none';
      document.getElementById('active-task-stats').style.display = 'none';
      document.getElementById('finish-task-btn').style.display = 'none';
    };

    window.finishTaskExecution = function() {
      stopTaskExecution();
    };

    function updateAllDashboards() {
      updateLiveMetrics();
      updateStats();
      updateAnalytics();
      updateCognitiveMetrics();
      updateSessionsList();
    }

    function updateLiveMetrics() {
      const power = Math.floor(Math.random() * 15) + 88;
      const latency = (Math.random() * 0.25 + 0.08).toFixed(2);

      document.getElementById('metric-power').textContent = power + 'TB';
      document.getElementById('power-bar').style.width = power + '%';
      document.getElementById('metric-latency').textContent = latency + 'ms';
      document.getElementById('latency-bar').style.width = Math.min(parseFloat(latency) * 50, 100) + '%';

      const connections = Math.floor(Math.random() * 400) + 3500;
      document.getElementById('metric-connections').textContent = connections.toLocaleString();
      document.getElementById('connections-bar').style.width = Math.min((connections / 4000) * 100, 100) + '%';
    }

    function updateStats() {
      document.getElementById('total-sessions').textContent = allSessions.length;

      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('avg-focus').textContent = avgFocus + '%';

        const peakPerf = (Math.min(allSessions.length / 3, 10)).toFixed(1);
        document.getElementById('peak-performance').textContent = peakPerf + '/10';

        const flowCount = allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length;
        document.getElementById('flow-state-count').textContent = flowCount;
      }
    }

    function updateAnalytics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('best-focus').textContent = avgFocus + '%';

        const avgLatency = (allSessions.reduce((sum, s) => sum + s.latency_ms, 0) / allSessions.length).toFixed(2);
        document.getElementById('avg-latency').textContent = avgLatency + 'ms';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('flow-percentage').textContent = flowPercentage + '%';

        const efficiency = Math.min((allSessions.reduce((sum, s) => sum + s.efficiency_rating, 0) / allSessions.length / 10 * 10), 10).toFixed(1);
        document.getElementById('efficiency-score').textContent = efficiency + '/10';

        if (allSessions.length >= 3) {
          const avgDuration = Math.round(allSessions.reduce((sum, s) => sum + s.duration, 0) / allSessions.length);
          document.getElementById('eta-confidence').textContent = 'Confidence: ' + (94 + Math.floor(Math.random() * 5)) + '%';
        }
      }
    }

    function updateCognitiveMetrics() {
      if (allSessions.length > 0) {
        const avgFocus = Math.round(allSessions.reduce((sum, s) => sum + s.focus_score, 0) / allSessions.length);
        document.getElementById('attention-val').textContent = avgFocus + '%';
        document.getElementById('attention-bar').style.width = avgFocus + '%';

        const avgEnergy = Math.round(allSessions.reduce((sum, s) => sum + s.energy_level, 0) / allSessions.length);
        document.getElementById('mental-val').textContent = (100 - avgEnergy) + '%';
        document.getElementById('mental-bar').style.width = (100 - avgEnergy) + '%';

        const flowPercentage = Math.round((allSessions.filter(s => s.flow_state === 'QUANTUM_FLOW').length / allSessions.length) * 100);
        document.getElementById('momentum-val').textContent = flowPercentage + '%';
        document.getElementById('momentum-bar').style.width = flowPercentage + '%';

        const coherence = Math.round((avgFocus + avgEnergy) / 2);
        document.getElementById('coherence-val').textContent = coherence + '%';
        document.getElementById('coherence-bar').style.width = coherence + '%';
      }
    }

    function updateSessionsList() {
      const sessionsList = document.getElementById('live-sessions');
      if (allSessions.length > 0) {
        sessionsList.innerHTML = allSessions.slice().reverse().slice(0, 10).map((s, idx) => `
          <div class="glass-card rounded-[32px] p-6" style="display: flex; justify-content: space-between; align-items: center; animation: smooth-fade ${0.6 + idx * 0.12}s ease-out;">
            <div style="flex: 1;">
              <div style="color: var(--text-primary); font-weight: 900; margin-bottom: 0.6rem; font-size: 1.05rem;">${s.task_name}</div>
              <div style="color: var(--text-tertiary); font-size: 0.88rem; font-weight: 700; letter-spacing: 0.4px;">${s.duration}m • Focus: ${s.focus_score}% • Eff: ${s.efficiency_rating}/10 • ${s.flow_state}</div>
            </div>
            <div style="text-align: right; margin-left: 2rem;">
              <div style="color: var(--accent-3); font-weight: 900; font-size: 1.2rem;">▶</div>
              <div style="color: var(--text-tertiary); font-size: 0.8rem; margin-top: 0.4rem; font-weight: 900;">LIVE</div>
            </div>
          </div>
        `).join('');
      }
    }

    setInterval(() => {
      updateLiveMetrics();
    }, 2500);

    initializeDataSDK();
  </script>
 <script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9caa99f040b17ffe',t:'MTc3MDU0ODE5Ny4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>
</html>
