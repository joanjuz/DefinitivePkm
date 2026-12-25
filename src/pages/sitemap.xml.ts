import type { APIRoute } from 'astro';
import { sitePath } from '../data/products';
export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'definitive-randomizer/', 'definitive-randomizer/tutorial/', 'pokemon-tracker-progressive/', 'pokemon-tracker-progressive/tutorial/', 'novedades/', 'privacidad/'].map(path => `<url><loc>${new URL(sitePath(path), site).href}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
