import { useState } from "react";
import BlogSession1 from "../components/BlogSession1";
import BlogSession2 from "../components/BlogSession2";
import BlogDetail from "../components/BlogDetail";
import AnimatedSection from "../components/AnimatedSection";

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  const handleBack = () => {
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen">
      {/* Session1 không cần animation vì là hero section */}
      <BlogSession1 />
      {selectedPost ? (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <BlogDetail post={selectedPost} onBack={handleBack} />
        </AnimatedSection>
      ) : (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <BlogSession2 onPostClick={handlePostClick} />
        </AnimatedSection>
      )}
    </div>
  );
};

export default Blog;
