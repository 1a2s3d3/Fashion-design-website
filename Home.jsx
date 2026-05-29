import HomeImg from "../assets/fashion doll.jpg";
import ReusableSection from "./ReusableSection";

function Home() {
  return (
    <ReusableSection
      type="home"
      title="Welcome to Naija Fashion"
      image={HomeImg}
      imageAlt="fashion designer"
    />
  );
}

export default Home;