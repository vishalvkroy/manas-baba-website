import type { StaticImageData } from "next/image";
import kathaLaddu from "@/assets/photos/katha-laddu-gopal.jpg";
import kathaRadhaKrishna from "@/assets/photos/katha-radha-krishna.jpg";
import kathaPurple from "@/assets/photos/katha-stage-purple.jpg";
import pagdiFlowers from "@/assets/photos/pagdi-flowers.jpg";
import kathaGreen from "@/assets/photos/katha-stage-green.jpg";
import kathaPagdi from "@/assets/photos/katha-pagdi-speaking.jpg";
import stageGreen from "@/assets/photos/stage-green-standing.jpg";
import redPagdi from "@/assets/photos/red-pagdi.jpg";
import templeDarshan from "@/assets/photos/temple-darshan.jpg";
import closeUp from "@/assets/photos/close-up-pravachan.jpg";

/**
 * Backdrop photos per katha type, all of Maharaj Ji on the vyaspeeth. Decorative only: they never
 * claim to be from the event they sit behind. A small fixed set keeps image URLs shared and cached.
 */
const art: Record<string, StaticImageData[]> = {
  "shrimad-bhagwat-katha": [kathaLaddu, kathaRadhaKrishna, kathaPurple, pagdiFlowers],
  "shri-ram-katha": [kathaGreen, kathaPagdi, stageGreen, redPagdi],
  "devi-bhagwat": [templeDarshan],
  "shiv-mahapuran-katha": [closeUp, kathaGreen],
  "pravachan-satsang": [closeUp, kathaPagdi],
};

/** Stable pick: the same seed (an event slug) always gets the same photo. */
export function kathaArt(katha: string | undefined, seed = ""): StaticImageData {
  const set = art[katha ?? ""] ?? art["pravachan-satsang"];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return set[Math.abs(h) % set.length];
}
