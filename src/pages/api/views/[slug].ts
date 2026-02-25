import type { APIRoute } from 'astro';
import { redis } from '../../../lib/upstash';

export const prerender = false;

export const POST: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: 'slug is required' }), { status: 400 });
  }

  const views = await redis.incr(`pageviews:${slug}`);
  return new Response(JSON.stringify({ views }), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: 'slug is required' }), { status: 400 });
  }

  const views = (await redis.get<number>(`pageviews:${slug}`)) ?? 0;
  return new Response(JSON.stringify({ views }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
