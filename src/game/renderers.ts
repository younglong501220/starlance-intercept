/**
 * Starlance Intercept - canvas vector renderers (original ship designs)
 * Pure procedural drawing with zero external images.
 */

import {
  PlayerFighter,
  EnemyFighter,
  LaserBeam,
  ProtonTorpedo,
  PowerupItem,
  SpaceParticle,
  Shockwave,
  AsteroidItem,
  PilotCallsign,
} from './types';

// Pilot squadron paint schemes
export const SQUADRON_COLORS: Record<PilotCallsign, { stripe: string; glow: string; name: string }> = {
  'red-five': { stripe: '#e84118', glow: '#ff3838', name: 'Crimson One (Captain Rin)' },
  'rogue-leader': { stripe: '#e67e22', glow: '#f39c12', name: 'Ember Lead (Jax)' },
  'gold-leader': { stripe: '#f1c40f', glow: '#ffeaa7', name: 'Sunflare Lead (Mira)' },
  'phoenix-one': { stripe: '#9b59b6', glow: '#8e44ad', name: 'Violet Wing (Sora)' },
};

/**
 * Render the player's Sparrow interceptor
 */
export function drawXWing(
  ctx: CanvasRenderingContext2D,
  player: PlayerFighter,
  pilot: PilotCallsign = 'red-five'
) {
  const scheme = SQUADRON_COLORS[pilot] || SQUADRON_COLORS['red-five'];

  ctx.save();
  ctx.translate(player.x, player.y);

  // Banking tilt rotation effect
  const rollAngle = player.tilt * 0.15;
  ctx.rotate(rollAngle);

  // Deflector shield bubble
  if (player.shieldAbilityActive) {
    const shieldPulse = Math.sin(Date.now() * 0.01) * 3;
    const shieldRadius = 38 + shieldPulse;
    ctx.save();
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#00d2ff';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(0, 0, shieldRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
    ctx.fill();

    // Hex shield grid lines
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    for (let a = 0; a < 6; a++) {
      const angle = (a * Math.PI) / 3 + Date.now() * 0.002;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * (shieldRadius - 8), Math.sin(angle) * (shieldRadius - 8));
      ctx.lineTo(Math.cos(angle) * shieldRadius, Math.sin(angle) * shieldRadius);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Original "Sparrow" interceptor: forward-swept wings, central spine, twin canards
  const flameLength = (Math.random() * 14 + 14) * (player.hyperLaserActive ? 1.5 : 1);
  const thrusterColor = player.hyperLaserActive ? '#00d2ff' : '#ff7b00';
  const glowColor = player.hyperLaserActive ? '#00ffff' : '#ff3300';

  // Single central exhaust
  ctx.save();
  ctx.fillStyle = thrusterColor;
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(-4, 16);
  ctx.lineTo(0, 16 + flameLength);
  ctx.lineTo(4, 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Forward-swept wings
  ctx.fillStyle = '#cfd8dc';
  ctx.strokeStyle = '#455a64';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-4, 8);
  ctx.lineTo(-26, -6);
  ctx.lineTo(-24, 2);
  ctx.lineTo(-6, 16);
  ctx.closePath();
  ctx.moveTo(4, 8);
  ctx.lineTo(26, -6);
  ctx.lineTo(24, 2);
  ctx.lineTo(6, 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Squadron stripe on wing tips
  ctx.fillStyle = scheme.stripe;
  ctx.fillRect(-26, -6, 4, 6);
  ctx.fillRect(22, -6, 4, 6);

  // Twin canards near the nose
  ctx.fillStyle = '#90a4ae';
  ctx.beginPath();
  ctx.moveTo(-3, -14);
  ctx.lineTo(-11, -8);
  ctx.lineTo(-3, -9);
  ctx.closePath();
  ctx.moveTo(3, -14);
  ctx.lineTo(11, -8);
  ctx.lineTo(3, -9);
  ctx.closePath();
  ctx.fill();

  // Central spine / fuselage
  ctx.fillStyle = '#eceff1';
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.lineTo(5, -10);
  ctx.lineTo(5, 16);
  ctx.lineTo(-5, 16);
  ctx.lineTo(-5, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = scheme.stripe;
  ctx.fillRect(-1, -4, 2, 16);

  // Canopy
  ctx.fillStyle = '#00d2d3';
  ctx.beginPath();
  ctx.ellipse(0, -8, 2.5, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Co-pilot bot dome (rotating sensor)
  ctx.fillStyle = '#f39c12';
  ctx.beginPath();
  ctx.arc(0, 8, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c3e50';
  ctx.beginPath();
  ctx.arc(Math.sin(player.botAngle) * 1.2, 7.5, 0.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render Raider Scout (crescent blade ship)
 */
export function drawTieFighter(ctx: CanvasRenderingContext2D, enemy: EnemyFighter) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  // Crescent hull
  ctx.fillStyle = '#7f1d1d';
  ctx.strokeStyle = '#fca5a5';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -4, 18, Math.PI * 0.15, Math.PI * 0.85);
  ctx.arc(0, -10, 14, Math.PI * 0.8, Math.PI * 0.2, true);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Core pod
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(6, 2);
  ctx.lineTo(0, -4);
  ctx.lineTo(-6, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f87171';
  ctx.fillRect(-1.5, 3, 3, 5);
  ctx.restore();
}

/**
 * Render Raider Lancer (three-fin arrowhead)
 */
export function drawTieInterceptor(ctx: CanvasRenderingContext2D, enemy: EnemyFighter) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  ctx.fillStyle = '#4c1d95';
  ctx.strokeStyle = '#c4b5fd';
  ctx.lineWidth = 1.2;
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath();
    ctx.moveTo(dx, 18);
    ctx.lineTo(dx + 4, -10);
    ctx.lineTo(dx - 4, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#a78bfa';
  ctx.fillRect(-14, -12, 28, 4);
  ctx.fillStyle = '#ede9fe';
  ctx.beginPath();
  ctx.arc(0, 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Render Raider Hauler (twin-pod bomber barge)
 */
export function drawTieBomber(ctx: CanvasRenderingContext2D, enemy: EnemyFighter) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  ctx.fillStyle = '#374151';
  ctx.strokeStyle = '#9ca3af';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(-20, -12, 12, 28, 6);
  ctx.roundRect(8, -12, 12, 28, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#6b7280';
  ctx.fillRect(-8, -2, 16, 8);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(-16, 10, 4, 4);
  ctx.fillRect(12, 10, 4, 4);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(0, 2, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Render Raider Warlord (ring-winged command ship, boss)
 */
export function drawTieAdvanced(ctx: CanvasRenderingContext2D, enemy: EnemyFighter) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  // Spinning outer ring
  ctx.strokeStyle = '#b91c1c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fecaca';
  ctx.lineWidth = 1.5;
  const spin = Date.now() * 0.004;
  for (let k = 0; k < 4; k++) {
    const ang = spin + (k * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * 10, Math.sin(ang) * 10);
    ctx.lineTo(Math.cos(ang) * 24, Math.sin(ang) * 24);
    ctx.stroke();
  }
  // Hull
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(10, 0);
  ctx.lineTo(0, -14);
  ctx.lineTo(-10, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.shadowColor = '#ef4444';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Boss HP Bar floating above
  const hpPct = Math.max(0, enemy.hp / enemy.maxHp);
  const barW = 54;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.fillRect(-barW / 2, -36, barW, 6);
  ctx.fillStyle = hpPct > 0.4 ? '#ef4444' : '#f59e0b';
  ctx.fillRect(-barW / 2 + 1, -35, (barW - 2) * hpPct, 4);

  ctx.restore();
}

/**
 * Render Lasers
 */
export function drawLaser(ctx: CanvasRenderingContext2D, laser: LaserBeam) {
  ctx.save();
  ctx.shadowColor = laser.color;
  ctx.shadowBlur = 10;
  ctx.fillStyle = laser.color;
  ctx.fillRect(laser.x - laser.width / 2, laser.y, laser.width, laser.length);

  // Bright white energetic beam core
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(laser.x - 1, laser.y + 2, 2, Math.max(1, laser.length - 4));
  ctx.restore();
}

/**
 * Render Plasma Torpedo (Magenta/Orange pulse missile)
 */
export function drawTorpedo(ctx: CanvasRenderingContext2D, torpedo: ProtonTorpedo) {
  ctx.save();
  ctx.translate(torpedo.x, torpedo.y);

  // Exhaust glow
  ctx.shadowColor = '#ff007f';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ff00aa';

  // Torpedo Body
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();

  // Super-bright warhead
  ctx.fillStyle = '#ffeaa7';
  ctx.beginPath();
  ctx.arc(0, -1, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Ion thruster trail
  ctx.fillStyle = 'rgba(255, 100, 200, 0.7)';
  ctx.beginPath();
  ctx.moveTo(-2, 3);
  ctx.lineTo(2, 3);
  ctx.lineTo(0, 10 + Math.random() * 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Render Asteroid
 */
export function drawAsteroid(ctx: CanvasRenderingContext2D, rock: AsteroidItem) {
  ctx.save();
  ctx.translate(rock.x, rock.y);
  ctx.rotate(rock.rotation);

  ctx.fillStyle = '#4a4b53';
  ctx.strokeStyle = '#2b2c31';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  rock.points.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Surface craters
  ctx.fillStyle = '#37383e';
  ctx.beginPath();
  ctx.arc(rock.radius * 0.3, rock.radius * 0.2, rock.radius * 0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-rock.radius * 0.25, -rock.radius * 0.3, rock.radius * 0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render Powerup Drop Pod
 */
export function drawPowerup(ctx: CanvasRenderingContext2D, item: PowerupItem) {
  ctx.save();
  ctx.translate(item.x, item.y);

  // Rotating holographic ring
  const pulse = Math.sin(Date.now() * 0.008) * 3;
  ctx.strokeStyle = item.type === 'shield' ? '#00f0ff' : item.type === 'torpedo' ? '#ff007f' : '#ffe600';
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = 10;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(0, 0, 15 + pulse, 0, Math.PI * 2);
  ctx.stroke();

  // Container Pod
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Icon symbol in center
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let symbol = 'S';
  if (item.type === 'shield') symbol = '🛡️';
  else if (item.type === 'torpedo') symbol = '🚀';
  else if (item.type === 'hyper_laser') symbol = '⚡';
  else if (item.type === 'force_barrier') symbol = '✨';

  ctx.fillText(symbol, 0, 1);
  ctx.restore();
}

/**
 * Render Shockwave Ring
 */
export function drawShockwave(ctx: CanvasRenderingContext2D, sw: Shockwave) {
  ctx.save();
  ctx.strokeStyle = sw.color;
  ctx.shadowColor = sw.color;
  ctx.shadowBlur = 12;
  ctx.globalAlpha = Math.max(0, sw.alpha);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Targeting computer grid (wireframe HUD overlay)
 */
export function drawTargetingHUD(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  playerX: number,
  playerY: number,
  lockedEnemy: EnemyFighter | null
) {
  // Reticle around nearest/target enemy if available
  if (lockedEnemy) {
    ctx.save();
    ctx.translate(lockedEnemy.x, lockedEnemy.y);
    const boxSize = 26;
    ctx.strokeStyle = '#ff9f1a';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = '#ff9f1a';
    ctx.shadowBlur = 8;

    // Corner targeting brackets
    const bracketLen = 7;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(-boxSize, -boxSize + bracketLen);
    ctx.lineTo(-boxSize, -boxSize);
    ctx.lineTo(-boxSize + bracketLen, -boxSize);
    ctx.stroke();
    // Top-right
    ctx.beginPath();
    ctx.moveTo(boxSize - bracketLen, -boxSize);
    ctx.lineTo(boxSize, -boxSize);
    ctx.lineTo(boxSize, -boxSize + bracketLen);
    ctx.stroke();
    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(-boxSize, boxSize - bracketLen);
    ctx.lineTo(-boxSize, boxSize);
    ctx.lineTo(-boxSize + bracketLen, boxSize);
    ctx.stroke();
    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(boxSize - bracketLen, boxSize);
    ctx.lineTo(boxSize, boxSize);
    ctx.lineTo(boxSize, boxSize - bracketLen);
    ctx.stroke();

    // Distance read-out
    const dist = Math.round(Math.hypot(playerX - lockedEnemy.x, playerY - lockedEnemy.y));
    ctx.fillStyle = '#ff9f1a';
    ctx.font = '10px "Chakra Petch", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`LOCK: ${dist}m`, 0, boxSize + 14);

    ctx.restore();
  }
}
