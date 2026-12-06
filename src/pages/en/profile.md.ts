import type { APIRoute } from 'astro';
import { profileMarkdown } from '../../lib/profile.ts';

export const GET: APIRoute = ({ site }) =>
  new Response(profileMarkdown('en', site!), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
