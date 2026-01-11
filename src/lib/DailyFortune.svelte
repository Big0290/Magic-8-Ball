<script>
  import { onMount } from 'svelte';
  import { getDailyFortune } from './answers.js';
  
  let dailyFortune = '';
  let isExpanded = false;
  
  onMount(() => {
    dailyFortune = getDailyFortune();
  });
  
  function toggleExpanded() {
    isExpanded = !isExpanded;
  }
</script>

<button class="daily-fortune" on:click={toggleExpanded} class:expanded={isExpanded}>
  {#if !isExpanded}
    <div class="fortune-icon">📅</div>
    <div class="fortune-label">Daily Fortune</div>
  {:else}
    <div class="fortune-content">
      <div class="fortune-title">✨ Today's Fortune ✨</div>
      <div class="fortune-text">{dailyFortune}</div>
      <div class="fortune-hint">Tap to close</div>
    </div>
  {/if}
</button>

<style>
  .daily-fortune {
    position: fixed;
    top: max(env(safe-area-inset-top, 16px), 16px);
    left: max(env(safe-area-inset-left, 16px), 16px);
    background: rgba(139, 92, 246, 0.15);
    border: 1px solid rgba(139, 92, 246, 0.4);
    border-radius: 14px;
    padding: 12px 16px;
    cursor: pointer;
    color: #a78bfa;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    z-index: 1000;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100vw - 80px);
  }
  
  .daily-fortune:hover {
    background: rgba(139, 92, 246, 0.25);
    border-color: rgba(139, 92, 246, 0.6);
    transform: scale(1.05);
  }
  
  .daily-fortune:active {
    transform: scale(0.95);
  }
  
  .daily-fortune.expanded {
    flex-direction: column;
    align-items: flex-start;
    max-width: min(90vw, 300px);
    padding: 16px;
  }
  
  .fortune-icon {
    font-size: 20px;
  }
  
  .fortune-label {
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }
  
  .fortune-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }
  
  .fortune-title {
    font-size: 16px;
    font-weight: 700;
    text-align: center;
    color: #c4b5fd;
  }
  
  .fortune-text {
    font-size: 14px;
    text-align: center;
    color: #e9d5ff;
    padding: 12px;
    background: rgba(139, 92, 246, 0.2);
    border-radius: 8px;
    line-height: 1.5;
  }
  
  .fortune-hint {
    font-size: 11px;
    text-align: center;
    color: rgba(167, 139, 250, 0.6);
  }
  
  /* Mobile optimizations */
  @media (max-width: 768px) {
    .daily-fortune {
      top: max(env(safe-area-inset-top, 12px), 12px);
      left: max(env(safe-area-inset-left, 12px), 12px);
      padding: 10px 14px;
    }
    
    .fortune-icon {
      font-size: 18px;
    }
    
    .fortune-label {
      font-size: 13px;
    }
  }
  
  /* Landscape mobile */
  @media (max-height: 500px) and (orientation: landscape) {
    .daily-fortune {
      top: max(env(safe-area-inset-top, 8px), 8px);
      left: max(env(safe-area-inset-left, 8px), 8px);
      padding: 8px 12px;
    }
  }
</style>
