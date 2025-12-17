import { db } from "./index";
import { gifts } from "./schema";
import { eq, desc } from "drizzle-orm";

export function listGifts() {
  return db.select().from(gifts).orderBy(desc(gifts.id)).all();
}

export function packNewGift(item: string, notes: string) {
  const res = db
    .insert(gifts)
    .values({
      delivered: 0,
      packedAt: Math.floor(Date.now() / 1000),
      item,
      notes,
    })
    .returning()
    .get();
  return { result: res };
}

export function deliverGift(id: number) {
  const res = db
    .update(gifts)
    .set({ delivered: 1 })
    .where(eq(gifts.id, id))
    .returning()
    .get();
  if (!res) return { error: "Gift not found" };
  return { result: res };
}

export function stealGift(id: number) {
  const res = db.delete(gifts).where(eq(gifts.id, id)).returning().get();
  if (!res) return { error: "Gift not found" };
  if (Math.random() < 0.2)
    return { error: "Oh noes! You got caught stealing!" };
  return { result: res };
}
