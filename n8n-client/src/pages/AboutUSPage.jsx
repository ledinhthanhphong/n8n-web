import AboutCta from "../components/about/AboutCta";
import AboutHero from "../components/about/AboutHero";
import AboutServices from "../components/about/AboutServices";
import AboutStack from "../components/about/AboutStack";

const AboutUsPage = () => (
  <div className="home-page custom-built">
    <AboutHero />
    <AboutServices />
    <AboutStack />
    <AboutCta />
  </div>
);

export default AboutUsPage;
