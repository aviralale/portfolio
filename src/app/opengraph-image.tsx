import { createSocialImage } from "@/lib/social-image";
import { DATA } from "@/data/resume";

export const alt = `${DATA.name} — React and Django developer in Kathmandu, Nepal`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage(size);
}
