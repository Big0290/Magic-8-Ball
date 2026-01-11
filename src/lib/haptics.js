// iOS Haptic Feedback using AudioContext trick
let audioContext = null;

function initAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Create a silent audio pulse for iOS haptic feedback
function triggerIOSHaptic(duration = 10) {
  try {
    initAudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Very low volume, nearly silent
    gainNode.gain.setValueAtTime(0.001, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(20, audioContext.currentTime);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    // Silently fail if not supported
  }
}

export function vibrateTap() {
  // Try native vibration first (Android)
  if ('vibrate' in navigator) {
    navigator.vibrate(20);
  }
  // iOS fallback - audio-based haptic
  triggerIOSHaptic(20);
}

export function vibrateReveal() {
  if ('vibrate' in navigator) {
    navigator.vibrate([30, 50, 30]);
  }
  // iOS: Multiple short pulses
  triggerIOSHaptic(30);
  setTimeout(() => triggerIOSHaptic(30), 80);
}

export function vibrateShake() {
  if ('vibrate' in navigator) {
    navigator.vibrate([10, 20, 10, 20, 10]);
  }
  // iOS: Rapid pulses
  for (let i = 0; i < 3; i++) {
    setTimeout(() => triggerIOSHaptic(15), i * 40);
  }
}
