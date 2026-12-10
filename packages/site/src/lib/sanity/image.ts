import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityConfig } from "./config";

const builder = createImageUrlBuilder(sanityConfig);

export const urlFor = (source: Parameters<typeof builder.image>[0]) =>
  builder.image(source).auto("format");
