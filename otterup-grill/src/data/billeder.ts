// Finder billederne i src/billeder/. Mangler et billede, vises siden uden det.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<ImageMetadata>('../billeder/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
export const billede = (navn: string) => Object.entries(files).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === navn)?.[1];
