import Banner from "./Banner";
import Blog from "./Blog";
import Navigation from "./Navigation";
import Trending from "./Trending";
import SubNavigation from "./SubNavigation";
import UseScroll from "./UseScroll";
import MobileFooter from "./MobileFooter";
function Home() {
  const isScrolled = UseScroll();

  return (
    <div className="home-container">
      {isScrolled ? (
        <SubNavigation />
      ) : (
        <div className="smooth-scroll-container">
          <Navigation />
        </div>
      )}
      <Navigation />
      <Banner />
      <Trending />
      <Blog />
      <MobileFooter />
      {isScrolled ? <SubNavigation /> : null}
    </div>
  );
}
export default Home;
