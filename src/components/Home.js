import Banner from "./Banner";
import Blog from "./Blog";
import Footer from "./Footer";
import Navigation from "./Navigation";
import Trending from "./Trending";
function Home() {
  return (
    <div className="home-container">
      <Navigation />
      <Banner />
      <Trending />
      <Blog />
      <Footer />
    </div>
  );
}
export default Home;
