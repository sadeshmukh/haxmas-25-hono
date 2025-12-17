import { Hono } from "hono";
import { listGifts, packNewGift, deliverGift, stealGift } from "./db/queries";
// import { z } from "@hono/zod-openapi";
// TODO

const app = new Hono();

app.get("/", (c) => c.text("Gift time :P"));

app.get("/api", (c) => c.text("API works"));

app.get("/api/gifts", async (c) => {
  return c.json(listGifts());
});

app.post("/api/gifts", async (c) => {
  const body = await c.req.json().catch(() => null);
  const item = (body?.item ?? "").toString().trim();
  const notes = (body?.notes ?? "").toString().trim();
  if (!item) return c.json({ error: "Item is required" }, 400);
  // notes shouldn't be required
  return c.json(packNewGift(item, notes));
});

app.post("/api/gifts/:id/deliver", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = deliverGift(id);
  if (res.error) return c.json({ error: res.error }, 404);

  return c.json({ ok: true });
});

app.post("/api/gifts/:id/steal", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = stealGift(id);
  if (res.error) return c.json({ error: res.error }, 404);

  return c.json({ ok: true });
});

export default {
  port: Number(process.env.PORT) || 3000,
  fetch: app.fetch,
};
