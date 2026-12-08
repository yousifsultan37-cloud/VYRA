import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBagShopping,
  faBars,
  faChevronRight,
  faCircleCheck,
  faDesktop,
  faHeadset,
  faHeart,
  faMagnifyingGlass,
  faMinus,
  faMoon,
  faPlus,
  faStar,
  faSun,
  faTag,
  faTrashCan,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import {
  faInstagram,
  faPlaystation,
  faTwitch,
  faXbox,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import { getGameById, money, searchGames, subtotal } from "@/data/catalog";
import { prefersReducedMotion } from "@/lib/utils";
import { GameImage, ProductActions } from "./game-card";
import { useStore } from "./store-context";
const platforms = [
  { to: "/playstation" as const, label: "PlayStation", icon: faPlaystation },
  { to: "/xbox" as const, label: "Xbox", icon: faXbox },
  { to: "/pc" as const, label: "PC", icon: faDesktop },
];
const nav = [
  { to: "/offers" as const, label: "Offers", icon: faTag },
  { to: "/contact" as const, label: "Contact", icon: faHeadset },
];
export function Logo() {
  const location = useLocation();
  // Unique gradient id so the navbar and footer instances never collide.
  const gid = `vyra-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <Link
      to="/"
      className="brand"
      aria-label="VYRA home"
      onClick={(e) => {
        if (location.pathname === "/" && typeof window !== "undefined" && window.scrollY > 0) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
      }}
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <defs>
            {/* Metallic rose/burgundy face: specular top-left, deep centre, rim light. */}
            <linearGradient id={gid} x1="4" y1="5" x2="28" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FBD7E1" />
              <stop offset="0.3" stopColor="#E47791" />
              <stop offset="0.6" stopColor="#B8455F" />
              <stop offset="1" stopColor="#8E2F45" />
            </linearGradient>
            {/* Gem highlight for the diamond nestled in the notch. */}
            <linearGradient
              id={`${gid}-gem`}
              x1="13.3"
              y1="5.5"
              x2="18.7"
              y2="11.8"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F2C6D2" />
            </linearGradient>
            {/* Refined edge highlight along the symbol's shoulder edges. */}
            <linearGradient
              id={`${gid}-edge`}
              x1="3.5"
              y1="5"
              x2="28.5"
              y2="5"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          {/* Original VYRA V symbol — the exact geometry, restored and untouched.
              Only the metallic face + hairline edge highlight are applied. */}
          <path
            d="M3.5 5.5H10.2L16 19.5L12.7 26.5L3.5 5.5Z"
            fill={`url(#${gid})`}
            stroke={`url(#${gid}-edge)`}
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path
            d="M21.8 5.5H28.5L17.6 26.5H14.4L21.8 5.5Z"
            fill={`url(#${gid})`}
            stroke={`url(#${gid}-edge)`}
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path d="M13.3 5.5H18.7L16 11.8L13.3 5.5Z" fill={`url(#${gid}-gem)`} opacity="0.72" />
        </svg>
      </span>
      <span className="brand-wordmark">VYRA</span>
    </Link>
  );
}
function SearchBox() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const [active, setActive] = useState(0);
  const store = useStore();
  const uid = useId();
  const listId = `${uid}-suggestions`;
  const optionId = (id: string) => `${uid}-suggestion-${id}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const blurTimerRef = useRef<number | undefined>(undefined);
  // Same algorithm and data source as before — only the presentation changed.
  const results = query.trim() ? searchGames(query).slice(0, 5) : [];
  const activeResult = results[active];
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    return () => {
      if (blurTimerRef.current !== undefined) window.clearTimeout(blurTimerRef.current);
    };
  }, []);
  const close = () => {
    setOpen(false);
    setFocus(false);
    setQuery("");
    setActive(0);
  };
  // Emphasise the matched part of the title without altering the underlying data.
  const highlight = (text: string) => {
    const term = query.trim();
    if (!term) return text;
    const at = text.toLowerCase().indexOf(term.toLowerCase());
    if (at < 0) return text;
    return (
      <>
        {text.slice(0, at)}
        <mark>{text.slice(at, at + term.length)}</mark>
        {text.slice(at + term.length)}
      </>
    );
  };
  return (
    <div className={`search-wrap${open ? " open" : ""}`}>
      <button
        ref={toggleRef}
        type="button"
        className="search-toggle"
        aria-label="Search games"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(true)}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
      </button>
      <div className="search-expand">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="search-expand-icon"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          aria-label="Search games"
          placeholder="Search games..."
          value={query}
          role="combobox"
          aria-expanded={focus && query.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={focus && activeResult ? optionId(activeResult.id) : undefined}
          onFocus={() => {
            if (blurTimerRef.current !== undefined) window.clearTimeout(blurTimerRef.current);
            setFocus(true);
          }}
          onBlur={() => {
            if (blurTimerRef.current !== undefined) window.clearTimeout(blurTimerRef.current);
            blurTimerRef.current = window.setTimeout(() => setFocus(false), 180);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!results.length) return;
              setActive((a) => Math.min(a + 1, results.length - 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              if (!results.length) return;
              setActive((a) => Math.max(a - 1, 0));
            }
            if (e.key === "Escape") {
              e.preventDefault();
              close();
              toggleRef.current?.focus();
            }
            if (e.key === "Enter" && activeResult) {
              e.preventDefault();
              e.stopPropagation();
              store.setQuick(activeResult);
              close();
            }
          }}
        />
        <button
          type="button"
          className="search-close"
          aria-label="Close search"
          onClick={() => {
            close();
            toggleRef.current?.focus();
          }}
        >
          <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
        </button>
      </div>
      {focus && query && (
        <div className="search-results" id={listId} role="listbox">
          {results.length ? (
            results.map((g, i) => (
              <button
                key={g.id}
                id={optionId(g.id)}
                type="button"
                role="option"
                aria-selected={active === i}
                className="search-result"
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  store.setQuick(g);
                  close();
                }}
              >
                <span className="search-result-cover">
                  <GameImage game={g} sizes="56px" />
                </span>
                <span className="search-result-body">
                  <span className="search-result-title">{highlight(g.title)}</span>
                  <span className="search-result-meta">
                    <span className="search-result-platform">{g.platform}</span>
                    <span className="search-result-price">{money(g.price)}</span>
                  </span>
                </span>
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="search-result-go"
                  aria-hidden="true"
                />
              </button>
            ))
          ) : (
            <p className="search-empty">No games found. Try another title or platform.</p>
          )}
        </div>
      )}
    </div>
  );
}
function Header() {
  const store = useStore();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => setMobile(false), [location.pathname]);
  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container-store header-content">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {platforms.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="nav-platform"
              activeProps={{ className: "active" }}
              aria-label={p.label}
            >
              <FontAwesomeIcon icon={p.icon} aria-hidden="true" />
              <span className="nav-tip" aria-hidden="true">
                {p.label}
              </span>
            </Link>
          ))}
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="nav-platform nav-section"
              activeProps={{ className: "active" }}
              aria-label={n.label}
            >
              <FontAwesomeIcon icon={n.icon} aria-hidden="true" />
              <span className="nav-tip" aria-hidden="true">
                {n.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <SearchBox />
          <Button variant="ghost" size="icon" asChild className="icon-control icon-wishlist">
            <Link to="/wishlist" aria-label={`Wishlist, ${store.wishlist.length} items`}>
              <FontAwesomeIcon icon={faHeart} />
              {store.wishlist.length > 0 && <span className="count">{store.wishlist.length}</span>}
              <span className="nav-tip" aria-hidden="true">
                Wishlist
              </span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="icon-control icon-cart">
            <Link
              to="/cart"
              aria-label={`Shopping cart, ${store.cart.reduce((n, i) => n + i.quantity, 0)} items`}
            >
              <FontAwesomeIcon icon={faBagShopping} />
              {store.cart.length > 0 && (
                <span className="count">{store.cart.reduce((n, i) => n + i.quantity, 0)}</span>
              )}
              <span className="nav-tip" aria-hidden="true">
                Shopping cart
              </span>
            </Link>
          </Button>
          <span className="h-5 border-l border-border mx-1" />
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="icon-control login-control icon-account"
          >
            <Link to="/login" aria-label="Sign in">
              <FontAwesomeIcon icon={faUser} />
              <span className="nav-tip" aria-hidden="true">
                Sign in
              </span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="icon-control icon-theme"
            aria-label={store.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={store.toggleTheme}
          >
            <FontAwesomeIcon icon={store.theme === "dark" ? faSun : faMoon} />
            <span className="nav-tip" aria-hidden="true">
              {store.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            </span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            <FontAwesomeIcon icon={mobile ? faXmark : faBars} />
          </Button>
        </div>
      </div>
      {mobile && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          <SearchBox />
          <div className="mobile-platforms">
            {platforms.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="nav-platform"
                activeProps={{ className: "active" }}
                aria-label={p.label}
              >
                <FontAwesomeIcon icon={p.icon} aria-hidden="true" />
                <span className="nav-tip" aria-hidden="true">
                  {p.label}
                </span>
              </Link>
            ))}
          </div>
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
          <Link to="/login">Sign in / Register</Link>
        </nav>
      )}
    </header>
  );
}
function Footer() {
  return (
    <footer className="site-footer container-store">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>
            New worlds. Unforgettable adventures.
            <br />
            Your next great game starts here.
          </p>
          <div className="socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a
              href="https://www.youtube.com/gaming"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube Gaming"
            >
              <FontAwesomeIcon icon={faYoutube} />
            </a>
            <a href="https://www.twitch.tv/" target="_blank" rel="noreferrer" aria-label="Twitch">
              <FontAwesomeIcon icon={faTwitch} />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/offers">Special offers</Link>
            <Link to="/wishlist">Your wishlist</Link>
          </div>
        </div>
        <div>
          <h4>Platforms</h4>
          <div className="footer-links">
            <Link to="/playstation" search={{ platform: "PS5" }}>
              PlayStation 5
            </Link>
            <Link to="/playstation" search={{ platform: "PS4" }}>
              PlayStation 4
            </Link>
            <Link to="/xbox" search={{ platform: "Xbox Series X|S" }}>
              Xbox Series X|S
            </Link>
            <Link to="/xbox" search={{ platform: "Xbox One" }}>
              Xbox One
            </Link>
            <Link to="/pc">PC</Link>
          </div>
        </div>
        <div>
          <h4>Here to help</h4>
          <div className="footer-links">
            <Link to="/contact">Contact us</Link>
            <Link to="/contact">Order support</Link>
            <Link to="/login">Your account</Link>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} VYRA. All rights reserved.</span>
        <span>Frontend demo · Sample prices & ratings · No real purchases</span>
        <span>Made for the love of gaming.</span>
      </div>
    </footer>
  );
}
function StoreOverlays() {
  const store = useStore();
  const [checkout, setCheckout] = useState(false);
  // Five-star motif for the Quick View score, filled from the real rating value.
  const quickStars = [0, 1, 2, 3, 4].map((i) =>
    Math.min(1, Math.max(0, (store.quick?.rating ?? 0) - i)),
  );
  useEffect(() => {
    if (!store.cartOpen) setCheckout(false);
  }, [store.cartOpen]);
  return (
    <>
      <Dialog.Root
        open={store.quick !== null}
        onOpenChange={(open) => {
          if (!open) store.setQuick(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content className="store-modal">
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                size="icon"
                className="modal-close"
                aria-label="Close quick view"
              >
                <FontAwesomeIcon icon={faXmark} />
              </Button>
            </Dialog.Close>
            {store.quick && (
              <div className="quick-grid">
                <GameImage game={store.quick} eager sizes="(max-width: 900px) 100vw, 440px" />
                <div>
                  <span className="eyebrow">Your next adventure</span>
                  <Dialog.Title>{store.quick.title}</Dialog.Title>
                  <Dialog.Description>
                    {store.quick.shortDescription ?? store.quick.description}
                  </Dialog.Description>
                  <div className="card-rating quick-rating">
                    <span className="quick-rating-score">{store.quick.rating.toFixed(1)}</span>
                    <span className="quick-rating-stars" aria-hidden="true">
                      {quickStars.map((opacity, i) => (
                        <FontAwesomeIcon key={i} icon={faStar} style={{ opacity }} />
                      ))}
                    </span>
                    <span className="quick-rating-meta">
                      {store.quick.reviewCount} demo ratings
                    </span>
                  </div>
                  <div className="mt-5 quick-actions">
                    <ProductActions game={store.quick} />
                  </div>
                  <Button asChild variant="link" className="mt-5 px-0 quick-details-link">
                    <Link
                      to="/game/$slug"
                      params={{ slug: store.quick.slug }}
                      onClick={() => store.setQuick(null)}
                    >
                      View full details <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Dialog.Root open={store.cartOpen} onOpenChange={store.setCartOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content className="store-modal drawer">
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" className="modal-close" aria-label="Close cart">
                <FontAwesomeIcon icon={faXmark} />
              </Button>
            </Dialog.Close>
            <Dialog.Title>
              Your cart{" "}
              <span className="text-muted-foreground text-base">
                ({store.cart.reduce((n, i) => n + i.quantity, 0)})
              </span>
            </Dialog.Title>
            <Dialog.Description className="demo-note">
              A little closer to your next adventure.
            </Dialog.Description>
            {checkout ? (
              <div className="empty-state">
                <FontAwesomeIcon icon={faCircleCheck} />
                <h3>You’re all set to explore.</h3>
                <p>This is a demo checkout. No payment was taken and no order was placed.</p>
                <Button onClick={() => setCheckout(false)} variant="outline">
                  Back to your cart
                </Button>
              </div>
            ) : store.cart.length ? (
              <>
                <div className="cart-lines">
                  {store.cart.map((item) => {
                    const game = getGameById(item.id);
                    if (!game) return null;
                    return (
                      <div className="cart-line" key={item.id}>
                        <GameImage game={game} sizes="62px" />
                        <div>
                          <h3>{game.title}</h3>
                          <p>{money(game.price)}</p>
                          <div className="quantity-controls">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              disabled={item.quantity <= 1}
                              aria-label={`Decrease ${game.title} quantity`}
                              onClick={() => store.quantity(item.id, item.quantity - 1)}
                            >
                              <FontAwesomeIcon icon={faMinus} />
                            </Button>
                            <span aria-label={`${game.title} quantity`}>{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              aria-label={`Increase ${game.title} quantity`}
                              onClick={() => store.quantity(item.id, item.quantity + 1)}
                            >
                              <FontAwesomeIcon icon={faPlus} />
                            </Button>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Remove game"
                          aria-label={`Remove ${game.title} from cart`}
                          onClick={() => store.remove(item.id)}
                        >
                          <FontAwesomeIcon icon={faTrashCan} />
                        </Button>
                      </div>
                    );
                  })}
                </div>
                <div>
                  <div className="cart-total">
                    <span>Subtotal</span>
                    <strong>{money(subtotal(store.cart))}</strong>
                  </div>
                  <Button variant="cinematic" className="w-full" onClick={() => setCheckout(true)}>
                    Demo checkout <FontAwesomeIcon icon={faArrowRight} />
                  </Button>
                  <p className="demo-note text-center mt-3">
                    Demo only. No real payments or orders.
                  </p>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <FontAwesomeIcon icon={faBagShopping} />
                <h3>Your next adventure is waiting.</h3>
                <p>Find a game you love and add it here.</p>
                <Dialog.Close asChild>
                  <Button variant="cinematic">
                    Keep exploring <FontAwesomeIcon icon={faArrowRight} />
                  </Button>
                </Dialog.Close>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <StoreOverlays />
    </>
  );
}
