<script>
  import { onMount } from 'svelte';
  
  let particles = [];
  
  onMount(() => {
    // Generate random particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5
      });
    }
    particles = particles;
  });
</script>

<div class="background">
  <div class="gradient-orb orb-1"></div>
  <div class="gradient-orb orb-2"></div>
  <div class="gradient-orb orb-3"></div>
  
  <div class="stars">
    {#each particles as particle}
      <div 
        class="particle" 
        style="
          left: {particle.x}%; 
          top: {particle.y}%; 
          width: {particle.size}px; 
          height: {particle.size}px;
          animation-duration: {particle.duration}s;
          animation-delay: {particle.delay}s;
        "
      ></div>
    {/each}
  </div>
</div>

<style>
  .background {
    position: fixed;
    inset: 0;
    background: radial-gradient(ellipse at top, #1a0a2e 0%, #0f0520 50%, #000000 100%);
    overflow: hidden;
    z-index: -1;
  }
  
  .gradient-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.3;
    animation: drift 20s ease-in-out infinite;
  }
  
  .orb-1 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, #6366f1, transparent);
    top: -200px;
    left: -200px;
    animation-delay: 0s;
  }
  
  .orb-2 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, #8b5cf6, transparent);
    bottom: -250px;
    right: -250px;
    animation-delay: -7s;
  }
  
  .orb-3 {
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, #3b82f6, transparent);
    top: 50%;
    right: -150px;
    animation-delay: -14s;
  }
  
  @keyframes drift {
    0%, 100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(30px, -30px) scale(1.1);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.9);
    }
  }
  
  .stars {
    position: absolute;
    inset: 0;
  }
  
  .particle {
    position: absolute;
    background: white;
    border-radius: 50%;
    animation: twinkle linear infinite;
  }
  
  @keyframes twinkle {
    0%, 100% {
      opacity: 0;
      transform: scale(0);
    }
    50% {
      opacity: 1;
      transform: scale(1);
    }
  }
</style>
