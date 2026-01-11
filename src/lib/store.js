import { writable } from 'svelte/store';

export const question = writable('');
export const isShaking = writable(false);
export const currentAnswer = writable(null);
export const isSoundEnabled = writable(true);
