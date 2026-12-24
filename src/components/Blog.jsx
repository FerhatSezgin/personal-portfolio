import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaTimes, FaClock } from 'react-icons/fa';
import { blogPosts } from '../data/blogData';
import './Blog.css';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = ['Tümü', ...new Set(blogPosts.map((post) => post.category))];

  const filteredPosts =
    activeCategory === 'Tümü'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    if (selectedPost) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  return (
    <section id="blog" className="section section-bordered blog-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">BLOG</span>
            <h2 className="section-heading">Yazılar &amp; Rehberler</h2>
          </div>

          <div className="blog-filter-pills" role="tablist" aria-label="Blog kategorileri">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`blog-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="blog-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedPost(post)}
            >
              <div className="blog-card-meta">
                <span className="blog-card-category">{post.category}</span>
                <span className="blog-card-dot">·</span>
                <span className="blog-card-date">{post.dateLabel}</span>
              </div>

              <h3 className="blog-card-title">{post.title}</h3>
              <p className="blog-card-excerpt">{post.excerpt}</p>

              <div className="blog-card-footer">
                <span className="blog-read-time">
                  <FaClock /> {post.readTime}
                </span>
                <button
                  type="button"
                  className="blog-read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPost(post);
                  }}
                >
                  <span>OKU</span>
                  <FaArrowRight />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="blog-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
          >
            <motion.article
              className="blog-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="blog-modal-topbar">
                <div className="blog-card-meta">
                  <span className="blog-card-category">{selectedPost.category}</span>
                  <span className="blog-card-dot">·</span>
                  <span className="blog-card-date">{selectedPost.dateLabel}</span>
                  <span className="blog-card-dot">·</span>
                  <span className="blog-card-date">{selectedPost.readTime}</span>
                </div>
                <button
                  type="button"
                  className="blog-modal-close"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Kapat"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="blog-modal-body">
                <h2 id="blog-modal-title" className="blog-modal-title">
                  {selectedPost.title}
                </h2>
                <p className="blog-modal-lead">{selectedPost.excerpt}</p>

                <div className="blog-modal-sections">
                  {selectedPost.sections.map((sec) => (
                    <div key={sec.heading} className="blog-article-section">
                      <h3>{sec.heading}</h3>
                      <p>{sec.body}</p>
                    </div>
                  ))}
                </div>

                <div className="blog-modal-cta">
                  <div>
                    <strong>Bu konuda projeniz veya sorunuz mu var?</strong>
                    <span>Birlikte en doğru çözümü planlayabiliriz.</span>
                  </div>
                  <a
                    href="#contact"
                    className="btn-pill btn-pill-dark"
                    onClick={() => setSelectedPost(null)}
                  >
                    <span>İletişime Geç</span>
                    <FaArrowRight />
                  </a>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;

