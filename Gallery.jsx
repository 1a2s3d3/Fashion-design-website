import IgboImg from "../assets/igbo.jpg";
import YorubaImg from "../assets/yoruba.jpg";
import HausaImg from "../assets/hausa.jpg";
import IjawImg from "../assets/ijaw.jpg";
import ReusableSection from "./ReusableSection";

function Gallery() {
  return (
    <ReusableSection
      type="gallery"
      title="Our Fashion Gallery"
      images={[IgboImg, YorubaImg, HausaImg, IjawImg]}
      imageAlt="fashion designer"
    />
  );
}

export default Gallery;