<script>
  import { isSoundEnabled } from './store.js';
  
  let enabled = true;
  
  isSoundEnabled.subscribe(value => {
    enabled = value;
  });
  
  function toggle() {
    isSoundEnabled.set(!enabled);
  }
</script>

<button 
  class="sound-toggle" 
  on:click={toggle}
  aria-label={enabled ? 'Mute sound' : 'Unmute sound'}
>
  {#if enabled}
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>
  {:else}
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>
  {/if}
</button>

<style>
  .sound-toggle {
    position: fixed;
    /* iOS safe area support */
    top: max(env(safe-area-inset-top, 16px), 16px);
    right: max(env(safe-area-inset-right, 16px), 16px);
    background: rgba(99, 102, 241, 0.15);
    border: 1px solid rgba(99, 102, 241, 0.4);
    border-radius: 14px;
    /* Larger touch target for mobile (min 44x44px) */
    padding: 14px;
    min-width: 48px;
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #6366f1;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    z-index: 1000;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    /* Better mobile performance */
    will-change: transform;
    transform: translateZ(0);
  }
  
  .sound-toggle:hover {
    background: rgba(99, 102, 241, 0.25);
    border-color: rgba(99, 102, 241, 0.6);
  }
  
  .sound-toggle:active {
    transform: scale(0.92) translateZ(0);
    background: rgba(99, 102, 241, 0.3);
  }
  
  .sound-toggle svg {
    display: block;
    width: 24px;
    height: 24px;
    pointer-events: none;
  }
  
  /* Mobile-specific styles */
  @media (max-width: 768px) {
    .sound-toggle {
      top: max(env(safe-area-inset-top, 12px), 12px);
      right: max(env(safe-area-inset-right, 12px), 12px);
      padding: 12px;
      min-width: 44px;
      min-height: 44px;
    }
    
    .sound-toggle svg {
      width: 20px;
      height: 20px;
    }
  }
  
  /* Landscape mobile */
  @media (max-height: 500px) and (orientation: landscape) {
    .sound-toggle {
      top: max(env(safe-area-inset-top, 8px), 8px);
      right: max(env(safe-area-inset-right, 8px), 8px);
      padding: 10px;
      min-width: 40px;
      min-height: 40px;
    }
    
    .sound-toggle svg {
      width: 18px;
      height: 18px;
    }
  }
</style>
