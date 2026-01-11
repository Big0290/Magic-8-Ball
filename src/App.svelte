<script>
  import Background from './lib/Background.svelte';
  import MagicBall from './lib/MagicBall.svelte';
  import SoundToggle from './lib/SoundToggle.svelte';
  import InstallPrompt from './lib/InstallPrompt.svelte';
  import DailyFortune from './lib/DailyFortune.svelte';
  import Footer from './lib/Footer.svelte';
</script>

<Background />
<DailyFortune />
<SoundToggle />
<InstallPrompt />
<Footer />

<main>
  <div class="container">
    <h1 class="title">Magic Eight Ball</h1>
    <p class="subtitle">Think of a question, then tap or shake</p>
    <MagicBall />
  </div>
</main>

<style>
  main {
    min-height: 100vh;
    min-height: -webkit-fill-available;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: env(safe-area-inset-top, 20px) env(safe-area-inset-right, 20px) env(safe-area-inset-bottom, 20px) env(safe-area-inset-left, 20px);
    /* Mobile optimization */
    will-change: transform;
    -webkit-overflow-scrolling: touch;
  }
  
  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: clamp(16px, 4vw, 20px);
    max-width: 600px;
    width: 100%;
    /* Better mobile centering */
    padding: 0 16px;
  }
  
  .title {
    font-size: clamp(1.75rem, 6vw, 3rem);
    font-weight: 700;
    color: #fff;
    text-align: center;
    margin: 0;
    text-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
    letter-spacing: 0.5px;
    /* Better mobile readability */
    line-height: 1.2;
    -webkit-font-smoothing: antialiased;
  }
  
  .subtitle {
    font-size: clamp(0.875rem, 3vw, 1.1rem);
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    margin: 0;
    font-weight: 400;
    line-height: 1.4;
    max-width: 90%;
  }
  
  /* Mobile-specific optimizations */
  @media (max-width: 768px) {
    main {
      padding: 16px;
    }
    
    .container {
      gap: 12px;
    }
    
    .title {
      margin-bottom: 4px;
    }
  }
  
  /* Landscape mobile */
  @media (max-height: 500px) and (orientation: landscape) {
    main {
      padding: 12px;
    }
    
    .container {
      gap: 8px;
    }
    
    .title {
      font-size: clamp(1.25rem, 4vw, 2rem);
    }
    
    .subtitle {
      font-size: clamp(0.75rem, 2vw, 0.9rem);
    }
  }
</style>
