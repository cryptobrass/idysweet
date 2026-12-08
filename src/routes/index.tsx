import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

import accessoriesImage from "../assets/idysweet-accessories.webp.asset.json";
import clothingImage from "../assets/idysweet-clothing.webp.asset.json";
import footwearImage from "../assets/idysweet-footwear.webp.asset.json";
import handbagImage from "../assets/idysweet-handbag.webp.asset.json";
import heroImage from "../assets/idysweet-editorial-hero.webp.asset.json";
import logoImage from "../assets/idysweet-logo.jpg.asset.json";

const whatsappNumber = "2348038667272";
const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "Collections", href: "#collections" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "FAQ", href: "#faq" },
];

const products = [
  {
    category: "Bags",
    name: "The Signature Structured Tote",
    price: "₦32,500",
    image: handbagImage.url,
    alt: "Warm cognac structured handbag with gold-tone hardware on a limestone plinth",
  },
  {
    category: "Clothing",
    name: "The Soft Muse Midi Dress",
    price: "₦24,500",
    image: clothingImage.url,
    alt: "Model in a flowing taupe midi dress in a sunlit cream studio",
  },
  {
    category: "Shoes & sneakers",
    name: "Everyday Elevated Sneakers",
    price: "₦34,000",
    image: footwearImage.url,
    alt: "Cream and sand sneakers styled on warm stone steps",
  },
  {
    category: "Accessories",
    name: "The Golden Hour Accessories Edit",
    price: "₦15,500",
    image: accessoriesImage.url,
    alt: "Sunglasses, gold-tone jewellery and a slim watch on pale limestone",
  },
];

const collections = [
  {
    number: "01",
    title: "Bags with presence",
    image: handbagImage.url,
    alt: "A sculptural cognac handbag in a warm neutral setting",
  },
  {
    number: "02",
    title: "The dress edit",
    image: clothingImage.url,
    alt: "A taupe midi dress styled for an elegant everyday look",
  },
  {
    number: "03",
    title: "Shoes for every step",
    image: footwearImage.url,
    alt: "Polished cream sneakers with subtle gold accents",
  },
  {
    number: "04",
    title: "Finishing touches",
    image: accessoriesImage.url,
    alt: "Sunglasses, delicate jewellery and a gold-tone watch",
  },
];

const questions = [
  {
    question: "What can I find at Idysweet?",
    answer:
      "Explore bags, fashionable clothing, shoes and sneakers, sunglasses, jewellery and other stylish accessories.",
  },
  {
    question: "How do I ask about a product?",
    answer:
      "Choose the WhatsApp link on a featured look, or message us directly. We can confirm availability and the latest price with you.",
  },
  {
    question: "Are the prices shown final prices?",
    answer:
      "The featured Naira prices are suggested estimates for this showcase. Please message us to confirm the current price and availability before purchasing.",
  },
  {
    question: "Where is the boutique located?",
    answer:
      "Visit Idysweet Tees & More at 72 Oron Road, before the roundabout, Uyo, Akwa Ibom State, Nigeria.",
  },
  {
    question: "Can I call or WhatsApp before visiting?",
    answer:
      "Absolutely. Call 08038667272 or send us a WhatsApp message before you make the trip.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Idysweet Tees & More | Slay on a Budget" },
      {
        name: "description",
        content:
          "Shop bags, clothing, shoes and accessories with Idysweet Tees & More, your Uyo boutique for elevated style on a budget.",
      },
      { property: "og:title", content: "Idysweet Tees & More | Slay on a Budget" },
      {
        property: "og:description",
        content:
          "Find your next favourite look at Idysweet Tees & More in Uyo, Akwa Ibom State.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="announcement-bar">
          <Sparkles aria-hidden="true" size={14} strokeWidth={1.6} />
          <span>Uyo’s home for style that feels like you</span>
          <span className="announcement-bar__dot" aria-hidden="true">
            ·
          </span>
          <a href="#collections">Discover the edit</a>
        </div>

        <div className="navigation-wrap">
          <div className="navigation-inner">
            <a className="brand-lockup" href="#home" aria-label="Idysweet Tees & More, home">
              <img
                className="brand-lockup__mark"
                src={logoImage.url}
                alt=""
                width={64}
                height={64}
              />
              <span className="brand-lockup__wordmark">
                <span>Idysweet</span>
                <small>TEES &amp; MORE</small>
              </span>
            </a>

            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>

            <nav
              className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
              id="primary-navigation"
              aria-label="Primary navigation"
            >
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a className="nav-contact-link" href="#contact">
              Visit the boutique <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src={heroImage.url}
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
          />
          <div className="hero__inner page-container">
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span aria-hidden="true" /> ...Slay on a Budget
              </p>
              <h1 id="hero-title">
                A little luxury,
                <br className="desktop-break" /> a lot of you.
              </h1>
              <p className="hero__description">
                Your style, your way. Discover the finishing touches that make an ordinary day
                feel unforgettable—without stretching your budget.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#shop">
                  Shop now <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className="text-link" href="#collections">
                  Explore collections <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
              <div className="hero__location">
                <MapPin aria-hidden="true" size={16} strokeWidth={1.7} />
                <span>Thoughtfully curated in Uyo, Akwa Ibom</span>
              </div>
            </div>
            <a className="hero__photo-note" href="#shop" aria-label="Browse the featured styles">
              <span>THE STYLE EDIT</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section className="brand-promises" aria-label="Idysweet boutique highlights">
          <div className="brand-promises__inner page-container">
            <p><Sparkles aria-hidden="true" size={16} /> Style for every day</p>
            <span className="brand-promises__divider" aria-hidden="true" />
            <p>Beautiful finds, friendlier prices</p>
            <span className="brand-promises__divider" aria-hidden="true" />
            <p>Rooted in Uyo, made for you</p>
          </div>
        </section>

        <section className="section shop-section" id="shop" aria-labelledby="shop-title">
          <div className="page-container">
            <div className="section-heading section-heading--shop">
              <div>
                <p className="section-eyebrow">A FEW FAVOURITES</p>
                <h2 id="shop-title">Find your next <em>favourite.</em></h2>
                <p className="section-intro">
                  Little details, big outfit energy. Start with a few of our favourite looks.
                </p>
              </div>
              <a className="text-link section-heading__link" href="#contact">
                Ask about a look <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>

            <p className="price-note">
              Suggested prices in Naira for this showcase · Message us to confirm today’s price and
              availability.
            </p>

            <div className="shop-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <a
                    className="product-card__image-link"
                    href={whatsappLink(`Hello Idysweet, I’d love to ask about ${product.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ask on WhatsApp about ${product.name}`}
                  >
                    <span className="product-card__image-frame">
                      <img
                        src={product.image}
                        alt={product.alt}
                        width={1472}
                        height={1104}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="product-card__image-label">THE IDYSWEET EDIT</span>
                    </span>
                  </a>
                  <div className="product-card__details">
                    <p className="product-card__category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <div className="product-card__bottom">
                      <span className="product-card__price">{product.price}</span>
                      <a
                        className="product-card__enquire"
                        href={whatsappLink(`Hello Idysweet, I’d love to ask about ${product.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Ask on WhatsApp about ${product.name} (${product.price} suggested)`}
                      >
                        Enquire <ArrowUpRight aria-hidden="true" size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section collections-section"
          id="collections"
          aria-labelledby="collections-title"
        >
          <div className="page-container">
            <div className="section-heading section-heading--center">
              <p className="section-eyebrow">MADE FOR YOUR MOMENTS</p>
              <h2 id="collections-title">A collection for <em>every mood.</em></h2>
              <p className="section-intro">
                From your everyday go-to to the little something that changes the whole look.
              </p>
            </div>

            <div className="collections-grid">
              {collections.map((collection) => (
                <a className="collection-card" href="#shop" key={collection.number}>
                  <img
                    src={collection.image}
                    alt={collection.alt}
                    width={1472}
                    height={1104}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="collection-card__number">{collection.number}</span>
                  <span className="collection-card__caption">
                    <span>{collection.title}</span>
                    <span className="collection-card__arrow">
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="about-layout page-container">
            <div className="about-photo-wrap">
              <img
                className="about-photo"
                src={clothingImage.url}
                alt="A model in a softly tailored taupe dress, surrounded by warm sunlight"
                width={1472}
                height={1104}
                loading="lazy"
                decoding="async"
              />
              <div className="about-photo-note">
                <span className="about-photo-note__mark">I.</span>
                <span>Everyday style,<br />with a little extra.</span>
              </div>
            </div>

            <div className="about-copy">
              <p className="section-eyebrow">A NOTE FROM IDYSWEET</p>
              <h2 id="about-title">Style should feel like a treat, <em>not a splurge.</em></h2>
              <p>
                At Idysweet Tees &amp; More, we believe everyone deserves to feel good in what they
                wear. We bring together stylish bags, clothing, shoes and accessories that make
                getting dressed feel a little more special—and a lot more accessible.
              </p>
              <p>
                Come as you are, find what feels like you, and leave ready to slay on a budget.
              </p>
              <a className="button button--outline" href="#contact">
                Come say hello <ArrowRight aria-hidden="true" size={17} />
              </a>
              <div className="about-signoff">
                <span>Idysweet</span>
                <small>TEES &amp; MORE · UYO</small>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-section__inner page-container">
            <div className="contact-copy">
              <p className="section-eyebrow section-eyebrow--light">YOUR NEXT LOOK IS WAITING</p>
              <h2 id="contact-title">Let’s make it <em>your style.</em></h2>
              <p className="contact-copy__intro">
                Have a question, spotted a favourite, or want to visit? We’d love to hear from you.
              </p>
              <div className="contact-actions">
                <a
                  className="button button--champagne"
                  href={whatsappLink("Hello Idysweet! I’d love to see what’s available.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden="true" size={17} /> WhatsApp us
                </a>
                <a className="button button--contact-outline" href="tel:+2348038667272">
                  <Phone aria-hidden="true" size={16} /> Call 08038667272
                </a>
              </div>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail__icon"><MapPin aria-hidden="true" size={19} /></span>
                <div>
                  <p className="contact-detail__label">COME FIND US</p>
                  <address>
                    72 Oron Road,<br />
                    Before the Roundabout,<br />
                    Uyo, Akwa Ibom State, Nigeria
                  </address>
                  <a
                    className="contact-detail__map"
                    href="https://maps.google.com/?q=72+Oron+Road%2C+Uyo%2C+Akwa+Ibom+State%2C+Nigeria"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__icon"><Phone aria-hidden="true" size={18} /></span>
                <div>
                  <p className="contact-detail__label">CALL OR WHATSAPP</p>
                  <a className="contact-detail__phone" href="tel:+2348038667272">
                    08038667272
                  </a>
                  <p className="contact-detail__hint">We’re just a message away.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-layout page-container">
            <div className="faq-intro">
              <p className="section-eyebrow">THE LITTLE DETAILS</p>
              <h2 id="faq-title">A few things <em>you might wonder.</em></h2>
              <p>Still curious? Send us a message and we’ll be happy to help.</p>
              <a className="text-link" href={whatsappLink("Hello Idysweet, I have a question.")} target="_blank" rel="noreferrer">
                Ask us on WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>

            <div className="faq-list">
              {questions.map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-item__number">0{index + 1}</span>
                    <span className="faq-item__question">{item.question}</span>
                    <span className="faq-item__toggle" aria-hidden="true" />
                  </summary>
                  <p className="faq-item__answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__main page-container">
          <a className="brand-lockup brand-lockup--footer" href="#home" aria-label="Idysweet Tees & More, back to top">
            <img className="brand-lockup__mark" src={logoImage.url} alt="" width={64} height={64} loading="lazy" />
            <span className="brand-lockup__wordmark">
              <span>Idysweet</span>
              <small>TEES &amp; MORE</small>
            </span>
          </a>
          <p className="site-footer__tagline">...Slay on a Budget</p>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="site-footer__bottom page-container">
          <p>© {new Date().getFullYear()} Idysweet Tees &amp; More</p>
          <p>Uyo, Akwa Ibom State, Nigeria</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
