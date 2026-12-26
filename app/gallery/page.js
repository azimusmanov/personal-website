import Gallery from "@/app/components/Gallery";
import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import { gallery } from "@/app/data/gallery";

export const metadata = { title: "Gallery · Azim Usmanov" };

export default function GalleryPage() {
  return (
    <Page id="gallery" next="contact">
      <Sign id="gallery" title="Gallery">The inspiration behind the subway design.</Sign>
      <Gallery sections={gallery} />
    </Page>
  );
}
