/* ==========================================================================
   DECORACIONES NAVIDEÑAS SVG — PERSONALIZACIÓN RÁPIDA
   Modifica colores o activa/desactiva adornos en DECORATION_CONFIG.
   ========================================================================== */
const DECORATION_CONFIG = {
  // Activa o desactiva cada grupo decorativo (true = visible, false = oculto)
  toggles: {
    showGarland: true,
    showTree: true,
    showHolly: true,
    showFloatingHearts: true,
    showTwinkleStars: true
  },

  // Paleta coordinada con el estilo nocturno, pergamino, dorado y vino
  colors: {
    treeDark: '#0f3829',
    treeMid: '#184e39',
    treeHighlight: '#246b4e',
    trunkDark: '#4b2d1d',
    trunkLight: '#6b422b',
    starGold: '#f5d487',
    starCore: '#fff6db',
    garlandWire: '#3e5449',
    lights: ['#f7d988', '#fff3cf', '#d94858', '#68c28c'],
    ornaments: ['#e5be73', '#9d2b3c', '#f5ecdc'],
    heartGold: '#e5be73',
    heartBurgundy: '#a62f40',
    hollyLeafDark: '#194a34',
    hollyLeafLight: '#286b4c',
    hollyBerry: '#a92c3d',
    hollyBerryHighlight: '#e87c8a',
    gifts: [
      { box: '#8f2938', boxShadow: '#6b1b27', ribbon: '#e5be73' },
      { box: '#1b553f', boxShadow: '#123b2b', ribbon: '#f5e1b0' },
      { box: '#c99c49', boxShadow: '#9e762d', ribbon: '#8f2938' }
    ]
  }
};

(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let uidCounter = 0;

  function nextId(prefix) {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        el.setAttribute(key, String(value));
      }
    });
    children.forEach((child) => {
      if (child) el.appendChild(child);
    });
    return el;
  }

  /**
   * Caja de regalo navideña SVG reutilizable (para debajo del árbol o acentos).
   */
  function createGiftBoxSVG(options = {}) {
    const {
      palette = DECORATION_CONFIG.colors.gifts[0],
      width = 44,
      height = 40,
      className = 'svg-gift-box'
    } = options;

    const svg = svgEl('svg', {
      viewBox: '0 0 48 44',
      width,
      height,
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    svg.appendChild(createGiftGroup(0, 0, palette));
    return svg;
  }

  function createGiftGroup(tx, ty, palette) {
    const g = svgEl('g', { transform: `translate(${tx}, ${ty})` });

    // Sombra suave
    g.appendChild(
      svgEl('ellipse', {
        cx: 24,
        cy: 41,
        rx: 18,
        ry: 3,
        fill: 'rgba(4, 11, 9, 0.35)'
      })
    );

    // Cuerpo de la caja
    g.appendChild(
      svgEl('rect', {
        x: 8,
        y: 15,
        width: 32,
        height: 25,
        rx: 3,
        fill: palette.box
      })
    );

    // Sombra lateral para volumen
    g.appendChild(
      svgEl('rect', {
        x: 26,
        y: 15,
        width: 14,
        height: 25,
        rx: 2,
        fill: palette.boxShadow,
        opacity: '0.45'
      })
    );

    // Tapa
    g.appendChild(
      svgEl('rect', {
        x: 6,
        y: 11,
        width: 36,
        height: 7,
        rx: 2.5,
        fill: palette.box,
        stroke: 'rgba(255,255,255,0.12)',
        'stroke-width': '0.6'
      })
    );

    // Cinta vertical y horizontal
    g.appendChild(
      svgEl('rect', {
        x: 21.5,
        y: 11,
        width: 5,
        height: 29,
        fill: palette.ribbon
      })
    );
    g.appendChild(
      svgEl('rect', {
        x: 8,
        y: 25,
        width: 32,
        height: 4,
        fill: palette.ribbon,
        opacity: '0.92'
      })
    );

    // Lazo superior
    g.appendChild(
      svgEl('path', {
        d: 'M24 11 C18 3, 11 6, 15 11 Z',
        fill: palette.ribbon
      })
    );
    g.appendChild(
      svgEl('path', {
        d: 'M24 11 C30 3, 37 6, 33 11 Z',
        fill: palette.ribbon
      })
    );
    g.appendChild(
      svgEl('circle', {
        cx: 24,
        cy: 11,
        r: 2.6,
        fill: palette.ribbon
      })
    );

    return g;
  }

  /**
   * Corazón estilizado SVG (dorado o vino).
   */
  function createHeartOrnamentSVG(options = {}) {
    const {
      variant = 'gold',
      size = 24,
      className = 'svg-heart-ornament'
    } = options;

    const gradId = nextId('heart-grad');
    const c = DECORATION_CONFIG.colors;
    const baseColor = variant === 'burgundy' ? c.heartBurgundy : c.heartGold;
    const highlightColor = variant === 'burgundy' ? '#d96474' : '#fff0c2';

    const svg = svgEl('svg', {
      viewBox: '0 0 32 32',
      width: size,
      height: size,
      class: `${className} ${className}--${variant}`,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    const defs = svgEl('defs', {}, [
      svgEl('linearGradient', { id: gradId, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': highlightColor }),
        svgEl('stop', { offset: '65%', 'stop-color': baseColor }),
        svgEl('stop', { offset: '100%', 'stop-color': baseColor })
      ])
    ]);

    const heartPath = svgEl('path', {
      d: 'M16 27.5 C16 27.5 4.5 20.2 4.5 11.8 C4.5 7.9 7.6 5 11.3 5 C13.6 5 15.2 6.2 16 7.6 C16.8 6.2 18.4 5 20.7 5 C24.4 5 27.5 7.9 27.5 11.8 C27.5 20.2 16 27.5 16 27.5 Z',
      fill: `url(#${gradId})`,
      stroke: 'rgba(255, 248, 228, 0.45)',
      'stroke-width': '0.9'
    });

    const gloss = svgEl('path', {
      d: 'M9.5 9.2 C10.4 8 11.9 7.7 13 8.3',
      fill: 'none',
      stroke: 'rgba(255, 255, 255, 0.65)',
      'stroke-width': '1.4',
      'stroke-linecap': 'round'
    });

    svg.appendChild(defs);
    svg.appendChild(heartPath);
    svg.appendChild(gloss);
    return svg;
  }

  /**
   * Árbol de Navidad animado completo: capas con gradientes, estrella pulsante,
   * guirnalda de luces titilantes, esferas, mini corazones, tronco y regalos.
   */
  function createChristmasTreeSVG(options = {}) {
    const { className = 'svg-christmas-tree' } = options;
    const c = DECORATION_CONFIG.colors;

    const pineGradId = nextId('pine-grad');
    const pineGlowId = nextId('pine-glow');
    const starGlowId = nextId('star-glow');
    const trunkGradId = nextId('trunk-grad');

    const svg = svgEl('svg', {
      viewBox: '0 0 260 320',
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    // Definiciones de gradientes
    const defs = svgEl('defs', {}, [
      svgEl('linearGradient', { id: pineGradId, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': c.treeHighlight }),
        svgEl('stop', { offset: '55%', 'stop-color': c.treeMid }),
        svgEl('stop', { offset: '100%', 'stop-color': c.treeDark })
      ]),
      svgEl('radialGradient', { id: pineGlowId, cx: '50%', cy: '45%', r: '55%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': 'rgba(229, 190, 115, 0.22)' }),
        svgEl('stop', { offset: '70%', 'stop-color': 'rgba(229, 190, 115, 0.04)' }),
        svgEl('stop', { offset: '100%', 'stop-color': 'rgba(229, 190, 115, 0)' })
      ]),
      svgEl('radialGradient', { id: starGlowId, cx: '50%', cy: '50%', r: '50%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': 'rgba(255, 244, 204, 0.95)' }),
        svgEl('stop', { offset: '45%', 'stop-color': 'rgba(229, 190, 115, 0.45)' }),
        svgEl('stop', { offset: '100%', 'stop-color': 'rgba(229, 190, 115, 0)' })
      ]),
      svgEl('linearGradient', { id: trunkGradId, x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, [
        svgEl('stop', { offset: '0%', 'stop-color': c.trunkDark }),
        svgEl('stop', { offset: '45%', 'stop-color': c.trunkLight }),
        svgEl('stop', { offset: '100%', 'stop-color': c.trunkDark })
      ])
    ]);
    svg.appendChild(defs);

    // Resplandor ambiental cálido detrás del árbol
    svg.appendChild(
      svgEl('ellipse', {
        cx: 130,
        cy: 158,
        rx: 108,
        ry: 122,
        fill: `url(#${pineGlowId})`
      })
    );

    // Suelo nevado / base suave
    svg.appendChild(
      svgEl('ellipse', {
        cx: 130,
        cy: 296,
        rx: 98,
        ry: 12,
        fill: 'rgba(250, 245, 235, 0.14)'
      })
    );

    // Grupo con balanceo muy suave del árbol
    const treeMotionGroup = svgEl('g', { class: 'tree-sway-group' });

    // Tronco
    treeMotionGroup.appendChild(
      svgEl('rect', {
        x: 117,
        y: 244,
        width: 26,
        height: 44,
        rx: 4,
        fill: `url(#${trunkGradId})`
      })
    );

    // 4 niveles de follaje con borde festoneado y profundidad
    const tiers = [
      'M130 166 C92 174, 52 214, 34 252 C68 242, 98 258, 130 250 C162 258, 192 242, 226 252 C208 214, 168 174, 130 166 Z',
      'M130 124 C96 132, 66 168, 50 202 C78 194, 104 208, 130 200 C156 208, 182 194, 210 202 C194 168, 164 132, 130 124 Z',
      'M130 82 C104 92, 80 122, 66 154 C90 147, 110 158, 130 152 C150 158, 170 147, 194 154 C180 122, 156 92, 130 82 Z',
      'M130 42 C113 56, 94 82, 82 108 C100 102, 116 112, 130 107 C144 112, 160 102, 178 108 C166 82, 147 56, 130 42 Z'
    ];

    tiers.forEach((d, idx) => {
      // Sombra sutil debajo de cada capa
      treeMotionGroup.appendChild(
        svgEl('path', {
          d,
          transform: 'translate(0, 4)',
          fill: 'rgba(6, 20, 14, 0.42)'
        })
      );
      treeMotionGroup.appendChild(
        svgEl('path', {
          d,
          fill: `url(#${pineGradId})`,
          stroke: 'rgba(229, 190, 115, 0.24)',
          'stroke-width': idx === 3 ? '1' : '0.8'
        })
      );
    });

    // Guirnaldas doradas / cables curvos sobre las ramas
    const garlands = [
      'M90 98 Q130 116 170 98',
      'M72 144 Q130 168 188 144',
      'M56 192 Q130 220 204 192',
      'M42 238 Q130 266 218 238'
    ];
    garlands.forEach((d) => {
      treeMotionGroup.appendChild(
        svgEl('path', {
          d,
          fill: 'none',
          stroke: 'rgba(229, 190, 115, 0.48)',
          'stroke-width': '1.6',
          'stroke-linecap': 'round',
          'stroke-dasharray': '3 3'
        })
      );
    });

    // Luces titilantes escalonadas
    const bulbs = [
      { x: 102, y: 102, c: 0, delay: '0s', dur: '2.4s' },
      { x: 130, y: 107, c: 1, delay: '0.5s', dur: '2.8s' },
      { x: 158, y: 102, c: 2, delay: '1.1s', dur: '2.3s' },

      { x: 82, y: 147, c: 1, delay: '0.3s', dur: '2.6s' },
      { x: 112, y: 155, c: 2, delay: '0.9s', dur: '2.2s' },
      { x: 148, y: 155, c: 0, delay: '1.4s', dur: '2.9s' },
      { x: 178, y: 147, c: 3, delay: '0.7s', dur: '2.5s' },

      { x: 68, y: 196, c: 2, delay: '0.2s', dur: '2.7s' },
      { x: 98, y: 204, c: 0, delay: '1.2s', dur: '2.3s' },
      { x: 130, y: 208, c: 1, delay: '0.6s', dur: '2.5s' },
      { x: 162, y: 204, c: 3, delay: '1.5s', dur: '2.4s' },
      { x: 192, y: 196, c: 0, delay: '0.8s', dur: '2.8s' },

      { x: 54, y: 241, c: 0, delay: '0.4s', dur: '2.5s' },
      { x: 88, y: 248, c: 3, delay: '1.0s', dur: '2.2s' },
      { x: 122, y: 253, c: 2, delay: '1.7s', dur: '2.7s' },
      { x: 156, y: 250, c: 1, delay: '0.2s', dur: '2.6s' },
      { x: 188, y: 244, c: 0, delay: '1.3s', dur: '2.4s' }
    ];

    bulbs.forEach((b) => {
      const color = c.lights[b.c % c.lights.length];
      const bulbGroup = svgEl('g', {
        class: 'tree-bulb',
        style: `--twinkle-delay: ${b.delay}; --twinkle-duration: ${b.dur};`
      });
      bulbGroup.appendChild(
        svgEl('circle', {
          cx: b.x,
          cy: b.y,
          r: 6.5,
          fill: color,
          opacity: '0.28'
        })
      );
      bulbGroup.appendChild(
        svgEl('circle', {
          cx: b.x,
          cy: b.y,
          r: 3.1,
          fill: color
        })
      );
      treeMotionGroup.appendChild(bulbGroup);
    });

    // Esferas brillantes (doradas, vino y perla)
    const baubles = [
      { x: 118, y: 84, r: 4.5, color: c.ornaments[0], delay: '0.2s' },
      { x: 146, y: 92, r: 4.2, color: c.ornaments[1], delay: '0.9s' },
      { x: 96, y: 128, r: 5.2, color: c.ornaments[1], delay: '0.5s' },
      { x: 162, y: 132, r: 5.0, color: c.ornaments[2], delay: '1.3s' },
      { x: 84, y: 176, r: 5.6, color: c.ornaments[0], delay: '0.8s' },
      { x: 136, y: 182, r: 5.8, color: c.ornaments[1], delay: '1.6s' },
      { x: 176, y: 178, r: 5.2, color: c.ornaments[0], delay: '0.4s' },
      { x: 74, y: 224, r: 6.0, color: c.ornaments[2], delay: '1.1s' },
      { x: 114, y: 230, r: 5.8, color: c.ornaments[0], delay: '0.3s' },
      { x: 168, y: 228, r: 6.0, color: c.ornaments[1], delay: '1.4s' }
    ];

    baubles.forEach((orb) => {
      const g = svgEl('g', {
        class: 'tree-bauble',
        style: `--gleam-delay: ${orb.delay};`
      });
      g.appendChild(
        svgEl('circle', {
          cx: orb.x,
          cy: orb.y,
          r: orb.r,
          fill: orb.color,
          stroke: 'rgba(255, 250, 238, 0.35)',
          'stroke-width': '0.6'
        })
      );
      g.appendChild(
        svgEl('circle', {
          cx: orb.x - orb.r * 0.32,
          cy: orb.y - orb.r * 0.32,
          r: orb.r * 0.28,
          fill: 'rgba(255, 255, 255, 0.72)'
        })
      );
      treeMotionGroup.appendChild(g);
    });

    // Mini corazones románticos colgando del árbol
    const miniHearts = [
      { x: 130, y: 129, scale: 0.42, fill: c.heartBurgundy },
      { x: 108, y: 174, scale: 0.46, fill: c.heartGold },
      { x: 152, y: 218, scale: 0.48, fill: c.heartBurgundy }
    ];

    miniHearts.forEach((h) => {
      treeMotionGroup.appendChild(
        svgEl('path', {
          d: 'M16 27.5 C16 27.5 4.5 20.2 4.5 11.8 C4.5 7.9 7.6 5 11.3 5 C13.6 5 15.2 6.2 16 7.6 C16.8 6.2 18.4 5 20.7 5 C24.4 5 27.5 7.9 27.5 11.8 C27.5 20.2 16 27.5 16 27.5 Z',
          fill: h.fill,
          stroke: 'rgba(255, 245, 224, 0.5)',
          'stroke-width': '1.2',
          transform: `translate(${h.x - 16 * h.scale}, ${h.y - 16 * h.scale}) scale(${h.scale})`
        })
      );
    });

    // Estrella superior con halo pulsante
    const starGroup = svgEl('g', { class: 'tree-star-group' });
    starGroup.appendChild(
      svgEl('circle', {
        cx: 130,
        cy: 30,
        r: 22,
        fill: `url(#${starGlowId})`,
        class: 'tree-star-halo'
      })
    );
    starGroup.appendChild(
      svgEl('path', {
        d: 'M130 12 L134.8 22.8 L146.5 24 L137.7 31.8 L140.2 43.3 L130 37.2 L119.8 43.3 L122.3 31.8 L113.5 24 L125.2 22.8 Z',
        fill: c.starGold,
        stroke: c.starCore,
        'stroke-width': '0.9',
        class: 'tree-star'
      })
    );
    starGroup.appendChild(
      svgEl('circle', {
        cx: 130,
        cy: 29,
        r: 3.4,
        fill: c.starCore
      })
    );
    treeMotionGroup.appendChild(starGroup);

    svg.appendChild(treeMotionGroup);

    // 3 cajitas de regalo debajo del árbol
    const giftsLayer = svgEl('g', { class: 'tree-gifts-layer' }, [
      createGiftGroup(54, 260, c.gifts[0]),
      createGiftGroup(160, 262, c.gifts[1]),
      createGiftGroup(108, 267, c.gifts[2])
    ]);
    svg.appendChild(giftsLayer);

    return svg;
  }

  /**
   * Guirnalda superior de luces navideñas adaptable (móvil a desktop).
   * Usa arcos cuadráticos explícitos para que cada foco nazca exactamente
   * sobre el cable y nada se recorte en ningún ancho de pantalla.
   */
  function createFairyGarlandSVG(options = {}) {
    const {
      className = 'svg-fairy-garland',
      viewportWidth = Math.max(window.innerWidth || 390, 320)
    } = options;
    const c = DECORATION_CONFIG.colors;

    const width = Math.round(viewportWidth);
    const height = width >= 1024 ? 78 : width >= 768 ? 72 : 66;
    const topY = width >= 768 ? 10 : 8;
    const sagY = width >= 1024 ? 42 : width >= 768 ? 38 : 34;
    const targetSpan = width >= 1024 ? 220 : width >= 768 ? 190 : 145;
    const archCount = Math.max(3, Math.round(width / targetSpan));
    const archWidth = width / archCount;

    const svg = svgEl('svg', {
      viewBox: `0 0 ${width} ${height}`,
      preserveAspectRatio: 'xMidYMin meet',
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    const wireParts = [`M 0 ${topY}`];
    const accentParts = [`M 0 ${topY + 4}`];
    const bulbs = [];

    for (let i = 0; i < archCount; i += 1) {
      const x0 = i * archWidth;
      const x2 = (i + 1) * archWidth;
      const cx = (x0 + x2) / 2;
      const cy = sagY;

      wireParts.push(`Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${topY}`);
      accentParts.push(`Q ${cx.toFixed(1)} ${(cy + 4).toFixed(1)} ${x2.toFixed(1)} ${topY + 4}`);

      // Posiciones exactas sobre la curva cuadrática B(t)
      const tSamples = archWidth >= 170 ? [0.22, 0.5, 0.78] : [0.25, 0.5, 0.75];
      tSamples.forEach((t) => {
        const omt = 1 - t;
        const bx = omt * omt * x0 + 2 * omt * t * cx + t * t * x2;
        const by = omt * omt * topY + 2 * omt * t * cy + t * t * topY;
        bulbs.push({ x: bx, y: by });
      });
    }

    svg.appendChild(
      svgEl('path', {
        d: wireParts.join(' '),
        fill: 'none',
        stroke: c.garlandWire,
        'stroke-width': '2.2',
        'stroke-linecap': 'round'
      })
    );
    svg.appendChild(
      svgEl('path', {
        d: accentParts.join(' '),
        fill: 'none',
        stroke: 'rgba(229, 190, 115, 0.34)',
        'stroke-width': '1.2',
        'stroke-linecap': 'round'
      })
    );

    bulbs.forEach((pt, idx) => {
      const color = c.lights[idx % c.lights.length];
      const delay = `${((idx * 0.37) % 2.4).toFixed(2)}s`;
      const dur = `${(2.2 + (idx % 4) * 0.35).toFixed(2)}s`;
      const drop = width >= 768 ? 5 : 4;
      const bulbCy = pt.y + drop + 5;

      const g = svgEl('g', {
        class: 'garland-bulb',
        style: `--twinkle-delay: ${delay}; --twinkle-duration: ${dur};`
      });

      // Casquillo y cordoncillo pegados al cable
      g.appendChild(
        svgEl('line', {
          x1: pt.x.toFixed(1),
          y1: pt.y.toFixed(1),
          x2: pt.x.toFixed(1),
          y2: (pt.y + drop).toFixed(1),
          stroke: c.garlandWire,
          'stroke-width': '1.6'
        })
      );
      g.appendChild(
        svgEl('rect', {
          x: (pt.x - 2.1).toFixed(1),
          y: (pt.y + drop - 0.5).toFixed(1),
          width: '4.2',
          height: '3',
          rx: '1',
          fill: '#2b3d35'
        })
      );
      // Halo cálido contenido dentro del viewBox
      g.appendChild(
        svgEl('circle', {
          cx: pt.x.toFixed(1),
          cy: bulbCy.toFixed(1),
          r: width >= 768 ? 11.5 : 9.5,
          fill: color,
          opacity: '0.24'
        })
      );
      // Bombilla
      g.appendChild(
        svgEl('ellipse', {
          cx: pt.x.toFixed(1),
          cy: bulbCy.toFixed(1),
          rx: width >= 768 ? 4.2 : 3.6,
          ry: width >= 768 ? 5.6 : 4.9,
          fill: color
        })
      );
      // Reflejo
      g.appendChild(
        svgEl('circle', {
          cx: (pt.x - 1.2).toFixed(1),
          cy: (bulbCy - 1.6).toFixed(1),
          r: 1.25,
          fill: 'rgba(255,255,255,0.78)'
        })
      );

      svg.appendChild(g);
    });

    return svg;
  }

  /**
   * Ramita de acebo (holly) con hojas dentadas y bayas rojas para esquinas.
   */
  function createHollySprigSVG(options = {}) {
    const { size = 46, className = 'svg-holly-sprig' } = options;
    const c = DECORATION_CONFIG.colors;

    const svg = svgEl('svg', {
      viewBox: '0 0 64 64',
      width: size,
      height: size,
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    // Hoja 1 (izquierda)
    svg.appendChild(
      svgEl('path', {
        d: 'M24 28 C16 20, 8 18, 6 10 C14 10, 20 8, 28 16 C30 20, 28 25, 24 28 Z',
        fill: c.hollyLeafDark,
        stroke: 'rgba(229, 190, 115, 0.35)',
        'stroke-width': '0.8'
      })
    );
    svg.appendChild(
      svgEl('path', {
        d: 'M10 13 L23 25',
        stroke: 'rgba(229, 190, 115, 0.45)',
        'stroke-width': '0.9',
        'stroke-linecap': 'round'
      })
    );

    // Hoja 2 (derecha)
    svg.appendChild(
      svgEl('path', {
        d: 'M28 27 C34 18, 42 14, 52 14 C48 22, 46 28, 36 33 C32 34, 29 31, 28 27 Z',
        fill: c.hollyLeafLight,
        stroke: 'rgba(229, 190, 115, 0.35)',
        'stroke-width': '0.8'
      })
    );
    svg.appendChild(
      svgEl('path', {
        d: 'M48 16 L31 29',
        stroke: 'rgba(229, 190, 115, 0.45)',
        'stroke-width': '0.9',
        'stroke-linecap': 'round'
      })
    );

    // Hoja 3 (inferior)
    svg.appendChild(
      svgEl('path', {
        d: 'M24 31 C16 34, 10 42, 10 50 C18 48, 25 46, 30 37 C30 33, 27 30, 24 31 Z',
        fill: c.hollyLeafLight,
        stroke: 'rgba(229, 190, 115, 0.35)',
        'stroke-width': '0.8'
      })
    );
    svg.appendChild(
      svgEl('path', {
        d: 'M13 46 L25 34',
        stroke: 'rgba(229, 190, 115, 0.45)',
        'stroke-width': '0.9',
        'stroke-linecap': 'round'
      })
    );

    // Bayas rojas brillantes
    const berries = [
      { cx: 24, cy: 27, r: 4.3 },
      { cx: 31, cy: 31, r: 4.0 },
      { cx: 24, cy: 34, r: 3.8 }
    ];
    berries.forEach((b) => {
      svg.appendChild(
        svgEl('circle', {
          cx: b.cx,
          cy: b.cy,
          r: b.r,
          fill: c.hollyBerry,
          stroke: 'rgba(85, 16, 25, 0.45)',
          'stroke-width': '0.7'
        })
      );
      svg.appendChild(
        svgEl('circle', {
          cx: b.cx - 1.3,
          cy: b.cy - 1.3,
          r: 1.2,
          fill: c.hollyBerryHighlight
        })
      );
    });

    return svg;
  }

  /**
   * Separador elegante navideño con corazón/estrella central y líneas doradas.
   */
  function createDividerSVG(options = {}) {
    const { variant = 'star-heart', className = 'svg-divider' } = options;
    const c = DECORATION_CONFIG.colors;

    const svg = svgEl('svg', {
      viewBox: '0 0 260 28',
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    // Líneas laterales con pequeños rombos
    svg.appendChild(
      svgEl('line', {
        x1: 12,
        y1: 14,
        x2: 102,
        y2: 14,
        stroke: 'rgba(143, 41, 56, 0.42)',
        'stroke-width': '1'
      })
    );
    svg.appendChild(
      svgEl('line', {
        x1: 158,
        y1: 14,
        x2: 248,
        y2: 14,
        stroke: 'rgba(143, 41, 56, 0.42)',
        'stroke-width': '1'
      })
    );

    [106, 154].forEach((cx) => {
      svg.appendChild(
        svgEl('circle', {
          cx,
          cy: 14,
          r: 2.1,
          fill: c.heartGold
        })
      );
    });

    if (variant === 'heart') {
      svg.appendChild(
        svgEl('path', {
          d: 'M130 22 C130 22 121 16.2 121 10.6 C121 7.6 123.4 5.5 126.2 5.5 C128 5.5 129.3 6.5 130 7.7 C130.7 6.5 132 5.5 133.8 5.5 C136.6 5.5 139 7.6 139 10.6 C139 16.2 130 22 130 22 Z',
          fill: c.heartBurgundy,
          stroke: c.heartGold,
          'stroke-width': '0.9'
        })
      );
    } else {
      // Estrella con pequeño corazón interior
      svg.appendChild(
        svgEl('path', {
          d: 'M130 3 L132.9 10.6 L141 14 L132.9 17.4 L130 25 L127.1 17.4 L119 14 L127.1 10.6 Z',
          fill: c.heartBurgundy
        })
      );
      svg.appendChild(
        svgEl('circle', {
          cx: 130,
          cy: 14,
          r: 2.3,
          fill: c.heartGold
        })
      );
    }

    return svg;
  }

  /**
   * Estrellas parpadeantes SVG para el cielo nocturno de fondo.
   */
  function createTwinkleStarsSVG(options = {}) {
    const { className = 'svg-twinkle-stars' } = options;
    const svg = svgEl('svg', {
      viewBox: '0 0 1200 720',
      preserveAspectRatio: 'xMidYMid slice',
      class: className,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    const stars = [
      { x: 85, y: 95, s: 7, d: '0s', t: '3.1s' },
      { x: 210, y: 165, s: 5, d: '1.1s', t: '2.7s' },
      { x: 340, y: 78, s: 6, d: '0.5s', t: '3.4s' },
      { x: 470, y: 140, s: 4.5, d: '1.8s', t: '2.9s' },
      { x: 640, y: 88, s: 6.5, d: '0.8s', t: '3.2s' },
      { x: 790, y: 150, s: 5, d: '1.4s', t: '2.6s' },
      { x: 930, y: 92, s: 7.5, d: '0.3s', t: '3.6s' },
      { x: 1090, y: 170, s: 5.5, d: '1.9s', t: '2.8s' },
      { x: 130, y: 390, s: 5, d: '0.7s', t: '3.3s' },
      { x: 1060, y: 420, s: 6, d: '1.2s', t: '3.0s' },
      { x: 190, y: 610, s: 6, d: '1.6s', t: '2.9s' },
      { x: 990, y: 600, s: 5.5, d: '0.4s', t: '3.5s' }
    ];

    stars.forEach((st) => {
      svg.appendChild(
        svgEl('path', {
          d: `M${st.x} ${st.y - st.s} L${st.x + st.s * 0.28} ${st.y - st.s * 0.28} L${st.x + st.s} ${st.y} L${st.x + st.s * 0.28} ${st.y + st.s * 0.28} L${st.x} ${st.y + st.s} L${st.x - st.s * 0.28} ${st.y + st.s * 0.28} L${st.x - st.s} ${st.y} L${st.x - st.s * 0.28} ${st.y - st.s * 0.28} Z`,
          fill: DECORATION_CONFIG.colors.starGold,
          class: 'sky-star',
          style: `--twinkle-delay: ${st.d}; --twinkle-duration: ${st.t};`
        })
      );
    });

    return svg;
  }

  /**
   * Monta corazones flotantes sutiles en un contenedor dado.
   */
  function mountFloatingHearts(container) {
    const spots = [
      { left: '8%', top: '26%', variant: 'gold', size: 18, delay: '0s', dur: '8s' },
      { left: '89%', top: '24%', variant: 'burgundy', size: 20, delay: '1.5s', dur: '9s' },
      { left: '12%', top: '68%', variant: 'burgundy', size: 16, delay: '2.8s', dur: '10s' },
      { left: '87%', top: '66%', variant: 'gold', size: 19, delay: '0.9s', dur: '8.5s' }
    ];

    spots.forEach((spot) => {
      const wrap = document.createElement('span');
      wrap.className = 'floating-heart-item';
      wrap.style.left = spot.left;
      wrap.style.top = spot.top;
      wrap.style.setProperty('--float-delay', spot.delay);
      wrap.style.setProperty('--float-duration', spot.dur);
      wrap.appendChild(createHeartOrnamentSVG({ variant: spot.variant, size: spot.size }));
      container.appendChild(wrap);
    });
  }

  /**
   * Hidrata automáticamente los contenedores [data-svg="..."] del DOM.
   */
  function mountDecorations() {
    const { toggles } = DECORATION_CONFIG;

    document.querySelectorAll('[data-svg]').forEach((container) => {
      const type = container.getAttribute('data-svg');
      container.textContent = '';

      if (type === 'fairy-garland' && toggles.showGarland) {
        container.appendChild(createFairyGarlandSVG());
      } else if (type === 'christmas-tree' && toggles.showTree) {
        container.appendChild(createChristmasTreeSVG());
      } else if (type === 'holly-sprig' && toggles.showHolly) {
        const size = Number(container.getAttribute('data-size')) || 46;
        container.appendChild(createHollySprigSVG({ size }));
      } else if (type === 'heart-ornament') {
        const variant = container.getAttribute('data-variant') || 'gold';
        const size = Number(container.getAttribute('data-size')) || 22;
        container.appendChild(createHeartOrnamentSVG({ variant, size }));
      } else if (type === 'gift-box') {
        const idx = Number(container.getAttribute('data-palette')) || 0;
        const palette = DECORATION_CONFIG.colors.gifts[idx % DECORATION_CONFIG.colors.gifts.length];
        container.appendChild(createGiftBoxSVG({ palette }));
      } else if (type === 'divider') {
        const variant = container.getAttribute('data-variant') || 'star-heart';
        container.appendChild(createDividerSVG({ variant }));
      } else if (type === 'twinkle-stars' && toggles.showTwinkleStars) {
        container.appendChild(createTwinkleStarsSVG());
      } else if (type === 'floating-hearts' && toggles.showFloatingHearts) {
        mountFloatingHearts(container);
      }
    });
  }

  window.ChristmasDecorations = {
    DECORATION_CONFIG,
    createChristmasTreeSVG,
    createFairyGarlandSVG,
    createHollySprigSVG,
    createHeartOrnamentSVG,
    createGiftBoxSVG,
    createTwinkleStarsSVG,
    createDividerSVG,
    mountDecorations
  };

  let lastGarlandWidth = 0;
  let garlandResizeTimer = null;

  function renderGarlandsIfNeeded(force = false) {
    if (!DECORATION_CONFIG.toggles.showGarland) return;
    const width = Math.max(window.innerWidth || 390, 320);
    if (!force && Math.abs(width - lastGarlandWidth) < 24) return;
    lastGarlandWidth = width;
    document.querySelectorAll('[data-svg="fairy-garland"]').forEach((container) => {
      container.textContent = '';
      container.appendChild(createFairyGarlandSVG({ viewportWidth: width }));
    });
  }

  window.addEventListener('resize', () => {
    window.clearTimeout(garlandResizeTimer);
    garlandResizeTimer = window.setTimeout(() => renderGarlandsIfNeeded(false), 160);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountDecorations();
      lastGarlandWidth = Math.max(window.innerWidth || 390, 320);
    });
  } else {
    mountDecorations();
    lastGarlandWidth = Math.max(window.innerWidth || 390, 320);
  }
})();
