<script>
  import { onMount } from 'svelte';
  
  let deferredPrompt;
  let showInstallPrompt = false;
  let isStandalone = false;
  
  onMount(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      isStandalone = true;
      return;
    }
    
    // Check if dismissed before
    const dismissed = localStorage.getItem('install-prompt-dismissed');
    if (dismissed) {
      return;
    }
    
    // Listen for install prompt event
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      // Show prompt after a delay to not interrupt first experience
      setTimeout(() => {
        showInstallPrompt = true;
      }, 5000);
    });
  });
  
  async function handleInstall() {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('PWA installed');
    }
    
    deferredPrompt = null;
    showInstallPrompt = false;
  }
  
  function handleDismiss() {
    showInstallPrompt = false;
    localStorage.setItem('install-prompt-dismissed', 'true');
  }
</script>

{#if showInstallPrompt && !isStandalone}
  <div class="install-prompt">
    <div class="prompt-content">
      <div class="prompt-icon">📱</div>
      <div class="prompt-text">
        <h3>Install Magic 8 Ball</h3>
        <p>Add to home screen for quick access</p>
      </div>
      <div class="prompt-actions">
        <button class="btn-install" on:click={handleInstall}>Install</button>
        <button class="btn-dismiss" on:click={handleDismiss} aria-label="Dismiss">✕</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .install-prompt {
    position: fixed;
    bottom: max(env(safe-area-inset-bottom, 20px), 20px);
    left: 16px;
    right: 16px;
    z-index: 999;
    animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  @keyframes slideUp {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  .prompt-content {
    background: rgba(20, 20, 40, 0.95);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(99, 102, 241, 0.3);
    border-radius: 16px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  }
  
  .prompt-icon {
    font-size: 32px;
    flex-shrink: 0;
  }
  
  .prompt-text {
    flex: 1;
    min-width: 0;
  }
  
  .prompt-text h3 {
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    margin: 0 0 4px 0;
    line-height: 1.2;
  }
  
  .prompt-text p {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
    margin: 0;
    line-height: 1.3;
  }
  
  .prompt-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }
  
  .btn-install {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  
  .btn-install:active {
    transform: scale(0.95);
    opacity: 0.9;
  }
  
  .btn-dismiss {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.6);
    border: none;
    border-radius: 10px;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 18px;
    transition: all 0.2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  
  .btn-dismiss:active {
    transform: scale(0.9);
    background: rgba(255, 255, 255, 0.15);
  }
  
  /* Mobile optimizations */
  @media (max-width: 480px) {
    .install-prompt {
      left: 12px;
      right: 12px;
      bottom: max(env(safe-area-inset-bottom, 16px), 16px);
    }
    
    .prompt-content {
      padding: 14px;
      gap: 10px;
    }
    
    .prompt-icon {
      font-size: 28px;
    }
    
    .prompt-text h3 {
      font-size: 15px;
    }
    
    .prompt-text p {
      font-size: 12px;
    }
    
    .btn-install {
      padding: 8px 16px;
      font-size: 13px;
    }
  }
  
  /* Landscape mobile */
  @media (max-height: 500px) and (orientation: landscape) {
    .install-prompt {
      bottom: max(env(safe-area-inset-bottom, 12px), 12px);
    }
    
    .prompt-content {
      padding: 12px;
    }
    
    .prompt-icon {
      font-size: 24px;
    }
    
    .prompt-text h3 {
      font-size: 14px;
    }
    
    .prompt-text p {
      font-size: 11px;
    }
  }
</style>
