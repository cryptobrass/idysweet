import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

type FashionCategory = "Men's Fashion" | "Ladies' Fashion" | "Kids' Fashion";
type ChatStep = "fashion" | "products" | "preference" | "specific" | "name" | "complete";
type ShoppingPreference = "link" | "specific";

const categoryOptions: FashionCategory[] = ["Men's Fashion", "Ladies' Fashion", "Kids' Fashion"];

const productOptions: Record<FashionCategory, string[]> = {
  "Men's Fashion": ["Shoes", "Shirts & Tops", "Trousers", "Bags & Accessories"],
  "Ladies' Fashion": [
    "Shoes",
    "Handbags",
    "Blouses & Tops",
    "Ladies' Trousers",
    "Dresses & Gowns",
    "Accessories",
  ],
  "Kids' Fashion": ["Kids' Shoes", "Girls' Clothes", "Boys' Clothes", "Bags & Accessories"],
};

function getCollectionHref(category: FashionCategory, product: string) {
  if (/shoes/i.test(product)) return "#collection-shoes";
  if (/bags|handbags/i.test(product)) return "#collection-handbags";
  if (category === "Kids' Fashion" && /clothes/i.test(product)) return "#collection-kids";
  if (category === "Ladies' Fashion" && /tops|trousers|dresses|gowns/i.test(product)) {
    return "#collection-ladies";
  }
  return "#shop";
}

export function OrderChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>("fashion");
  const [category, setCategory] = useState<FashionCategory | null>(null);
  const [product, setProduct] = useState<string | null>(null);
  const [preference, setPreference] = useState<ShoppingPreference | null>(null);
  const [specificItem, setSpecificItem] = useState("");
  const [customerName, setCustomerName] = useState("");
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [isOpen, step, category, product, preference, specificItem, customerName]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const selectCategory = (selection: FashionCategory) => {
    setCategory(selection);
    setProduct(null);
    setPreference(null);
    setSpecificItem("");
    setCustomerName("");
    setStep("products");
  };

  const selectProduct = (selection: string) => {
    setProduct(selection);
    setPreference(null);
    setSpecificItem("");
    setCustomerName("");
    setStep("preference");
  };

  const selectPreference = (selection: ShoppingPreference) => {
    setPreference(selection);
    setSpecificItem("");
    setCustomerName("");
    setStep(selection === "specific" ? "specific" : "name");
  };

  const goBack = () => {
    switch (step) {
      case "products":
        setCategory(null);
        setStep("fashion");
        break;
      case "preference":
        setProduct(null);
        setStep("products");
        break;
      case "specific":
        setPreference(null);
        setSpecificItem("");
        setStep("preference");
        break;
      case "name":
        setCustomerName("");
        setStep(preference === "specific" ? "specific" : "preference");
        if (preference === "link") setPreference(null);
        break;
      case "complete":
        setCustomerName("");
        setStep("name");
        break;
      case "fashion":
        break;
    }
  };

  const submitSpecificItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const description = specificItem.trim();
    if (!description) return;
    setSpecificItem(description);
    setStep("name");
  };

  const submitName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = customerName.trim();
    if (!name) return;
    setCustomerName(name);
    setStep("complete");
  };

  const whatsappHref =
    category && product && customerName.trim()
      ? `https://wa.me/2348038667272?text=${encodeURIComponent(
          [
            "Hello Idysweet Tees & More!",
            `My name is ${customerName.trim()}.`,
            `I'm interested in ${category} - ${product}.`,
            specificItem.trim() ? `I'm looking for: ${specificItem.trim()}.` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        )}`
      : null;

  return (
    <div className="order-chat">
      {isOpen && (
        <section
          className="order-chat__panel"
          id="order-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="order-chat-title"
        >
          <header className="order-chat__header">
            {step === "fashion" ? (
              <span className="order-chat__header-spacer" aria-hidden="true" />
            ) : (
              <button
                className="order-chat__header-button"
                type="button"
                onClick={goBack}
                aria-label="Go back to the previous choice"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
            )}
            <span className="order-chat__avatar">
              <Sparkles aria-hidden="true" size={18} />
            </span>
            <div className="order-chat__title-wrap">
              <h2 id="order-chat-title">Idysweet Style Assistant</h2>
              <p>
                <span /> Here to help you find your look
              </p>
            </div>
            <button
              className="order-chat__header-button"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close shopping chat"
            >
              <X aria-hidden="true" size={19} />
            </button>
          </header>

          <div className="order-chat__feed" ref={feedRef} role="log" aria-live="polite">
            <div className="order-chat__message order-chat__message--assistant">
              Welcome to Idysweet Tees &amp; More! 💕 How can we help you today?
            </div>

            {step === "fashion" && (
              <div className="order-chat__options">
                {categoryOptions.map((option) => (
                  <button
                    className="order-chat__option"
                    key={option}
                    type="button"
                    onClick={() => selectCategory(option)}
                  >
                    {option}
                    <ArrowRight aria-hidden="true" size={15} />
                  </button>
                ))}
              </div>
            )}

            {category && (
              <>
                <div className="order-chat__message order-chat__message--customer">{category}</div>
                {step === "products" && (
                  <>
                    <div className="order-chat__message order-chat__message--assistant">
                      Lovely! What are you shopping for today?
                    </div>
                    <div className="order-chat__options order-chat__options--products">
                      {productOptions[category].map((option) => (
                        <button
                          className="order-chat__option"
                          key={option}
                          type="button"
                          onClick={() => selectProduct(option)}
                        >
                          {option}
                          <ArrowRight aria-hidden="true" size={15} />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {category && product && (
              <>
                {step !== "products" && (
                  <div className="order-chat__message order-chat__message--customer">{product}</div>
                )}
                {step === "preference" && (
                  <>
                    <div className="order-chat__message order-chat__message--assistant">
                      Lovely choice! 💖 How would you like to proceed?
                    </div>
                    <div className="order-chat__options">
                      <button
                        className="order-chat__option"
                        type="button"
                        onClick={() => selectPreference("link")}
                      >
                        Send me a shopping link.
                        <ArrowRight aria-hidden="true" size={15} />
                      </button>
                      <button
                        className="order-chat__option"
                        type="button"
                        onClick={() => selectPreference("specific")}
                      >
                        I have something specific in mind.
                        <ArrowRight aria-hidden="true" size={15} />
                      </button>
                    </div>
                  </>
                )}
              </>
            )}

            {category && product && preference && (
              <>
                {step !== "preference" && (
                  <div className="order-chat__message order-chat__message--customer">
                    {preference === "link"
                      ? "Send me a shopping link."
                      : "I have something specific in mind."}
                  </div>
                )}

                {preference === "link" && (
                  <div className="order-chat__message order-chat__message--assistant">
                    Here’s your {category.toLowerCase()} edit. Tap below to browse it, and come back
                    to finish your WhatsApp order.
                    <a
                      className="order-chat__collection-link"
                      href={getCollectionHref(category, product)}
                      onClick={() => setIsOpen(false)}
                    >
                      <ShoppingBag aria-hidden="true" size={16} />
                      Browse {product}
                      <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  </div>
                )}

                {preference === "specific" && (
                  <>
                    <div className="order-chat__message order-chat__message--assistant">
                      Tell me a little about the item you have in mind.
                    </div>
                    {specificItem && step !== "specific" && (
                      <div className="order-chat__message order-chat__message--customer">
                        {specificItem}
                      </div>
                    )}
                    {step === "specific" && (
                      <form className="order-chat__form" onSubmit={submitSpecificItem}>
                        <label htmlFor="order-chat-item">What are you looking for?</label>
                        <textarea
                          id="order-chat-item"
                          value={specificItem}
                          onChange={(event) => setSpecificItem(event.currentTarget.value)}
                          placeholder="Tell us about the colour, style or item..."
                          rows={3}
                          required
                        />
                        <button className="order-chat__submit" type="submit">
                          Continue <ArrowRight aria-hidden="true" size={15} />
                        </button>
                      </form>
                    )}
                  </>
                )}

                {step === "name" && (
                  <>
                    <div className="order-chat__message order-chat__message--assistant">
                      What name should we include with your WhatsApp message?
                    </div>
                    <form className="order-chat__form" onSubmit={submitName}>
                      <label htmlFor="order-chat-name">Your name</label>
                      <input
                        id="order-chat-name"
                        value={customerName}
                        onChange={(event) => setCustomerName(event.currentTarget.value)}
                        placeholder="e.g. Ada"
                        autoComplete="name"
                        required
                      />
                      <button className="order-chat__submit" type="submit">
                        Continue <ArrowRight aria-hidden="true" size={15} />
                      </button>
                    </form>
                  </>
                )}

                {step === "complete" && (
                  <>
                    <div className="order-chat__message order-chat__message--customer">
                      {customerName}
                    </div>
                    <div className="order-chat__message order-chat__message--assistant">
                      Thank you, {customerName}! Your style request is ready. Let’s finish up on
                      WhatsApp.
                    </div>
                    {whatsappHref && (
                      <a
                        className="order-chat__whatsapp"
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle aria-hidden="true" size={18} />
                        Continue on WhatsApp
                        <ArrowUpRight aria-hidden="true" size={16} />
                      </a>
                    )}
                  </>
                )}
              </>
            )}
          </div>

          <div className="order-chat__footer">
            <span>Made with love in Uyo</span>
            <span aria-hidden="true">💕</span>
          </div>
        </section>
      )}

      <button
        className={`order-chat__launcher${isOpen ? " order-chat__launcher--open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close shopping chat" : "Order now with Idysweet"}
        aria-expanded={isOpen}
        aria-controls="order-chat-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <X aria-hidden="true" size={21} />
        ) : (
          <MessageCircle aria-hidden="true" size={21} />
        )}
        <span>{isOpen ? "Close chat" : "ORDER NOW"}</span>
        {!isOpen && <Send className="order-chat__launcher-spark" aria-hidden="true" size={14} />}
      </button>
    </div>
  );
}
