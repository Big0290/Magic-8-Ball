<script>
  import { spring } from 'svelte/motion';
  import { isShaking, currentAnswer } from './store.js';
  import { getRandomAnswer } from './answers.js';
  import { playShakeSound, playRevealSound } from './audio.js';
  import { vibrateTap, vibrateReveal, vibrateShake } from './haptics.js';
  import { isSoundEnabled } from './store.js';

  let shaking = false;
  let revealing = false;
  let answer = null;
  
  // Spring physics for smooth animations
  const rotation = spring({ x: 0, y: 0 }, { stiffness: 0.1, damping: 0.3 });
  const scale = spring(1, { stiffness: 0.2, damping: 0.4 });
  
  // Subscribe to store changes
  isShaking.subscribe(value => {
    shaking = value;
  });
  
  currentAnswer.subscribe(value => {
    answer = value;
  });
  
  let soundEnabled = true;
  isSoundEnabled.subscribe(value => {
    soundEnabled = value;
  });

  function handleTap() {
    if (shaking || revealing) return;
    
    vibrateTap();
    activateBall();
  }
  
  function activateBall() {
    // Start shaking animation
    isShaking.set(true);
    currentAnswer.set(null);
    
    vibrateShake();
    playShakeSound(soundEnabled);
    
    // Intense shake animation
    const shakeInterval = setInterval(() => {
      rotation.set({
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 30
      });
      scale.set(0.95 + Math.random() * 0.1);
    }, 50);
    
    // Stop shaking and reveal answer
    setTimeout(() => {
      clearInterval(shakeInterval);
      
      // Settle animation
      rotation.set({ x: 0, y: 0 });
      scale.set(1);
      
      isShaking.set(false);
      revealing = true;
      
      // Reveal answer after settling
      setTimeout(() => {
        const newAnswer = getRandomAnswer();
        currentAnswer.set(newAnswer);
        vibrateReveal();
        playRevealSound(soundEnabled);
        
        setTimeout(() => {
          revealing = false;
        }, 300);
      }, 400);
    }, 1500);
  }
  
  // Device motion for shake detection
  let lastAcceleration = { x: 0, y: 0, z: 0 };
  let shakeThreshold = 12; // Lowered for better iOS sensitivity
  let motionPermissionGranted = false;
  let needsPermission = false;
  let lastShakeTime = 0;
  const shakeCooldown = 2000; // 2 seconds cooldown between shakes
  
  function handleMotion(event) {
    if (shaking || revealing) return;
    
    // Check cooldown period
    const now = Date.now();
    if (now - lastShakeTime < shakeCooldown) return;
    
    const acceleration = event.accelerationIncludingGravity;
    if (!acceleration) return;
    
    const deltaX = Math.abs(acceleration.x - (lastAcceleration.x || 0));
    const deltaY = Math.abs(acceleration.y - (lastAcceleration.y || 0));
    const deltaZ = Math.abs(acceleration.z - (lastAcceleration.z || 0));
    
    if (deltaX + deltaY + deltaZ > shakeThreshold) {
      lastShakeTime = now;
      activateBall();
    }
    
    lastAcceleration = {
      x: acceleration.x || 0,
      y: acceleration.y || 0,
      z: acceleration.z || 0
    };
  }
  
  // Request permission for motion on iOS
  async function requestMotionPermission() {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      // iOS 13+ requires user gesture
      needsPermission = true;
    } else if (typeof window !== 'undefined') {
      // Non-iOS devices - attach directly
      window.addEventListener('devicemotion', handleMotion);
      motionPermissionGranted = true;
    }
  }
  
  // Called when user taps to enable shake
  async function enableShakeDetection() {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const permission = await DeviceMotionEvent.requestPermission();
        if (permission === 'granted') {
          window.addEventListener('devicemotion', handleMotion);
          motionPermissionGranted = true;
          needsPermission = false;
        }
      } catch (error) {
        console.log('Motion permission denied:', error);
      }
    }
  }
  
  // Initialize motion detection
  if (typeof window !== 'undefined') {
    requestMotionPermission();
  }
  
  // Combine tap and permission request
  function handleBallTap() {
    if (needsPermission && !motionPermissionGranted) {
      enableShakeDetection();
    }
    handleTap();
  }
</script>

<button 
  class="ball-container"
  class:shaking
  class:revealing
  on:click={handleBallTap}
  style="transform: rotateX({$rotation.x}deg) rotateY({$rotation.y}deg) scale({$scale})"
  aria-label="Magic Eight Ball - Tap or shake to reveal answer"
>
  <div class="ball">
    <div class="ball-surface">
      <div class="highlight"></div>
    </div>
    <div class="window">
      <div class="triangle">
      {#if answer}
          <div class="answer" class:visible={answer} class:easter-egg={answer.includes('🎱') || answer.includes('✨') || answer.includes('🔮') || answer.includes('🎉') || answer.includes('🌟') || answer.includes('💫') || answer.includes('🎯') || answer.includes('🚀')}>
            {answer}
          </div>
        {/if}
      </div>
    </div>
  </div>
</button>

<style>
  .ball-container {
    position: relative;
    width: min(85vw, 400px);
    height: min(85vw, 400px);
    max-width: 400px;
    max-height: 400px;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
    transform-style: preserve-3d;
    transition: transform 0.1s ease-out;
    animation: float 6s ease-in-out infinite;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    /* Mobile performance */
    will-change: transform;
    -webkit-transform: translateZ(0);
    transform: translateZ(0);
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px) rotateX(0deg) rotateY(0deg);
    }
    50% {
      transform: translateY(-20px) rotateX(2deg) rotateY(2deg);
    }
  }
  
  .ball {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    position: relative;
    background: radial-gradient(circle at 30% 30%, #1a1a2e, #0a0a0f);
    box-shadow: 
      0 20px 60px rgba(0, 0, 0, 0.8),
      0 0 80px rgba(99, 102, 241, 0.3),
      inset 0 -20px 40px rgba(0, 0, 0, 0.5),
      inset 0 20px 40px rgba(99, 102, 241, 0.1);
  }
  
  .ball-surface {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    overflow: hidden;
  }
  
  .highlight {
    position: absolute;
    top: 15%;
    left: 20%;
    width: 40%;
    height: 40%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.3), transparent 70%);
    border-radius: 50%;
    filter: blur(20px);
  }
  
  .window {
    position: absolute;
    bottom: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 45%;
    height: 45%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle, rgba(30, 30, 60, 0.9), rgba(10, 10, 30, 0.95));
    border-radius: 50%;
    box-shadow: 
      inset 0 2px 10px rgba(0, 0, 0, 0.8),
      0 0 20px rgba(99, 102, 241, 0.2);
  }
  
  .triangle {
    width: 0;
    height: 0;
    border-left: 50px solid transparent;
    border-right: 50px solid transparent;
    border-bottom: 90px solid rgba(20, 20, 40, 0.95);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.3));
  }
  
  .answer {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #6366f1;
    font-size: clamp(0.7rem, 2.5vw, 0.9rem);
    font-weight: 600;
    text-align: center;
    width: 90px;
    text-shadow: 
      0 0 10px rgba(99, 102, 241, 0.8),
      0 0 20px rgba(99, 102, 241, 0.4);
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    line-height: 1.3;
  }
  
  .answer.visible {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  
  /* Easter egg special effects */
  .answer.easter-egg {
    color: #fbbf24;
    font-size: clamp(0.75rem, 2.8vw, 1rem);
    text-shadow: 
      0 0 15px rgba(251, 191, 36, 0.9),
      0 0 30px rgba(251, 191, 36, 0.5),
      0 0 45px rgba(251, 191, 36, 0.3);
    animation: easterGlow 2s ease-in-out infinite;
  }
  
  @keyframes easterGlow {
    0%, 100% {
      filter: brightness(1);
    }
    50% {
      filter: brightness(1.3);
    }
  }
  
  .ball-container.shaking {
    animation: none;
  }
  
  .ball-container.shaking .ball {
    box-shadow: 
      0 20px 60px rgba(0, 0, 0, 0.8),
      0 0 120px rgba(139, 92, 246, 0.6),
      inset 0 -20px 40px rgba(0, 0, 0, 0.5),
      inset 0 20px 40px rgba(139, 92, 246, 0.2);
  }
  
  .ball-container.revealing .ball {
    box-shadow: 
      0 20px 60px rgba(0, 0, 0, 0.8),
      0 0 100px rgba(99, 102, 241, 0.8),
      inset 0 -20px 40px rgba(0, 0, 0, 0.5),
      inset 0 20px 40px rgba(99, 102, 241, 0.3);
    transition: box-shadow 0.3s ease-out;
  }
  
  @media (hover: hover) {
    .ball-container:hover {
      transform: scale(1.05);
    }
  }
  
  .ball-container:active {
    transform: scale(0.95) translateZ(0);
  }
  
  /* Mobile-specific optimizations */
  @media (max-width: 768px) {
    .ball-container {
      width: min(90vw, 360px);
      height: min(90vw, 360px);
    }
    
    .triangle {
      border-left: 45px solid transparent;
      border-right: 45px solid transparent;
      border-bottom: 80px solid rgba(20, 20, 40, 0.95);
    }
    
    .answer {
      font-size: clamp(0.65rem, 2.8vw, 0.85rem);
      width: 85px;
    }
  }
  
  /* Small mobile screens */
  @media (max-width: 400px) {
    .ball-container {
      width: 92vw;
      height: 92vw;
    }
    
    .triangle {
      border-left: 40px solid transparent;
      border-right: 40px solid transparent;
      border-bottom: 70px solid rgba(20, 20, 40, 0.95);
    }
    
    .answer {
      font-size: clamp(0.6rem, 3vw, 0.8rem);
      width: 75px;
    }
  }
  
  /* Landscape mobile */
  @media (max-height: 500px) and (orientation: landscape) {
    .ball-container {
      width: min(50vh, 300px);
      height: min(50vh, 300px);
    }
    
    .triangle {
      border-left: 35px solid transparent;
      border-right: 35px solid transparent;
      border-bottom: 60px solid rgba(20, 20, 40, 0.95);
    }
    
    .answer {
      font-size: clamp(0.55rem, 2vw, 0.75rem);
      width: 70px;
    }
    
    @keyframes float {
      0%, 100% {
        transform: translateY(0px) rotateX(0deg) rotateY(0deg);
      }
      50% {
        transform: translateY(-10px) rotateX(1deg) rotateY(1deg);
      }
    }
  }
  
  /* High DPI displays (Retina) */
  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
    .ball {
      /* Sharper shadows on high-DPI screens */
      box-shadow: 
        0 20px 60px rgba(0, 0, 0, 0.9),
        0 0 80px rgba(99, 102, 241, 0.4),
        inset 0 -20px 40px rgba(0, 0, 0, 0.6),
        inset 0 20px 40px rgba(99, 102, 241, 0.15);
    }
  }
</style>
