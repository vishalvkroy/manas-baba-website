import type { StaticImageData } from "next/image";
import type { L10n } from "@/i18n/config";

// Static imports: Next reads width/height and builds a tiny blur placeholder at build time,
// then serves each photo as AVIF/WebP at the size the layout asks for.
import namaste from "@/assets/photos/namaste-portrait.jpg";
import blueShawlStanding from "@/assets/photos/blue-shawl-standing.jpg";
import templeDarshan from "@/assets/photos/temple-darshan.jpg";
import lakesideNamaste from "@/assets/photos/lakeside-namaste.jpg";
import kathaPagdi from "@/assets/photos/katha-pagdi-speaking.jpg";
import kathaRadhaKrishna from "@/assets/photos/katha-radha-krishna.jpg";
import kathaPurple from "@/assets/photos/katha-stage-purple.jpg";
import kathaGreen from "@/assets/photos/katha-stage-green.jpg";
import kathaLaddu from "@/assets/photos/katha-laddu-gopal.jpg";
import closeUp from "@/assets/photos/close-up-pravachan.jpg";
import ladduGopal from "@/assets/photos/laddu-gopal.jpg";
import tulsiMala from "@/assets/photos/tulsi-mala-garland.jpg";
import garlandWhite from "@/assets/photos/garland-white.jpg";
import orangePagdi from "@/assets/photos/orange-pagdi.jpg";
import pagdiFlowers from "@/assets/photos/pagdi-flowers.jpg";
import redPagdi from "@/assets/photos/red-pagdi.jpg";
import smileBlue from "@/assets/photos/smile-blue-seated.jpg";
import blueShawlSeated from "@/assets/photos/blue-shawl-seated.jpg";
import blessing from "@/assets/photos/blessing-open-hands.jpg";
import armsRaised from "@/assets/photos/arms-raised.jpg";
import lakesidePravachan from "@/assets/photos/lakeside-pravachan.jpg";
import lakesideRed from "@/assets/photos/lakeside-red-shawl.jpg";
import walking from "@/assets/photos/walking-yellow.jpg";
import yellowRailing from "@/assets/photos/yellow-railing.jpg";
import yellowStanding from "@/assets/photos/yellow-standing.jpg";
import yellowThoughtful from "@/assets/photos/yellow-thoughtful.jpg";
import stageGreen from "@/assets/photos/stage-green-standing.jpg";

export type Photo = { src: StaticImageData; alt: L10n; kind: "katha" | "darshan" | "portrait"; eventSlug?: string };

const p = (src: StaticImageData, kind: Photo["kind"], hi: string, en: string): Photo => ({ src, kind, alt: { hi, en } });

export const photos = {
  hero: p(namaste, "portrait", "हाथ जोड़कर प्रणाम करते बाल व्यास मानस जी महाराज", "Bal Vyas Manas Ji Maharaj with folded hands in pranam"),
  about: p(blueShawlStanding, "portrait", "नीले रेशमी दुपट्टे में मुस्कुराते महाराज जी", "Maharaj ji smiling in a blue silk shawl"),
  temple: p(templeDarshan, "darshan", "मंदिर गर्भगृह में माता के दर्शन करते महाराज जी", "Maharaj ji in darshan before the Devi in a temple sanctum"),
  lakeside: p(lakesideNamaste, "portrait", "सरोवर के तट पर ध्यानमग्न महाराज जी", "Maharaj ji in pranam beside a lake"),
} as const;

/** The gallery, in the order it is shown. The CMS will take this over later. */
export const gallery: Photo[] = [
  p(kathaPagdi, "katha", "व्यासपीठ से कथा कहते महाराज जी", "Maharaj ji narrating katha from the vyaspeeth"),
  photos.temple,
  p(ladduGopal, "darshan", "लड्डू गोपाल को गोद में लिए महाराज जी", "Maharaj ji holding Laddu Gopal"),
  p(smileBlue, "portrait", "प्रसन्न मुद्रा में महाराज जी", "Maharaj ji, smiling"),
  p(kathaRadhaKrishna, "katha", "राधा-कृष्ण विग्रह के सम्मुख कथा", "Katha before the Radha Krishna murti"),
  p(orangePagdi, "portrait", "केसरिया पगड़ी और गेंदे की माला में महाराज जी", "Maharaj ji in a saffron pagdi and marigold garland"),
  p(closeUp, "katha", "प्रवचन करते महाराज जी", "Maharaj ji during pravachan"),
  p(tulsiMala, "portrait", "तुलसी व पुष्प मालाओं से सम्मानित महाराज जी", "Maharaj ji honoured with tulsi and flower garlands"),
  p(lakesidePravachan, "portrait", "सरोवर तट पर सत्संग", "Satsang beside a lake"),
  p(kathaPurple, "katha", "कथा मंच पर महाराज जी", "Maharaj ji on the katha stage"),
  p(blessing, "portrait", "आशीर्वाद देते महाराज जी", "Maharaj ji giving blessings"),
  p(pagdiFlowers, "katha", "कथा समापन पर सम्मान", "Honoured at the close of a katha"),
  p(walking, "portrait", "वन पथ पर महाराज जी", "Maharaj ji on a forest path"),
  p(kathaLaddu, "katha", "लड्डू गोपाल के साथ कथा", "Katha with Laddu Gopal"),
  p(yellowRailing, "portrait", "पीताम्बर में महाराज जी", "Maharaj ji in yellow"),
  p(redPagdi, "katha", "व्यासपीठ पर स्वागत", "Welcomed at the vyaspeeth"),
  p(blueShawlSeated, "portrait", "नीले दुपट्टे में महाराज जी", "Maharaj ji in a blue shawl"),
  p(kathaGreen, "katha", "कथा के दौरान महाराज जी", "Maharaj ji during katha"),
  p(garlandWhite, "portrait", "पुष्प मालाओं में महाराज जी", "Maharaj ji with flower garlands"),
  p(lakesideRed, "portrait", "सरोवर तट पर आशीर्वाद मुद्रा", "Blessing gesture by a lake"),
  p(stageGreen, "katha", "कथा पंडाल में महाराज जी", "Maharaj ji in the katha pandal"),
  p(yellowThoughtful, "portrait", "चिंतन मुद्रा में महाराज जी", "Maharaj ji, in thought"),
  p(armsRaised, "portrait", "भाव विभोर महाराज जी", "Maharaj ji, arms raised in devotion"),
  p(yellowStanding, "portrait", "माला जपते महाराज जी", "Maharaj ji with a japa mala"),
  photos.lakeside,
  photos.about,
];
