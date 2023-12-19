import BlogCard from "./BlogCard";
import { Link } from "react-router-dom";
function Blog() {
  return (
    <div className="blog center-content">
      <div className="blog-container">
        <div className="blogContent">
          <BlogCard />
        </div>
      </div>

      <div className="fixed">
        <div className="fixed-content">
          <h2>Discover more of what matters to you</h2>
          <div className="category-links">
            <Link>Programming</Link>
            <Link>Data Science</Link>
            <Link>Technology</Link>
            <Link>Self Improvement</Link>
            <Link>Writing</Link>
            <Link>Relationships</Link>
            <Link>Machine Learning</Link>
            <Link>Productivity</Link>
            <Link>Politics</Link>
          </div>
          <Link className="seeMore">See more topics</Link>
          <div className="contactUs">
            <Link>Help</Link> <Link>Status</Link> <Link>About</Link>
            <Link>Careers</Link> <Link></Link>
            <Link>Careers</Link> <Link>Blog</Link>
            <Link>Careers</Link> <Link>Privacy</Link>
            <Link>Careers</Link> <Link>Terms</Link>
            <Link>Text to speech</Link> <Link>Teams</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Blog;
