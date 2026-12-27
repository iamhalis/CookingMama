/**
 * Renderer - Quản lý vẽ SVG nhân vật, món ăn, sân khấu bếp tương tác và hệ thống hạt Canvas.
 */
window.Renderer = (() => {
  // ==================== CANVAS PARTICLE SYSTEM ====================
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function startLoop() {
    if (rafId !== null || !ctx) return;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.vrot;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.kind === "confetti") {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        } else if (p.kind === "sparkle") {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          const r = p.size;
          for (let k = 0; k < 4; k++) {
            const angle = (k * Math.PI) / 2;
            ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
            ctx.lineTo(Math.cos(angle + Math.PI / 4) * (r * 0.35), Math.sin(angle + Math.PI / 4) * (r * 0.35));
          }
          ctx.closePath();
          ctx.fill();
        } else if (p.kind === "steam") {
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * (1.5 - p.life * 0.5), 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "bubble") {
          ctx.strokeStyle = "#8BE3FF";
          ctx.fillStyle = "rgba(210, 246, 255, 0.6)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (p.kind === "oil") {
          ctx.fillStyle = "#FFD15C";
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  const CONFETTI_COLORS = ["#FF9E8A", "#8FE3C2", "#FFE082", "#A6DCEF", "#FFB8D0"];

  function burstConfetti(x, y, count = 28) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 5.5;
      particles.push({
        kind: "confetti",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        gravity: 0.16,
        size: 7 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        decay: 0.014 + Math.random() * 0.01
      });
    }
    startLoop();
  }

  function burstSparkle(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3.5;
      particles.push({
        kind: "sparkle",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        gravity: 0.03,
        size: 6 + Math.random() * 6,
        color: i % 2 === 0 ? "#FFD24C" : "#FFF6B8",
        rot: Math.random() * Math.PI,
        vrot: 0.08,
        life: 1,
        decay: 0.022
      });
    }
    startLoop();
  }

  function emitSteam(x, y) {
    particles.push({
      kind: "steam",
      x: x + (Math.random() - 0.5) * 44,
      y,
      vx: (Math.random() - 0.5) * 0.7,
      vy: -1.1 - Math.random() * 0.9,
      gravity: -0.01,
      size: 10 + Math.random() * 8,
      color: "#FFFFFF",
      rot: 0,
      vrot: 0,
      life: 0.9,
      decay: 0.016
    });
    startLoop();
  }

  function emitBubble(x, y) {
    particles.push({
      kind: "bubble",
      x: x + (Math.random() - 0.5) * 32,
      y: y + (Math.random() - 0.5) * 16,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -1.4 - Math.random() * 1.2,
      gravity: -0.02,
      size: 4 + Math.random() * 6,
      color: "#8BE3FF",
      rot: 0,
      vrot: 0,
      life: 1,
      decay: 0.025
    });
    startLoop();
  }

  function emitOilDrop(x, y) {
    particles.push({
      kind: "oil",
      x: x + (Math.random() - 0.5) * 60,
      y,
      vx: (Math.random() - 0.5) * 2.4,
      vy: -2.2 - Math.random() * 2,
      gravity: 0.14,
      size: 3 + Math.random() * 2.5,
      color: "#FFD15C",
      rot: 0,
      vrot: 0,
      life: 1,
      decay: 0.035
    });
    startLoop();
  }

  function getStageClientCenter(el) {
    if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  // ==================== CHIBI CHEF SVG ====================
  function renderChefSVG(mood = "happy") {
    let eyes = `
      <circle cx="38" cy="54" r="3.6" fill="#4B362A"/>
      <circle cx="62" cy="54" r="3.6" fill="#4B362A"/>
      <circle cx="39.2" cy="52.6" r="1.2" fill="#FFF"/>
      <circle cx="63.2" cy="52.6" r="1.2" fill="#FFF"/>
    `;
    let mouth = `<path d="M43 63 Q50 70 57 63" fill="none" stroke="#4B362A" stroke-width="3" stroke-linecap="round"/>`;
    let extra = "";

    if (mood === "cheer" || mood === "proud") {
      eyes = `
        <path d="M33 55 Q38 49 43 55" fill="none" stroke="#4B362A" stroke-width="3" stroke-linecap="round"/>
        <path d="M57 55 Q62 49 67 55" fill="none" stroke="#4B362A" stroke-width="3" stroke-linecap="round"/>
      `;
      mouth = `<path d="M42 62 Q50 72 58 62 Z" fill="#FF7B7B" stroke="#4B362A" stroke-width="2.5"/>`;
      extra = `
        <g transform="translate(78, 52)">
          <circle cx="8" cy="14" r="9" fill="#FFE0B2" stroke="#4B362A" stroke-width="2.2"/>
          <path d="M5 10 L5 2 Q5 -2 9 -2 Q12 -2 12 4 L12 10" fill="#FFE0B2" stroke="#4B362A" stroke-width="2.2"/>
        </g>
        <text x="8" y="28" font-size="14">✨</text>
      `;
    } else if (mood === "encourage" || mood === "surprised") {
      eyes = `
        <circle cx="38" cy="54" r="4.2" fill="#4B362A"/>
        <circle cx="62" cy="54" r="4.2" fill="#4B362A"/>
        <circle cx="39" cy="52.5" r="1.4" fill="#FFF"/>
        <circle cx="63" cy="52.5" r="1.4" fill="#FFF"/>
      `;
      mouth = `<ellipse cx="50" cy="65" rx="4.5" ry="3.5" fill="#FF9E8A" stroke="#4B362A" stroke-width="2.2"/>`;
      extra = `<text x="79" y="34" font-size="14">💡</text>`;
    }

    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Body & Apron -->
        <path d="M26 95 C26 76 74 76 74 95 Z" fill="#8FE3C2" stroke="#4B362A" stroke-width="3"/>
        <path d="M36 95 L38 79 L62 79 L64 95 Z" fill="#FFFFFF" stroke="#4B362A" stroke-width="2.5"/>
        <!-- Neck Scarf -->
        <path d="M40 76 L50 84 L60 76 Z" fill="#FF9E8A" stroke="#4B362A" stroke-width="2.2"/>
        <!-- Face -->
        <circle cx="50" cy="54" r="24" fill="#FFE2C6" stroke="#4B362A" stroke-width="3"/>
        <!-- Hair bangs -->
        <path d="M27 48 Q38 35 50 40 Q62 35 73 48 Q64 31 50 31 Q36 31 27 48 Z" fill="#7D523D" stroke="#4B362A" stroke-width="2.2"/>
        <!-- Rosy Cheeks -->
        <ellipse cx="33" cy="60" rx="4.5" ry="2.6" fill="#FFB0A0" opacity="0.8"/>
        <ellipse cx="67" cy="60" rx="4.5" ry="2.6" fill="#FFB0A0" opacity="0.8"/>
        ${eyes}
        ${mouth}
        <!-- Chef Hat -->
        <path d="M31 35 C20 26 25 11 38 15 C42 6 58 6 62 15 C75 11 80 26 69 35 Z" fill="#FFFFFF" stroke="#4B362A" stroke-width="3"/>
        <rect x="31" y="31" width="38" height="9" rx="3" fill="#FFF3DF" stroke="#4B362A" stroke-width="2.8"/>
        ${extra}
      </svg>
    `;
  }

  // ==================== FINISHED DISH ILLUSTRATIONS ====================
  function renderDishIllustrationSVG(dishId) {
    if (dishId === "tamagoyaki") {
      return `
        <svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="128" rx="96" ry="30" fill="#E3F7EE" stroke="#4B362A" stroke-width="3.5"/>
          <ellipse cx="120" cy="124" rx="76" ry="21" fill="#FFFFFF" stroke="#B7E4D1" stroke-width="2"/>
          <!-- Rolled egg slices -->
          <g transform="translate(52, 72)">
            <rect x="0" y="18" width="44" height="36" rx="12" fill="#FFC84D" stroke="#4B362A" stroke-width="3"/>
            <ellipse cx="22" cy="36" rx="11" ry="8" fill="#FFF0A8" stroke="#E5A22E" stroke-width="2"/>
            <rect x="44" y="12" width="46" height="40" rx="13" fill="#FFD15C" stroke="#4B362A" stroke-width="3"/>
            <ellipse cx="67" cy="32" rx="12" ry="9" fill="#FFF3B8" stroke="#E5A22E" stroke-width="2"/>
            <rect x="90" y="16" width="46" height="38" rx="12" fill="#FFC444" stroke="#4B362A" stroke-width="3"/>
            <ellipse cx="113" cy="35" rx="11" ry="8" fill="#FFF0A8" stroke="#E5A22E" stroke-width="2"/>
          </g>
          <!-- Melted cheese ooze -->
          <path d="M98 102 Q105 116 112 103 Q120 118 128 104" fill="#FFF4A3" stroke="#E09B1F" stroke-width="2"/>
          <!-- Scallions -->
          <circle cx="80" cy="92" r="3.5" fill="#52C46E"/>
          <circle cx="118" cy="86" r="3.8" fill="#52C46E"/>
          <circle cx="156" cy="95" r="3.5" fill="#52C46E"/>
          <!-- Ketchup garnish -->
          <path d="M72 126 Q90 116 108 126 T144 126" fill="none" stroke="#FF6B5B" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Sparkles -->
          <text x="34" y="54" font-size="18">✨</text>
          <text x="190" y="58" font-size="16">✨</text>
        </svg>
      `;
    }
    if (dishId === "fried-rice") {
      return `
        <svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="120" cy="130" rx="95" ry="29" fill="#FFF0D6" stroke="#4B362A" stroke-width="3.5"/>
          <ellipse cx="120" cy="126" rx="76" ry="20" fill="#FFFFFF" stroke="#F0D2A8" stroke-width="2"/>
          <!-- Rice dome -->
          <path d="M58 122 C58 64 182 64 182 122 Z" fill="#FFD97D" stroke="#4B362A" stroke-width="3.5"/>
          <!-- Rice grains & veggies -->
          <circle cx="88" cy="100" r="4" fill="#5BC472"/>
          <circle cx="136" cy="94" r="4" fill="#5BC472"/>
          <circle cx="112" cy="112" r="4.2" fill="#5BC472"/>
          <rect x="96" y="84" width="7" height="7" rx="1.5" fill="#FF7E47"/>
          <rect x="144" y="106" width="7" height="7" rx="1.5" fill="#FF7E47"/>
          <rect x="74" y="108" width="7" height="7" rx="1.5" fill="#FF7E47"/>
          <!-- Shrimp on top -->
          <path d="M104 75 C106 58 134 56 138 72 C139 78 131 82 125 77 C121 73 114 77 109 80 Z" fill="#FF7A66" stroke="#4B362A" stroke-width="2.8"/>
          <!-- Cucumber slices -->
          <circle cx="62" cy="124" r="10" fill="#A5E89B" stroke="#43A047" stroke-width="2.2"/>
          <circle cx="178" cy="124" r="10" fill="#A5E89B" stroke="#43A047" stroke-width="2.2"/>
          <!-- Cilantro -->
          <path d="M120 56 Q128 44 134 52 Q128 60 120 56 Z" fill="#4CAF50"/>
          <text x="32" y="54" font-size="18">✨</text>
          <text x="192" y="58" font-size="16">✨</text>
        </svg>
      `;
    }
    // strawberry-pancake
    return `
      <svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="120" cy="134" rx="94" ry="27" fill="#FFE6EB" stroke="#4B362A" stroke-width="3.5"/>
        <ellipse cx="120" cy="130" rx="75" ry="18" fill="#FFFFFF" stroke="#F8C2CE" stroke-width="2"/>
        <!-- Pancake stack -->
        <ellipse cx="120" cy="118" rx="56" ry="16" fill="#E89D4C" stroke="#4B362A" stroke-width="3"/>
        <ellipse cx="120" cy="102" rx="54" ry="15" fill="#F0AA58" stroke="#4B362A" stroke-width="3"/>
        <ellipse cx="120" cy="86" rx="52" ry="14" fill="#F7BA6B" stroke="#4B362A" stroke-width="3"/>
        <!-- Honey drip -->
        <path d="M84 82 Q120 94 156 82 L152 96 Q142 108 136 92 Q125 112 118 93 Q104 108 98 92 Z" fill="#FFC42E" opacity="0.92"/>
        <!-- Butter pat -->
        <rect x="108" y="70" width="24" height="12" rx="4" fill="#FFF07C" stroke="#4B362A" stroke-width="2.4"/>
        <!-- Strawberries -->
        <path d="M86 78 C80 65 98 58 100 72 C101 80 91 84 86 78 Z" fill="#FF4D6D" stroke="#4B362A" stroke-width="2.4"/>
        <path d="M140 76 C142 60 158 64 152 78 C148 84 139 81 140 76 Z" fill="#FF4D6D" stroke="#4B362A" stroke-width="2.4"/>
        <!-- Blueberries & Mint -->
        <circle cx="102" cy="84" r="5" fill="#5E72E4" stroke="#4B362A" stroke-width="1.8"/>
        <circle cx="138" cy="84" r="5" fill="#5E72E4" stroke="#4B362A" stroke-width="1.8"/>
        <path d="M120 69 Q130 56 135 64 Q127 72 120 69 Z" fill="#52C46E" stroke="#2D7A42" stroke-width="1.5"/>
        <text x="34" y="52" font-size="18">✨</text>
        <text x="190" y="56" font-size="16">✨</text>
      </svg>
    `;
  }

  function renderClocheSVG() {
    return `
      <svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="28" r="10" fill="#FFD15C" stroke="#4B362A" stroke-width="3"/>
        <path d="M32 114 C32 48 188 48 188 114 Z" fill="#DCE8EE" stroke="#4B362A" stroke-width="3.5"/>
        <path d="M58 92 C66 64 95 56 110 56" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
        <rect x="22" y="112" width="176" height="14" rx="7" fill="#B5CAD4" stroke="#4B362A" stroke-width="3"/>
      </svg>
    `;
  }

  // ==================== INGREDIENT SVG GLYPHS ====================
  function drawIngredientGlyph(kind, state = "raw") {
    const colorMap = {
      egg: `<ellipse cx="0" cy="0" rx="22" ry="27" fill="#FFF3DC" stroke="#4B362A" stroke-width="3"/>
            <ellipse cx="-6" cy="-8" rx="6" ry="9" fill="#FFFFFF" opacity="0.7"/>`,
      cheese_carrot: `<polygon points="-24,14 22,14 14,-14 -14,-6" fill="#FFD95A" stroke="#4B362A" stroke-width="3"/>
            <circle cx="-4" cy="4" r="4" fill="#F0B52D"/>
            <circle cx="9" cy="6" r="3" fill="#F0B52D"/>`,
      carrot: `<path d="M-24 10 L18 -14 C25 -18 30 -6 22 0 L-18 18 C-24 20 -27 14 -24 10 Z" fill="#FF8C42" stroke="#4B362A" stroke-width="3"/>
            <path d="M22 -11 Q32 -22 36 -14 M22 -9 Q35 -12 34 -4" fill="none" stroke="#52C46E" stroke-width="3.5" stroke-linecap="round"/>`,
      carrot_scallion: `<path d="M-28 8 L12 -14 C18 -17 22 -7 16 -2 L-22 15 Z" fill="#FF8C42" stroke="#4B362A" stroke-width="2.8"/>
            <path d="M-12 20 L26 2" stroke="#52C46E" stroke-width="8" stroke-linecap="round"/>`,
      cheese: `<polygon points="-32,18 32,18 22,-18 -22,-8" fill="#FFE066" stroke="#4B362A" stroke-width="3"/>
            <circle cx="-8" cy="4" r="5" fill="#F2B830"/>
            <circle cx="12" cy="8" r="4" fill="#F2B830"/>`,
      rice_egg: `<path d="M-24 2 C-24 20 24 20 24 2 Z" fill="#A6DCEF" stroke="#4B362A" stroke-width="2.8"/>
            <path d="M-20 2 C-16 -18 16 -18 20 2 Z" fill="#FFFFFF" stroke="#4B362A" stroke-width="2.5"/>`,
      shrimp_veggie: `<path d="M-14 8 C-14 -14 16 -16 20 2 C21 9 12 13 6 7" fill="none" stroke="#FF7A66" stroke-width="11" stroke-linecap="round"/>
            <circle cx="-14" cy="14" r="6" fill="#5CC970" stroke="#4B362A" stroke-width="2"/>`,
      shrimp: `<path d="M-20 12 C-20 -18 20 -20 24 4 C25 13 14 17 7 10" fill="none" stroke="#FF8572" stroke-width="15" stroke-linecap="round"/>
            <path d="M-20 12 C-20 -18 20 -20 24 4" fill="none" stroke="#4B362A" stroke-width="2.5"/>`,
      carrot_peas: `<path d="M-28 4 L12 -14 L16 -4 L-22 12 Z" fill="#FF8C42" stroke="#4B362A" stroke-width="2.6"/>
            <circle cx="8" cy="14" r="7" fill="#5CC970" stroke="#4B362A" stroke-width="2.2"/>
            <circle cx="23" cy="11" r="7" fill="#5CC970" stroke="#4B362A" stroke-width="2.2"/>`,
      sausage: `<rect x="-34" y="-12" width="68" height="24" rx="12" fill="#E86F68" stroke="#4B362A" stroke-width="3"/>
            <ellipse cx="-20" cy="-3" rx="8" ry="3" fill="#FF9E98" opacity="0.7"/>`,
      strawberry: `<path d="M0 -20 C18 -20 24 0 0 24 C-24 0 -18 -20 0 -20 Z" fill="#FF4D6D" stroke="#4B362A" stroke-width="3"/>
            <path d="M-12 -18 Q0 -28 12 -18 L0 -13 Z" fill="#52C46E" stroke="#4B362A" stroke-width="2"/>
            <circle cx="-6" cy="-2" r="1.6" fill="#FFE8A3"/><circle cx="6" cy="-2" r="1.6" fill="#FFE8A3"/><circle cx="0" cy="8" r="1.6" fill="#FFE8A3"/>`,
      flour_milk: `<rect x="-24" y="-18" width="22" height="34" rx="4" fill="#FFF3DC" stroke="#4B362A" stroke-width="2.6"/>
            <rect x="4" y="-20" width="22" height="36" rx="4" fill="#A6DCEF" stroke="#4B362A" stroke-width="2.6"/>
            <rect x="7" y="-8" width="16" height="14" fill="#FFFFFF"/>`,
      blueberry: `<circle cx="-12" cy="4" r="14" fill="#5C6FE0" stroke="#4B362A" stroke-width="2.8"/>
            <circle cx="14" cy="-2" r="13" fill="#4E60D3" stroke="#4B362A" stroke-width="2.8"/>`,
      butter: `<rect x="-30" y="-14" width="60" height="28" rx="6" fill="#FFE56B" stroke="#4B362A" stroke-width="3"/>`,
      // Decoys
      chili: `<path d="M-16 -12 Q10 -14 18 14 Q2 18 -16 -12 Z" fill="#E53935" stroke="#4B362A" stroke-width="2.5"/>`,
      fishbone: `<path d="M-20 0 L20 0 M-10 -8 L-10 8 M0 -10 L0 10 M10 -8 L10 8" stroke="#9E9E9E" stroke-width="3.5" stroke-linecap="round"/>`,
      onion_old: `<circle cx="0" cy="4" r="17" fill="#B59B8C" stroke="#4B362A" stroke-width="2.5"/>`,
      candy: `<circle cx="0" cy="0" r="14" fill="#F48FB1" stroke="#4B362A" stroke-width="2.5"/>`,
      icecream: `<polygon points="-10,0 10,0 0,24" fill="#E6B87D" stroke="#4B362A" stroke-width="2.2"/><circle cx="0" cy="-6" r="12" fill="#FFCCDE" stroke="#4B362A" stroke-width="2.2"/>`,
      bread: `<rect x="-18" y="-14" width="36" height="28" rx="8" fill="#E5B275" stroke="#4B362A" stroke-width="2.5"/>`,
      soda: `<rect x="-12" y="-18" width="24" height="36" rx="5" fill="#FF7070" stroke="#4B362A" stroke-width="2.5"/>`,
      garlic: `<path d="M0 -18 C14 -10 18 14 0 16 C-18 14 -14 -10 0 -18 Z" fill="#F7F1E5" stroke="#4B362A" stroke-width="2.5"/>`,
      fishsauce: `<rect x="-10" y="-18" width="20" height="36" rx="4" fill="#8D4E2A" stroke="#4B362A" stroke-width="2.5"/>`
    };
    return colorMap[kind] || colorMap.egg;
  }

  // ==================== INTERACTIVE STAGE RENDERER ====================
  let activeCleanup = null;

  function clearStageHandlers() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function renderKitchenStage(container, dish, step, isUnlocked, callbacks) {
    clearStageHandlers();
    container.classList.toggle("kitchen-stage--locked", !isUnlocked);

    const { actionType, visualKind } = step;

    if (actionType === "pick") {
      renderPickStage(container, step, isUnlocked, callbacks);
    } else if (actionType === "wash") {
      renderWashStage(container, step, isUnlocked, callbacks);
    } else if (actionType === "chop") {
      renderChopStage(container, step, isUnlocked, callbacks);
    } else if (actionType === "heat_stir") {
      renderHeatStirStage(container, dish, step, isUnlocked, callbacks);
    } else if (actionType === "heat_hold") {
      renderHeatHoldStage(container, dish, step, isUnlocked, callbacks);
    } else if (actionType === "garnish") {
      renderGarnishStage(container, dish, step, isUnlocked, callbacks);
    }
  }

  // 1. PICK STAGE
  function renderPickStage(container, step, isUnlocked, callbacks) {
    const items = [
      { id: "t1", kind: step.visualKind, target: true, x: 110, y: 90, label: step.itemLabel },
      { id: "d1", kind: step.decoys[0], target: false, x: 225, y: 90, label: "Khác" },
      { id: "t2", kind: step.visualKind, target: true, x: 340, y: 90, label: step.itemLabel },
      { id: "d2", kind: step.decoys[1], target: false, x: 455, y: 90, label: "Khác" }
    ];

    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Kitchen shelf -->
        <rect x="45" y="122" width="470" height="16" rx="8" fill="#D9A875" stroke="#4B362A" stroke-width="3"/>
        <!-- Woven Basket -->
        <g transform="translate(280, 250)">
          <path d="M-85 -22 L85 -22 L66 36 L-66 36 Z" fill="#E8BA7A" stroke="#4B362A" stroke-width="3.5"/>
          <path d="M-92 -22 L92 -22" stroke="#4B362A" stroke-width="7" stroke-linecap="round"/>
          <text x="0" y="16" text-anchor="middle" font-size="15" font-weight="800" fill="#5C3A21">Rổ nguyên liệu</text>
        </g>
        <g id="basket-items"></g>
        <!-- Shelf Items -->
        ${items.map((it) => `
          <g class="pick-item ${isUnlocked ? "svg-interactive" : ""}" data-id="${it.id}" data-target="${it.target}" transform="translate(${it.x}, ${it.y})">
            <circle cx="0" cy="0" r="36" fill="#FFFFFF" opacity="0.88" stroke="${it.target && isUnlocked ? "#FFB74D" : "#E5D3BE"}" stroke-width="3"/>
            ${drawIngredientGlyph(it.kind)}
          </g>
        `).join("")}
      </svg>
    `;

    if (!isUnlocked) return;

    let pickedCount = 0;
    const totalNeeded = 2;
    const basketItemsGroup = container.querySelector("#basket-items");

    container.querySelectorAll(".pick-item").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.picked === "true") return;
        const isTarget = el.dataset.target === "true";
        const center = getStageClientCenter(el);

        if (isTarget) {
          el.dataset.picked = "true";
          pickedCount++;
          window.AudioEngine.playPick();
          burstSparkle(center.x, center.y, 10);

          // Move visual clone into basket with bounce
          el.style.opacity = "0.2";
          el.style.pointerEvents = "none";
          const clone = document.createElementNS("http://www.w3.org/2000/svg", "g");
          clone.setAttribute("transform", `translate(${245 + (pickedCount - 1) * 70}, 220)`);
          clone.innerHTML = `<g class="anim-bounce">${drawIngredientGlyph(step.visualKind)}</g>`;
          basketItemsGroup.appendChild(clone);

          const pct = Math.round((pickedCount / totalNeeded) * 100);
          callbacks.onProgress(pct, `Đã chọn ${pickedCount}/${totalNeeded} nguyên liệu`);
          if (pickedCount >= totalNeeded) {
            setTimeout(() => callbacks.onComplete(), 380);
          }
        } else {
          window.AudioEngine.playWrong();
          el.classList.remove("quiz-option-btn--wrong");
          void el.offsetWidth;
          el.style.opacity = "0.55";
          callbacks.onHint("Món này không dùng nguyên liệu đó đâu, thử chọn lại nhé!");
        }
      });
    });
  }

  // 2. WASH STAGE
  function renderWashStage(container, step, isUnlocked, callbacks) {
    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Sink Basin -->
        <rect x="95" y="135" width="370" height="145" rx="26" fill="#DCEFF5" stroke="#4B362A" stroke-width="4"/>
        <rect x="115" y="152" width="330" height="110" rx="18" fill="#F2FBFE" stroke="#A7D4E3" stroke-width="2.5"/>
        <!-- Faucet -->
        <path d="M280 20 L280 56 C280 76 250 76 250 96" fill="none" stroke="#9EB7C4" stroke-width="18" stroke-linecap="round"/>
        <path d="M280 20 L280 56 C280 76 250 76 250 96" fill="none" stroke="#4B362A" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Water stream -->
        <path id="water-stream" d="M244 98 L256 98 L266 196 L234 196 Z" fill="#8BE3FF" opacity="${isUnlocked ? 0.68 : 0.2}"/>
        <!-- Ingredient to wash -->
        <g transform="translate(280, 206) scale(1.7)">
          ${drawIngredientGlyph(step.visualKind)}
          <!-- Dirt spots -->
          <g id="dirt-spots">
            <circle cx="-12" cy="-5" r="5" fill="#8C6239" opacity="0.85"/>
            <circle cx="8" cy="4" r="6" fill="#7A5230" opacity="0.85"/>
            <circle cx="-2" cy="10" r="4.5" fill="#8C6239" opacity="0.85"/>
            <circle cx="14" cy="-7" r="4" fill="#7A5230" opacity="0.85"/>
          </g>
        </g>
      </svg>
    `;

    if (!isUnlocked) return;

    let cleanPct = 0;
    let lastSound = 0;
    let lastX = null;
    const dirtGroup = container.querySelector("#dirt-spots");
    const svg = container.querySelector("svg");

    const onMove = (e) => {
      const x = e.clientX;
      if (lastX === null) {
        lastX = x;
        return;
      }
      const dist = Math.abs(x - lastX);
      lastX = x;
      if (dist < 3) return;

      cleanPct = Math.min(100, cleanPct + Math.min(6, dist * 0.22));
      dirtGroup.style.opacity = String(Math.max(0, 1 - cleanPct / 100));

      const now = Date.now();
      if (now - lastSound > 130) {
        lastSound = now;
        window.AudioEngine.playWater();
        emitBubble(e.clientX, e.clientY);
      }

      callbacks.onProgress(Math.round(cleanPct), `Đang rửa sạch... ${Math.round(cleanPct)}%`);
      if (cleanPct >= 100) {
        svg.removeEventListener("pointermove", onMove);
        const c = getStageClientCenter(svg);
        burstSparkle(c.x, c.y, 18);
        window.AudioEngine.playSparkle();
        setTimeout(() => callbacks.onComplete(), 380);
      }
    };

    svg.addEventListener("pointermove", onMove);
    activeCleanup = () => svg.removeEventListener("pointermove", onMove);
  }

  // 3. CHOP STAGE
  function renderChopStage(container, step, isUnlocked, callbacks) {
    const cutsTotal = 4;
    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Wooden Cutting Board -->
        <rect x="85" y="128" width="390" height="150" rx="22" fill="#E6B682" stroke="#4B362A" stroke-width="4"/>
        <rect x="100" y="142" width="360" height="122" rx="14" fill="#F2CA99"/>
        <!-- Ingredient slices container -->
        <g id="chop-ingredient" transform="translate(280, 202) scale(2.0)">
          ${drawIngredientGlyph(step.visualKind)}
        </g>
        <!-- Dashed cut lines -->
        <g id="cut-lines">
          ${[0, 1, 2, 3].map((i) => {
            const lx = 225 + i * 36;
            return `<line class="cut-line" data-idx="${i}" x1="${lx}" y1="154" x2="${lx}" y2="252" stroke="#FF6B5B" stroke-width="3.5" stroke-dasharray="7 6" opacity="${isUnlocked ? 0.9 : 0.35}"/>`;
          }).join("")}
        </g>
        <!-- Knife -->
        <g id="chef-knife" transform="translate(280, 56)">
          <path d="M-40 0 L48 0 L48 34 C15 38 -20 34 -40 16 Z" fill="#E8EEF2" stroke="#4B362A" stroke-width="3"/>
          <rect x="-82" y="-2" width="42" height="14" rx="6" fill="#8C583A" stroke="#4B362A" stroke-width="3"/>
        </g>
      </svg>
    `;

    if (!isUnlocked) return;

    let cutsDone = 0;
    const svg = container.querySelector("svg");
    const knife = container.querySelector("#chef-knife");
    const lines = container.querySelectorAll(".cut-line");
    const ingGroup = container.querySelector("#chop-ingredient");

    const onChop = () => {
      if (cutsDone >= cutsTotal) return;
      window.AudioEngine.playChop();
      knife.classList.remove("anim-chop");
      void knife.offsetWidth;
      knife.classList.add("anim-chop");

      if (lines[cutsDone]) {
        lines[cutsDone].setAttribute("stroke", "#4CC496");
        lines[cutsDone].setAttribute("stroke-dasharray", "0");
      }
      cutsDone++;

      // Visually fan out slices slightly
      const c = getStageClientCenter(ingGroup);
      burstSparkle(c.x, c.y, 6);

      if (cutsDone >= cutsTotal) {
        // Transform into neat separated slices
        ingGroup.innerHTML = [0, 1, 2, 3].map((idx) => `
          <g transform="translate(${(idx - 1.5) * 24}, ${(idx % 2 === 0 ? -3 : 3)}) scale(0.45)">
            ${drawIngredientGlyph(step.visualKind)}
          </g>
        `).join("");
      }

      const pct = Math.round((cutsDone / cutsTotal) * 100);
      callbacks.onProgress(pct, `Đã cắt ${cutsDone}/${cutsTotal} nhát dao đều đẹp!`);
      if (cutsDone >= cutsTotal) {
        svg.removeEventListener("click", onChop);
        setTimeout(() => callbacks.onComplete(), 420);
      }
    };

    svg.style.cursor = "pointer";
    svg.addEventListener("click", onChop);
    activeCleanup = () => svg.removeEventListener("click", onChop);
  }

  // 4A. HEAT STIR STAGE
  function renderHeatStirStage(container, dish, step, isUnlocked, callbacks) {
    const isBowl = step.visualKind === "batter_bowl";
    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Stove base -->
        ${!isBowl ? `<rect x="115" y="218" width="330" height="68" rx="16" fill="#C7D6DC" stroke="#4B362A" stroke-width="3.5"/>
        <ellipse cx="280" cy="218" rx="110" ry="18" fill="#5D6D75"/>` : ""}
        <!-- Pan / Bowl -->
        <g transform="translate(280, 175)">
          ${!isBowl ? `<rect x="108" y="-12" width="95" height="20" rx="10" fill="#63534A" stroke="#4B362A" stroke-width="3"/>` : ""}
          <ellipse cx="0" cy="0" rx="122" ry="62" fill="${isBowl ? "#B8E8D6" : "#5A5A66"}" stroke="#4B362A" stroke-width="4"/>
          <ellipse id="pan-food-bg" cx="0" cy="4" rx="96" ry="44" fill="${dish.palette.raw}" stroke="#E0B667" stroke-width="2"/>
          <!-- Food bits rotating -->
          <g id="stir-food">
            <circle cx="-35" cy="-6" r="10" fill="${dish.palette.accent}"/>
            <circle cx="28" cy="10" r="11" fill="#FFD15C"/>
            <circle cx="14" cy="-14" r="9" fill="#5CC970"/>
            <circle cx="-18" cy="16" r="10" fill="#FF9E8A"/>
          </g>
          <!-- Spatula / Whisk -->
          <g id="stir-tool" transform="translate(0, -20)">
            <line x1="0" y1="0" x2="45" y2="-75" stroke="#D18E54" stroke-width="11" stroke-linecap="round"/>
            <ellipse cx="0" cy="6" rx="18" ry="11" fill="#F4C78C" stroke="#4B362A" stroke-width="2.5"/>
          </g>
        </g>
      </svg>
    `;

    if (!isUnlocked) return;

    let stirProgress = 0;
    let lastAngle = null;
    let lastFeedback = 0;
    const svg = container.querySelector("svg");
    const tool = container.querySelector("#stir-tool");
    const stirFood = container.querySelector("#stir-food");
    const foodBg = container.querySelector("#pan-food-bg");

    const onMove = (e) => {
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.55;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);

      if (lastAngle !== null) {
        let delta = angle - lastAngle;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        const mag = Math.abs(delta);
        if (mag > 0.04 && mag < 1.2) {
          stirProgress = Math.min(100, stirProgress + mag * 7.5);
          const deg = (angle * 180) / Math.PI;
          tool.setAttribute("transform", `translate(${Math.cos(angle) * 42}, ${Math.sin(angle) * 20 - 10}) rotate(${deg * 0.15})`);
          stirFood.setAttribute("transform", `rotate(${stirProgress * 7})`);
          if (stirProgress > 45) {
            foodBg.setAttribute("fill", dish.palette.cooked);
          }

          const now = Date.now();
          if (now - lastFeedback > 180) {
            lastFeedback = now;
            if (!isBowl) {
              window.AudioEngine.playSizzle();
              emitSteam(cx, cy - 25);
            } else {
              window.AudioEngine.playWater();
            }
          }

          callbacks.onProgress(Math.round(stirProgress), `Đang đảo đều... ${Math.round(stirProgress)}%`);
          if (stirProgress >= 100) {
            svg.removeEventListener("pointermove", onMove);
            burstSparkle(cx, cy, 18);
            window.AudioEngine.playSparkle();
            setTimeout(() => callbacks.onComplete(), 400);
          }
        }
      }
      lastAngle = angle;
    };

    svg.addEventListener("pointermove", onMove);
    activeCleanup = () => svg.removeEventListener("pointermove", onMove);
  }

  // 4B. HEAT HOLD STAGE
  function renderHeatHoldStage(container, dish, step, isUnlocked, callbacks) {
    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Stove -->
        <rect x="115" y="218" width="330" height="72" rx="18" fill="#D5E3E8" stroke="#4B362A" stroke-width="3.5"/>
        <!-- Flame -->
        <g id="stove-flame" transform="translate(280, 218) scale(0.7)" opacity="${isUnlocked ? 1 : 0.3}">
          <path d="M-45 0 Q-30 -28 -15 0 Q0 -34 15 0 Q30 -28 45 0 Z" fill="#FF8C42"/>
          <path d="M-25 0 Q-12 -18 0 0 Q12 -18 25 0 Z" fill="#FFE066"/>
        </g>
        <!-- Pan -->
        <g transform="translate(280, 172)">
          <rect x="112" y="-12" width="90" height="20" rx="10" fill="#63534A" stroke="#4B362A" stroke-width="3"/>
          <ellipse cx="0" cy="0" rx="124" ry="58" fill="#52525E" stroke="#4B362A" stroke-width="4"/>
          <ellipse id="cook-surface" cx="0" cy="4" rx="98" ry="42" fill="${dish.palette.raw}" stroke="#E0B667" stroke-width="2.5"/>
          <circle cx="-30" cy="0" r="14" fill="${dish.palette.accent}" opacity="0.85"/>
          <circle cx="28" cy="-4" r="12" fill="#FFE89E" opacity="0.9"/>
        </g>
      </svg>
    `;

    if (!isUnlocked) return;

    const holdBtn = document.getElementById("btn-hold-heat");
    const flame = container.querySelector("#stove-flame");
    const surface = container.querySelector("#cook-surface");
    if (holdBtn) holdBtn.classList.remove("hidden");

    let cookPct = 0;
    let holding = false;
    let timer = null;

    const stepTick = () => {
      if (!holding) return;
      cookPct = Math.min(100, cookPct + 2.8);
      flame.setAttribute("transform", `translate(280, 218) scale(${0.85 + Math.sin(cookPct * 0.4) * 0.15})`);
      if (cookPct > 50) {
        surface.setAttribute("fill", dish.palette.cooked);
      }

      const center = getStageClientCenter(surface);
      if (Math.random() < 0.45) emitSteam(center.x, center.y - 20);
      if (Math.random() < 0.35) emitOilDrop(center.x, center.y);
      if (Math.random() < 0.25) window.AudioEngine.playSizzle();

      callbacks.onProgress(Math.round(cookPct), `Đang canh lửa vừa... ${Math.round(cookPct)}%`);
      if (cookPct >= 100) {
        stopHold();
        burstSparkle(center.x, center.y, 18);
        window.AudioEngine.playSparkle();
        setTimeout(() => callbacks.onComplete(), 400);
      }
    };

    const startHold = (e) => {
      e.preventDefault();
      if (cookPct >= 100 || holding) return;
      holding = true;
      window.AudioEngine.playSizzle();
      timer = setInterval(stepTick, 65);
    };

    const stopHold = () => {
      holding = false;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    if (holdBtn) {
      holdBtn.addEventListener("pointerdown", startHold);
      window.addEventListener("pointerup", stopHold);
    }

    activeCleanup = () => {
      stopHold();
      if (holdBtn) {
        holdBtn.removeEventListener("pointerdown", startHold);
        holdBtn.classList.add("hidden");
      }
      window.removeEventListener("pointerup", stopHold);
    };
  }

  // 5. GARNISH STAGE
  function renderGarnishStage(container, dish, step, isUnlocked, callbacks) {
    const spots = [
      { id: "g1", x: 220, y: 155 },
      { id: "g2", x: 280, y: 135 },
      { id: "g3", x: 340, y: 155 }
    ];

    const toppingColor = step.visualKind.includes("herb")
      ? "#4CC46A"
      : step.visualKind.includes("honey")
      ? "#FFC42E"
      : "#FF5E78";

    container.innerHTML = `
      <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
        <!-- Ceramic Plate -->
        <ellipse cx="280" cy="182" rx="165" ry="88" fill="${dish.palette.plate}" stroke="#4B362A" stroke-width="4"/>
        <ellipse cx="280" cy="180" rx="134" ry="66" fill="#FFFDF9" stroke="#E8D8C5" stroke-width="2.5"/>
        <!-- Base cooked dish body -->
        <ellipse cx="280" cy="172" rx="88" ry="44" fill="${dish.palette.cooked}" stroke="#4B362A" stroke-width="3.2"/>
        <!-- Topping spots -->
        ${spots.map((s) => `
          <g class="garnish-spot ${isUnlocked ? "svg-interactive" : ""}" data-id="${s.id}" transform="translate(${s.x}, ${s.y})">
            <circle class="${isUnlocked ? "glow-pulse" : ""}" cx="0" cy="0" r="20" fill="#FFE082" opacity="${isUnlocked ? 0.85 : 0.25}" stroke="#E6A100" stroke-width="2.5" stroke-dasharray="4 3"/>
            <text x="0" y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#8A5600">+</text>
          </g>
        `).join("")}
      </svg>
    `;

    if (!isUnlocked) return;

    let placed = 0;
    container.querySelectorAll(".garnish-spot").forEach((spot) => {
      spot.addEventListener("click", () => {
        if (spot.dataset.done === "true") return;
        spot.dataset.done = "true";
        placed++;
        window.AudioEngine.playSparkle();

        const c = getStageClientCenter(spot);
        burstSparkle(c.x, c.y, 12);

        spot.innerHTML = `
          <g class="anim-bounce">
            <circle cx="0" cy="0" r="14" fill="${toppingColor}" stroke="#4B362A" stroke-width="2.5"/>
            <circle cx="-4" cy="-4" r="3.5" fill="#FFFFFF" opacity="0.7"/>
          </g>
        `;

        const pct = Math.round((placed / spots.length) * 100);
        callbacks.onProgress(pct, `Đã trang trí ${placed}/${spots.length} điểm nhấn!`);
        if (placed >= spots.length) {
          setTimeout(() => callbacks.onComplete(), 420);
        }
      });
    });
  }

  return {
    burstConfetti,
    burstSparkle,
    emitSteam,
    getStageClientCenter,
    renderChefSVG,
    renderDishIllustrationSVG,
    renderClocheSVG,
    renderKitchenStage,
    clearStageHandlers
  };
})();
