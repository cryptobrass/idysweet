import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";

import { OrderChat } from "../components/OrderChat";
import logoImage from "../assets/idysweet.jpg";

const accessoriesImage = "/images/accessories.jpg";
const heroImage = "/images/idysweet-home-hero.webp";
const shoeCategoryImage = "/images/idysweet-category-shoes.webp";
const handbagCategoryImage = "/images/idysweet-category-handbags.webp";
const ladiesCategoryImage = "/images/idysweet-category-ladies.webp";
const kidsCategoryImage = "/images/idysweet-category-kids.webp";

const whatsappNumber = "2348038667272";
const boutiqueAddress = "72 Oron Road, Before the Roundabout, Uyo, Akwa Ibom State, Nigeria";
const boutiqueCoordinates = "5.0299352,7.9341357";
const boutiqueMapQuery = encodeURIComponent(boutiqueCoordinates);
const boutiqueMapEmbedUrl = `https://maps.google.com/maps?q=${boutiqueMapQuery}&z=17&output=embed`;
const boutiqueDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${boutiqueMapQuery}`;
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
    image: handbagCategoryImage,
    alt: "Pink handbag with gold chain detail",
  },
  {
    category: "Clothing",
    name: "The Soft Muse Midi Dress",
    price: "₦24,500",
    image: ladiesCategoryImage,
    alt: "Nigerian woman wearing a fashionable plum outfit",
  },
  {
    category: "Shoes & sneakers",
    name: "Everyday Elevated Heels",
    price: "₦34,000",
    image: shoeCategoryImage,
    alt: "Pink heels styled on a display stand",
  },
  {
    category: "Accessories",
    name: "The Golden Hour Accessories Edit",
    price: "₦15,500",
    image: accessoriesImage,
    alt: "Delicate layered necklaces worn against a white blouse",
  },
];

const collections = [
  {
    number: "01",
    anchorId: "collection-shoes",
    title: "Shoes",
    subtitle: "Step out in style",
    action: "Shop shoes",
    image: shoeCategoryImage,
    alt: "Pink heels styled on a display stand",
  },
  {
    number: "02",
    anchorId: "collection-handbags",
    title: "Handbags",
    subtitle: "Carry a little elegance",
    action: "Shop bags",
    image: handbagCategoryImage,
    alt: "Pink handbag with gold chain detail",
  },
  {
    number: "03",
    anchorId: "collection-ladies",
    title: "Ladies clothes",
    subtitle: "Dress to impress",
    action: "Shop clothes",
    image: ladiesCategoryImage,
    alt: "Nigerian woman wearing a fashionable plum outfit",
  },
  {
    number: "04",
    anchorId: "collection-kids",
    title: "Kids clothes",
    subtitle: "Little looks, big smiles",
    action: "Shop kids",
    image: kidsCategoryImage,
    alt: "Nigerian children wearing colourful outfits",
  },
];

const questions = [
  {
    question: "What can I find at Idysweet?",
    answer:
      "We offer fashionable clothing, shoes, handbags, accessories and stylish outfits for men, ladies and kids.",
  },
  {
    question: "How do I ask about a product?",
    answer: "You can contact us through WhatsApp or use our Order Now shopping assistant.",
  },
  {
    question: "Are the prices shown final prices?",
    answer: "Please confirm the current price and availability with us before placing your order.",
  },
  {
    question: "Where is the boutique located?",
    answer: "We are at 72 Oron Road, Before the Roundabout, Uyo, Akwa Ibom State.",
  },
  {
    question: "Can I call or WhatsApp before visiting?",
    answer: "Absolutely! Call or WhatsApp us on 08038667272.",
  },
  {
    question: "Do you sell both men's and women's fashion?",
    answer: "Yes! We have fashionable selections for men, ladies and kids.",
  },
  {
    question: "Do you sell children's clothing?",
    answer: "Yes! We offer stylish clothing and fashion items for children.",
  },
  {
    question: "What types of shoes do you sell?",
    answer:
      "We offer different fashionable footwear styles. Contact us to check available options.",
  },
  {
    question: "Do you sell handbags and purses?",
    answer: "Yes! Contact us to explore our available handbag styles.",
  },
  {
    question: "Can I see pictures of available products?",
    answer: "Yes! Send us a WhatsApp message and ask about the items you're interested in.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Click the Order Now button, select your preferred category and follow the shopping assistant's instructions.",
  },
  {
    question: "Can I order through WhatsApp?",
    answer:
      "Yes! You can make enquiries and discuss your preferred items directly with us on WhatsApp.",
  },
  {
    question: "Can I request a particular style or design?",
    answer: "Of course! Describe what you have in mind and contact us to check availability.",
  },
  {
    question: "Do you have different sizes?",
    answer: "Sizes vary by product. Please enquire about the available sizes before ordering.",
  },
  {
    question: "Can I visit the boutique to shop in person?",
    answer: "Definitely! We welcome customers to visit our boutique in Uyo.",
  },
  {
    question: "Do you offer delivery?",
    answer: "Please contact us to confirm delivery availability, locations and charges.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "Please contact us directly for information about available payment options.",
  },
  {
    question: "Can I buy gifts for someone?",
    answer: "Yes! Contact us and let us help you find something lovely.",
  },
  {
    question: "How can I find your boutique?",
    answer:
      "We are located at 72 Oron Road, Before the Roundabout, Uyo. You can also use the Get Directions link on our website.",
  },
  {
    question: "How can I stay updated on new arrivals?",
    answer:
      "Follow our social media pages or contact us on WhatsApp for updates about new fashion arrivals.",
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
        content: "Find your next favourite look at Idysweet Tees & More in Uyo, Akwa Ibom State.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".scroll-fly-in"));

    if (
      targets.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.remove("is-pending");
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    targets.forEach((target) => {
      const { top, bottom } = target.getBoundingClientRect();

      if (top < window.innerHeight && bottom > 0) {
        target.classList.add("is-visible");
      } else {
        target.classList.add("is-pending");
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="announcement-bar">
          <Truck aria-hidden="true" size={16} strokeWidth={1.7} />
          <span>Fresh looks, lovely prices, all in one place</span>
          <span className="announcement-bar__dot" aria-hidden="true">
            |
          </span>
          <a href="#collections">Shop smart. Dress better.</a>
          <Heart aria-hidden="true" size={14} fill="currentColor" />
        </div>

        <div className="navigation-wrap">
          <div className="navigation-inner">
            <a className="brand-lockup" href="#home" aria-label="Idysweet Tees & More, home">
              <img className="brand-lockup__mark" src={logoImage} alt="" width={64} height={64} />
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
              {menuOpen ? (
                <X aria-hidden="true" size={22} />
              ) : (
                <Menu aria-hidden="true" size={22} />
              )}
            </button>

            <nav
              className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
              id="primary-navigation"
              aria-label="Primary navigation"
            >
              {navigation.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <div className="header-socials" aria-label="Social media">
                <span className="header-social-icon" role="img" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 3v11.2a4.2 4.2 0 1 1-3-4V6.8c2.7 2.4 4.7 2.6 7 2.7V6.2c-1.7-.2-3-1.2-3.5-3.2H15Z" />
                  </svg>
                </span>
                <span className="header-social-icon" role="img" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".75" />
                  </svg>
                </span>
                <span className="header-social-icon" role="img" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6h1.7V4.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6V11H7v3h2.6v8h3.9Z" />
                  </svg>
                </span>
                <span className="header-social-icon" role="img" aria-label="X">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2H4.3l13.3 17.5Z" />
                  </svg>
                </span>
                <span className="header-social-icon" role="img" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.95 4.57a10 10 0 0 1-2.83.78 4.94 4.94 0 0 0 2.17-2.72 9.9 9.9 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.39 4.48A13.98 13.98 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.9 4.9 0 0 1-2.22.08 4.94 4.94 0 0 0 4.6 3.42A9.88 9.88 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.05 0 14-7.5 14-14v-.64a10 10 0 0 0 2.4-2.54Z" />
                  </svg>
                </span>
              </div>
              <a
                className="header-whatsapp"
                href={whatsappLink("Hello Idysweet!")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" size={17} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src={heroImage}
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
          />
          <div className="hero__inner page-container">
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span aria-hidden="true" /> A little style goes a long way
              </p>
              <h1 id="hero-title">
                <span className="hero__script">Style.</span>
                <span className="hero__headline">Fashion for Every You</span>
              </h1>
              <p className="hero__description">
                Trendy outfits, stylish accessories and more... because you deserve the best.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#shop">
                  <ShoppingBag aria-hidden="true" size={17} /> Shop now{" "}
                  <ArrowRight aria-hidden="true" size={17} />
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
              <span>
                Look good,
                <br />
                feel great!
              </span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section
          className="section collections-section"
          id="collections"
          aria-labelledby="collections-title"
        >
          <div className="page-container">
            <div className="section-heading section-heading--center">
              <p className="section-eyebrow scroll-fly-in">A LITTLE SOMETHING FOR EVERYONE</p>
              <h2 className="scroll-fly-in" id="collections-title">
                Find your <em>feel-good look.</em>
              </h2>
            </div>

            <div className="collections-grid">
              {collections.map((collection) => (
                <a
                  className="collection-card collection-card--category scroll-fly-in"
                  href="#shop"
                  id={collection.anchorId}
                  key={collection.number}
                >
                  <img
                    src={collection.image}
                    alt={collection.alt}
                    width={1472}
                    height={1104}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="collection-card__copy">
                    <span className="collection-card__title">{collection.title}</span>
                    <span className="collection-card__subtitle">{collection.subtitle}</span>
                    <span className="collection-card__shop">
                      {collection.action} <ArrowRight aria-hidden="true" size={14} />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section shop-section" id="shop" aria-labelledby="shop-title">
          <div className="page-container">
            <div className="section-heading section-heading--shop">
              <div>
                <p className="section-eyebrow scroll-fly-in">A FEW FAVOURITES</p>
                <h2 className="scroll-fly-in" id="shop-title">
                  Our best <em>sellers.</em>
                </h2>
                <p className="section-intro scroll-fly-in">
                  Little details, big outfit energy. Start with a few of our favourite looks.
                </p>
              </div>
              <a className="text-link section-heading__link scroll-fly-in" href="#contact">
                Ask about a look <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>

            <p className="price-note scroll-fly-in">
              Suggested prices in Naira for this showcase · Message us to confirm today’s price and
              availability.
            </p>

            <div className="shop-grid">
              {products.map((product) => (
                <article className="product-card scroll-fly-in" key={product.name}>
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
                        href={whatsappLink(
                          `Hello Idysweet, I’d love to ask about ${product.name}.`,
                        )}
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

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="about-layout page-container">
            <div className="about-photo-wrap">
              <img
                className="about-photo scroll-fly-in"
                src={heroImage}
                alt="Three Nigerian women modelling colourful modern outfits"
                width={1472}
                height={1104}
                loading="lazy"
                decoding="async"
              />
              <div className="about-photo-note scroll-fly-in">
                <span className="about-photo-note__mark">I.</span>
                <span>
                  Everyday style,
                  <br />
                  with a little extra.
                </span>
              </div>
            </div>

            <div className="about-copy">
              <p className="section-eyebrow scroll-fly-in">A NOTE FROM IDYSWEET</p>
              <h2 className="scroll-fly-in" id="about-title">
                Style should feel like a treat, <em>not a splurge.</em>
              </h2>
              <p className="about-copy__intro scroll-fly-in">
                At Idysweet Tees &amp; More, we believe everyone deserves to feel good in what they
                wear. We bring together stylish bags, clothing, shoes and accessories that make
                getting dressed feel a little more special—and a lot more accessible.
              </p>
              <p className="about-copy__followup scroll-fly-in">
                Come as you are, find what feels like you, and leave ready to slay on a budget.
              </p>
              <a className="button button--outline scroll-fly-in" href="#contact">
                Come say hello <ArrowRight aria-hidden="true" size={17} />
              </a>
              <div className="about-signoff scroll-fly-in">
                <span>Idysweet</span>
                <small>TEES &amp; MORE · UYO</small>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-section__inner page-container">
            <div className="contact-copy">
              <p className="section-eyebrow section-eyebrow--light scroll-fly-in">
                YOUR NEXT LOOK IS WAITING
              </p>
              <h2 className="scroll-fly-in" id="contact-title">
                Let’s make it <em>your style.</em>
              </h2>
              <p className="contact-copy__intro scroll-fly-in">
                Have a question, spotted a favourite, or want to visit? We’d love to hear from you.
              </p>
              <div className="contact-actions">
                <a
                  className="button button--champagne scroll-fly-in"
                  href={whatsappLink("Hello Idysweet! I’d love to see what’s available.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden="true" size={17} /> WhatsApp us
                </a>
                <a
                  className="button button--contact-outline scroll-fly-in"
                  href="tel:+2348038667272"
                >
                  <Phone aria-hidden="true" size={16} /> Call 08038667272
                </a>
              </div>
            </div>

            <a
              className="contact-brand scroll-fly-in"
              href="#home"
              aria-label="Idysweet Tees & More home"
            >
              <img
                className="contact-brand__logo"
                src={logoImage}
                alt=""
                width={88}
                height={88}
              />
              <span className="contact-brand__tagline">Unisex outfits &amp; accessories</span>
            </a>

            <div className="contact-details">
              <div className="contact-detail scroll-fly-in">
                <span className="contact-detail__icon">
                  <MapPin aria-hidden="true" size={19} />
                </span>
                <div>
                  <p className="contact-detail__label">COME FIND US</p>
                  <address>
                    72 Oron Road,
                    <br />
                    Before the Roundabout,
                    <br />
                    Uyo, Akwa Ibom State, Nigeria
                  </address>
                  <a
                    className="contact-detail__map"
                    href={boutiqueDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </div>
              </div>
              <div className="contact-detail scroll-fly-in">
                <span className="contact-detail__icon">
                  <Phone aria-hidden="true" size={18} />
                </span>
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

        <section
          className="section location-section"
          id="location"
          aria-labelledby="location-title"
        >
          <div className="location-layout page-container">
            <div className="location-copy">
              <p className="section-eyebrow scroll-fly-in">A LITTLE HELLO IN PERSON</p>
              <h2 className="scroll-fly-in" id="location-title">
                Come Visit Our Boutique
              </h2>
              <p className="location-copy__intro scroll-fly-in">
                We'd love to welcome you! Find us in the heart of Uyo.
              </p>
              <address className="scroll-fly-in">
                72 Oron Road,
                <br />
                Before the Roundabout,
                <br />
                Uyo, Akwa Ibom State, Nigeria.
              </address>
              <a
                className="location-directions scroll-fly-in"
                href={boutiqueDirectionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get Directions <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
            <div className="location-map scroll-fly-in">
              <iframe
                title="Google Map for 72 Oron Road, Uyo"
                src={boutiqueMapEmbedUrl}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-layout page-container">
            <div className="faq-intro">
              <p className="section-eyebrow scroll-fly-in">THE LITTLE DETAILS</p>
              <h2 className="scroll-fly-in" id="faq-title">
                A few things <em>you might wonder.</em>
              </h2>
              <p className="scroll-fly-in">
                Still curious? Send us a message and we’ll be happy to help.
              </p>
              <a
                className="text-link scroll-fly-in"
                href={whatsappLink("Hello Idysweet, I have a question.")}
                target="_blank"
                rel="noreferrer"
              >
                Ask us on WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>

            <div className="faq-list">
              {questions.map((item, index) => (
                <article
                  className={`faq-item scroll-fly-in${openFaqs.has(index) ? " is-open" : ""}`}
                  key={item.question}
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <button
                    className="faq-item__trigger"
                    type="button"
                    aria-expanded={openFaqs.has(index)}
                    aria-controls={`faq-answer-${index + 1}`}
                    onClick={() => {
                      setOpenFaqs((current) => {
                        const next = new Set(current);
                        if (next.has(index)) {
                          next.delete(index);
                        } else {
                          next.add(index);
                        }
                        return next;
                      });
                    }}
                  >
                    <span className="faq-item__number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-item__question" id={`faq-question-${index + 1}`}>
                      {item.question}
                    </span>
                    <span className="faq-item__toggle" aria-hidden="true" />
                  </button>
                  <div
                    className="faq-item__panel"
                    id={`faq-answer-${index + 1}`}
                    role="region"
                    aria-labelledby={`faq-question-${index + 1}`}
                    aria-hidden={!openFaqs.has(index)}
                  >
                    <div className="faq-item__panel-inner">
                      <p className="faq-item__answer">{item.answer}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__main page-container">
          <a
            className="brand-lockup brand-lockup--footer scroll-fly-in"
            href="#home"
            aria-label="Idysweet Tees & More, back to top"
          >
            <img
              className="brand-lockup__mark"
              src={logoImage}
              alt=""
              width={64}
              height={64}
              loading="lazy"
            />
            <span className="brand-lockup__wordmark">
              <span>Idysweet</span>
              <small>TEES &amp; MORE</small>
            </span>
          </a>
          <p className="site-footer__tagline scroll-fly-in">...Slay on a Budget</p>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a className="scroll-fly-in" href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="site-footer__bottom page-container">
          <p className="scroll-fly-in">© {new Date().getFullYear()} Idysweet Tees &amp; More</p>
          <p className="scroll-fly-in">Uyo, Akwa Ibom State, Nigeria</p>
          <a className="scroll-fly-in" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
      <OrderChat />
    </div>
  );
}
