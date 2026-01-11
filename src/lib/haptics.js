export function vibrateTap() {
  if ('vibrate' in navigator) {
    navigator.vibrate(20);
  }
}

export function vibrateReveal() {
  if ('vibrate' in navigator) {
    navigator.vibrate([30, 50, 30]);
  }
}

export function vibrateShake() {
  if ('vibrate' in navigator) {
    navigator.vibrate([10, 20, 10, 20, 10]);
  }
}
