<template>
  <div class="cookly-app">
    <!-- Header Navigation -->
    <header class="header">
      <div class="container header-container">
        <h1 class="logo">Cook<span>ly</span></h1>
        <nav class="main-nav">
          <a href="#" class="nav-link active">HOME</a>
          <a href="#" class="nav-link">ABOUT</a>
          <a href="#" class="nav-link">RECIPES</a>
          <a href="#" class="nav-link">BLOG</a>
          <a href="#" class="nav-link">CONTACT</a>
        </nav>
        <div class="search-container">
          <input type="text" placeholder="Search..." class="search-input" />
          <button class="search-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-container">
        <div class="hero-content">
          <h2 class="hero-title">Explore <span>Culinary</span> Insights</h2>
          <p class="hero-subtitle">
            Discover recipes that inspire your cooking journey
          </p>
        </div>
      </div>
    </section>

    <!-- Category Navigation -->
    <section class="category-section">
      <div class="container">
        <h2 class="section-title">What to <span>Cook</span>?</h2>

        <div class="category-nav">
          <button class="category-btn active">
            <span class="category-icon">🍽️</span>
            All Types
          </button>
          <button class="category-btn">
            <span class="category-icon">🥗</span>
            Appetizers
          </button>
          <button class="category-btn">
            <span class="category-icon">🍲</span>
            Main Courses
          </button>
          <button class="category-btn">
            <span class="category-icon">🥬</span>
            Salads & Sides
          </button>
          <button class="category-btn">
            <span class="category-icon">🥦</span>
            Vegetarian
          </button>
          <button class="category-btn">
            <span class="category-icon">🌮</span>
            International
          </button>
        </div>
      </div>
    </section>

    <!-- Featured Recipes Carousel -->
    <section class="recipes-carousel">
      <div class="container">
        <div class="carousel-header">
          <h2 class="section-title">Popular Recipes</h2>
          <div class="carousel-controls">
            <button class="control-btn prev">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <div class="pagination">1 / 3</div>
            <button class="control-btn next">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        <div class="recipe-grid">
          <!-- Recipe Card 1 -->
          <div class="recipe-card">
            <div class="recipe-image img1"></div>
            <div class="recipe-content">
              <h3 class="recipe-title">Fresh Salad with Tahini Sauce</h3>
              <div class="recipe-meta">
                <span class="recipe-stat">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  25+ mins
                </span>
              </div>
              <button class="view-recipe-btn">See Complete Recipe</button>
            </div>
          </div>

          <!-- Recipe Card 2 -->
          <div class="recipe-card">
            <div class="recipe-image img2"></div>
            <div class="recipe-content">
              <h3 class="recipe-title">Chili con Carne with Nachos Chips</h3>
              <div class="recipe-meta">
                <span class="recipe-stat">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  150+ mins
                </span>
              </div>
              <button class="view-recipe-btn">See Complete Recipe</button>
            </div>
          </div>

          <!-- Recipe Card 3 -->
          <div class="recipe-card">
            <div class="recipe-image img3"></div>
            <div class="recipe-content">
              <h3 class="recipe-title">Sour & Spicy Korean Kimchi</h3>
              <div class="recipe-meta">
                <span class="recipe-stat">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  200+ mins
                </span>
              </div>
              <button class="view-recipe-btn">See Complete Recipe</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Recipe -->
    <section class="featured-recipe">
      <div class="container">
        <div class="featured-content">
          <div class="featured-text">
            <h2 class="featured-title">
              Classic Italian <br />Beef Maltagliati
            </h2>
            <p class="featured-description">
              Layers of spicy goodness, hearty meat, and savory sauces. A
              timeless favorite with Maltagliati pasta.
            </p>
            <button class="primary-btn">View Recipe</button>
          </div>
          <div class="featured-image"></div>
        </div>
      </div>
    </section>

    <!-- Join Community Section -->
    <section class="join-section">
      <div class="container join-container">
        <div class="join-card">
          <h3 class="join-title">Join Our Community</h3>
          <p class="join-stat">1,200+ Members</p>
          <div class="members-avatars">
            <div class="avatar"></div>
            <div class="avatar"></div>
            <div class="avatar"></div>
            <div class="avatar more">+</div>
          </div>
        </div>
        <div class="newsletter-container">
          <div class="newsletter-content">
            <h2 class="newsletter-logo">Cook<span>ly</span></h2>
            <p class="newsletter-text">
              Join Cookly now and embark on a culinary journey to explore,
              create, and savor amazing recipes!
            </p>
            <div class="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address..."
                class="newsletter-input"
              />
              <button class="newsletter-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-group">
          <h4 class="footer-title">Company</h4>
          <a href="#" class="footer-link">About Us</a>
          <a href="#" class="footer-link">Our Stories</a>
          <a href="#" class="footer-link">Work with Us</a>
          <a href="#" class="footer-link">User Testimonials</a>
        </div>

        <div class="footer-group">
          <h4 class="footer-title">Support</h4>
          <a href="#" class="footer-link">FAQ</a>
          <a href="#" class="footer-link">Membership</a>
          <a href="#" class="footer-link">User Policy</a>
          <a href="#" class="footer-link">Customer Support</a>
        </div>

        <div class="footer-group">
          <h4 class="footer-title">Contact</h4>
          <a href="#" class="footer-link">Phone Number</a>
          <a href="#" class="footer-link">Email Address</a>
          <a href="#" class="footer-link">Social Media</a>
          <a href="#" class="footer-link">Company Location</a>
        </div>
      </div>
      <div class="container copyright">
        <p>Copyright © 2023 Cookly</p>
        <p>Privacy Policy | Terms and Condition</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: "CooklyHome",
};
</script>

<style scoped>
/* Variables */
:root {
  --primary: #ff9f1c;
  --primary-dark: #e78c0e;
  --text-dark: #2a2a2a;
  --text-medium: #4a4a4a;
  --text-light: #6a6a6a;
  --bg-light: #fff8ee;
  --gray-light: #f5f5f5;
  --white: #ffffff;
  --shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  --radius: 8px;
  --transition: all 0.3s ease;
}

/* Reset & Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Inter", "Segoe UI", sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header Styles */
.header {
  background: var(--white);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
  height: 70px;
  display: flex;
  align-items: center;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-dark);
}

.logo span {
  color: var(--primary);
}

.main-nav {
  display: flex;
  gap: 32px;
}

.nav-link {
  color: var(--text-medium);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: var(--transition);
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary);
}

.search-container {
  display: flex;
  align-items: center;
  background: var(--gray-light);
  border-radius: 20px;
  overflow: hidden;
  width: 220px;
}

.search-input {
  background: transparent;
  border: none;
  padding: 8px 12px;
  font-size: 14px;
  width: 100%;
  outline: none;
}

.search-btn {
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  cursor: pointer;
  color: var(--text-light);
  transition: var(--transition);
}

.search-btn:hover {
  color: var(--primary);
}

/* Hero Section */
.hero {
  background: linear-gradient(
      rgba(255, 255, 255, 0.85),
      rgba(255, 255, 255, 0.85)
    ),
    url("https://source.unsplash.com/random/1200x600/?food,dish") no-repeat
      center/cover;
  padding: 80px 0;
  margin-bottom: 60px;
}

.hero-container {
  display: flex;
  align-items: center;
}

.hero-content {
  max-width: 600px;
}

.hero-title {
  font-size: 48px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 16px;
}

.hero-title span {
  color: var(--primary);
}

.hero-subtitle {
  font-size: 18px;
  color: var(--text-medium);
  margin-bottom: 32px;
}

/* Category Section */
.category-section {
  margin-bottom: 60px;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 32px;
}

.section-title span {
  color: var(--primary);
}

.category-nav {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.category-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 50px;
  background: var(--gray-light);
  border: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  cursor: pointer;
  transition: var(--transition);
}

.category-btn:hover,
.category-btn.active {
  background: var(--primary);
  color: var(--white);
}

.category-icon {
  font-size: 16px;
}

/* Recipe Carousel */
.recipes-carousel {
  margin-bottom: 60px;
}

.carousel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.control-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--white);
  border: 1px solid var(--gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
}

.control-btn:hover {
  background: var(--primary);
  color: var(--white);
  border-color: var(--primary);
}

.pagination {
  font-size: 14px;
  color: var(--text-medium);
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.recipe-card {
  background: var(--white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
}

.recipe-image {
  height: 200px;
  background-size: cover;
  background-position: center;
}

.img1 {
  background-image: url("https://source.unsplash.com/random/600x400/?salad,vegetable");
}

.img2 {
  background-image: url("https://source.unsplash.com/random/600x400/?chili,mexican");
}

.img3 {
  background-image: url("https://source.unsplash.com/random/600x400/?kimchi,korean");
}

.recipe-content {
  padding: 20px;
}

.recipe-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}

.recipe-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.recipe-stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-light);
}

.view-recipe-btn {
  width: 100%;
  padding: 10px 0;
  background: var(--white);
  border: 1px solid var(--gray-light);
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  cursor: pointer;
  transition: var(--transition);
}

.view-recipe-btn:hover {
  background: var(--primary);
  color: var(--white);
  border-color: var(--primary);
}

/* Featured Recipe */
.featured-recipe {
  background: var(--bg-light);
  padding: 60px 0;
  margin-bottom: 60px;
}

.featured-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.featured-title {
  font-size: 36px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 16px;
  color: var(--primary);
}

.featured-description {
  font-size: 16px;
  color: var(--text-medium);
  margin-bottom: 24px;
  max-width: 90%;
}

.primary-btn {
  padding: 12px 24px;
  background: var(--primary);
  color: var(--white);
  border: none;
  border-radius: var(--radius);
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.primary-btn:hover {
  background: var(--primary-dark);
}

.featured-image {
  height: 350px;
  background: url("https://source.unsplash.com/random/600x400/?pasta,italian")
    no-repeat center/cover;
  border-radius: var(--radius);
}

/* Join Section */
.join-section {
  margin-bottom: 60px;
}

.join-container {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px;
}

.join-card {
  background: var(--white);
  border-radius: var(--radius);
  padding: 30px;
  box-shadow: var(--shadow);
}

.join-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.join-stat {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 20px;
}

.members-avatars {
  display: flex;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--gray-light);
  margin-right: -12px;
  border: 2px solid var(--white);
}

.avatar.more {
  background: var(--primary);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.newsletter-container {
  background: var(--primary);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  align-items: center;
}

.newsletter-content {
  padding: 40px;
  color: var(--white);
}

.newsletter-logo {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
}

.newsletter-logo span {
  opacity: 0.8;
}

.newsletter-text {
  margin-bottom: 24px;
  font-size: 16px;
  max-width: 90%;
}

.newsletter-form {
  display: flex;
  gap: 12px;
}

.newsletter-input {
  flex: 1;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: var(--radius);
  padding: 12px 16px;
  color: var(--white);
  outline: none;
}

.newsletter-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.newsletter-btn {
  background: var(--white);
  color: var(--primary);
  border: none;
  border-radius: var(--radius);
  padding: 12px 20px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.newsletter-btn:hover {
  background: rgba(255, 255, 255, 0.9);
}

/* Footer */
.footer {
  background: #222;
  color: var(--white);
  padding: 60px 0 20px;
}

.footer-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 40px;
}

.footer-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--primary);
}

.footer-link {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  margin-bottom: 10px;
  font-size: 14px;
  transition: var(--transition);
}

.footer-link:hover {
  color: var(--primary);
}

.copyright {
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}

/* Responsive Styles */
@media (max-width: 992px) {
  .recipe-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .featured-content,
  .join-container {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .recipe-grid {
    grid-template-columns: 1fr;
  }

  .footer-container {
    grid-template-columns: 1fr 1fr;
  }

  .nav-link {
    display: none;
  }

  .header-container {
    justify-content: space-between;
  }
}

@media (max-width: 576px) {
  .footer-container {
    grid-template-columns: 1fr;
  }

  .copyright {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }

  .hero-title {
    font-size: 36px;
  }
}
</style>
