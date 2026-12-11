import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { db, firebaseReady } from "./firebase";
import { featured, reels, type CaseStudy, type Reel } from "./data";

/** Converts Firestore Timestamps to plain numbers so data can go to client components. */
function toPlain(data: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data))
    out[k] = v instanceof Timestamp ? v.toMillis() : v;
  return out;
}

/** Loads a collection newest-first; falls back to placeholder content when empty or not configured. */
async function load<T>(name: string, fallback: T[]): Promise<T[]> {
  if (!firebaseReady) return fallback;
  try {
    const snap = await getDocs(
      query(collection(db(), name), orderBy("createdAt", "desc")),
    );
    return snap.empty
      ? fallback
      : snap.docs.map((d) => ({ id: d.id, ...toPlain(d.data()) }) as T);
  } catch (e) {
    console.error(`Could not load ${name}:`, e);
    return fallback;
  }
}

export const getReels = () => load<Reel>("reels", reels);
export const getCaseStudies = () => load<CaseStudy>("caseStudies", featured);
