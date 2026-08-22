import React from "react";
import { Link } from "react-router-dom";
import {
  User,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import "./home.css";

const Home = () => {
  return (
    <div className="home">

      {/* Top Announcement */}
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹499
      </div>

      {/* Header */}
      <header className="navbar">

        <div className="top-links">
          <span>Track Order</span>
          <span>|</span>
          <span>Help</span>
          <span>|</span>
          <span>Store Locator</span>
        </div>

        <div className="nav-content">

          {/* Logo */}
          <Link to="/" className="logo">
            URBANOVA
          </Link>

          {/* Navigation */}
          <nav>
            <Link to="/new">NEW IN</Link>
            <Link to="/men">MEN</Link>
            <Link to="/women">WOMEN</Link>
            <Link to="/clothing">CLOTHING</Link>
            <Link to="/glasses">GLASSES</Link>
            <Link to="/accessories">ACCESSORIES</Link>
            <Link to="/sale" className="sale">
              SALE
            </Link>
          </nav>

          {/* Icons */}
          <div className="nav-icons">
            <Link to="/login">
              <User size={23} />
            </Link>

            <Link to="/wishlist">
              <Heart size={23} />
            </Link>

            <Link to="/cart">
              <ShoppingBag size={23} />
            </Link>
          </div>

        </div>
      </header>

      {/* Hero */}
      <section className="hero">

        <img
          src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=2000&q=80"
          alt="Fashion collection"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p>THE EVERYDAY EDIT</p>

          <h1>
            EVERYDAY
            <br />
            ELEVATED.
          </h1>

          <span>
            CLEAN ESSENTIALS. MODERN ATTITUDE.
          </span>

          <Link to="/clothing" className="shop-button">
            SHOP NOW
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Slider arrows */}
        <button className="slider left">
          <ChevronLeft size={25} />
        </button>

        <button className="slider right">
          <ChevronRight size={25} />
        </button>

        <div className="slider-dots">
          <span className="active"></span>
          <span></span>
          <span></span>
        </div>

      </section>

      {/* Categories */}
      <section className="categories">

        <Link to="/clothing" className="category-card">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=80"
            alt="Clothing"
          />

          <div className="category-overlay"></div>

          <div className="category-content">
            <h2>CLOTHING</h2>
            <p>COMFORT. QUALITY. STYLE.</p>
            <span>SHOP NOW →</span>
          </div>
        </Link>

        <Link to="/glasses" className="category-card">
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80"
            alt="Glasses"
          />

          <div className="category-overlay"></div>

          <div className="category-content">
            <h2>GLASSES</h2>
            <p>SEE THE WORLD IN STYLE.</p>
            <span>SHOP NOW →</span>
          </div>
        </Link>

      </section>

      {/* Featured Section */}
      <section className="featured">

        <div className="section-heading">
          <p>DISCOVER YOUR STYLE</p>
          <h2>SHOP THE LATEST</h2>
        </div>

        <div className="featured-grid">

          <Link to="/men">
            <img
              src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80"
              alt="Men collection"
            />
            <h3>MEN'S COLLECTION</h3>
            <span>EXPLORE →</span>
          </Link>

          <Link to="/women">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80"
              alt="Women's collection"
            />
            <h3>WOMEN'S COLLECTION</h3>
            <span>EXPLORE →</span>
          </Link>

          <Link to="/accessories">
            <img
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80"
              alt="Accessories"
            />
            <h3>ACCESSORIES</h3>
            <span>EXPLORE →</span>
          </Link>

        </div>

      </section>

      {/* Footer */}
      <footer>
        <div className="footer-logo">URBANOVA</div>

        <div className="footer-links">
          <Link to="/about">ABOUT US</Link>
          <Link to="/contact">CONTACT</Link>
          <Link to="/privacy">PRIVACY POLICY</Link>
          <Link to="/terms">TERMS & CONDITIONS</Link>
        </div>

        <p>© 2026 URBANOVA. ALL RIGHTS RESERVED.</p>
      </footer>

    </div>
  );
};

export default Home;