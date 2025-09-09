export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
export const rand = (min: number, max: number) => Math.random() * (max - min) + min;
export const uid = () => Math.random().toString(36).slice(2);
