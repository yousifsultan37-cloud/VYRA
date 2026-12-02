import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faBagShopping,
  faCircleCheck,
  faGamepad,
  faMinus,
  faPlus,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { games, money, subtotal } from "@/data/catalog";
import { GameImage } from "./game-card";
import { useStore } from "./store-context";

export function CartPage() {
  const store = useStore();
  const [checkout, setCheckout] = useState(false);
  const [exitingIds, setExitingIds] = useState<string[]>([]);
  const exitTimers = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const timers = exitTimers.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const handleRemove = (id: string) => {
    if (exitingIds.includes(id)) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      store.remove(id);
      return;
    }
    setExitingIds((prev) => [...prev, id]);
    const timerId = window.setTimeout(() => {
      store.remove(id);
      setExitingIds((prev) => prev.filter((itemId) => itemId !== id));
      exitTimers.current.delete(id);
    }, 280);
    exitTimers.current.set(id, timerId);
  };

  const totalUnits = store.cart.reduce((n, item) => n + item.quantity, 0);
  const orderSubtotal = subtotal(store.cart);

  return (
    <div className="container-store page-content">
      <div className="page-heading">
        <span className="eyebrow">Ready for your next adventure</span>
        <h1>
          Your cart{" "}
          {totalUnits > 0 && (
            <span className="text-muted-foreground text-2xl font-normal">({totalUnits})</span>
          )}
        </h1>
        <p>Review your selected games, adjust quantities, or continue exploring the catalog.</p>
      </div>

      {checkout ? (
        <div className="empty-state">
          <FontAwesomeIcon icon={faCircleCheck} />
          <h2>You’re all set to explore.</h2>
          <p>This is a demo checkout. No payment was taken and no order was placed.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => setCheckout(false)} variant="outline">
              Back to your cart
            </Button>
            <Button variant="cinematic" asChild>
              <Link to="/playstation">
                Continue shopping <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Button>
          </div>
        </div>
      ) : store.cart.length ? (
        <div className="cart-page-grid">
          <div className="cart-page-list">
            {store.cart.map((item) => {
              const game = games.find((g) => g.id === item.id);
              if (!game) return null;
              const isExiting = exitingIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`cart-page-item ${isExiting ? "cart-item-exiting" : ""}`.trim()}
                >
                  <Link
                    to="/game/$slug"
                    params={{ slug: game.slug }}
                    aria-label={`View ${game.title}`}
                  >
                    <GameImage game={game} eager sizes="92px" className="cart-page-thumb" />
                  </Link>
                  <div className="cart-page-info">
                    <div className="card-platform">
                      <FontAwesomeIcon icon={faGamepad} />
                      <span>{game.supportedPlatforms.join(" · ")}</span>
                      <span>· {game.category}</span>
                    </div>
                    <Link to="/game/$slug" params={{ slug: game.slug }}>
                      <h3>{game.title}</h3>
                    </Link>
                    <div className="cart-page-prices">
                      <strong>{money(game.price)}</strong>
                      {game.isOnSale && (
                        <span className="old-price">{money(game.originalPrice)}</span>
                      )}
                      <span className="cart-page-meta">each</span>
                    </div>
                    <div className="quantity-controls">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        disabled={item.quantity <= 1 || isExiting}
                        aria-label={`Decrease ${game.title} quantity`}
                        onClick={() => store.quantity(item.id, item.quantity - 1)}
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </Button>
                      <span aria-label={`${game.title} quantity`}>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        disabled={isExiting}
                        aria-label={`Increase ${game.title} quantity`}
                        onClick={() => store.quantity(item.id, item.quantity + 1)}
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </Button>
                    </div>
                  </div>
                  <div className="cart-page-actions">
                    <span className="cart-page-line-total">
                      {money(game.price * item.quantity)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={isExiting}
                      title="Remove game"
                      aria-label={`Remove ${game.title} from cart`}
                      onClick={() => handleRemove(item.id)}
                    >
                      <FontAwesomeIcon icon={faTrashCan} />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary" aria-label="Order summary">
            <h2>Order summary</h2>
            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span>
                  Subtotal ({totalUnits} {totalUnits === 1 ? "item" : "items"})
                </span>
                <strong>{money(orderSubtotal)}</strong>
              </div>
              <div className="cart-summary-row">
                <span>Digital delivery</span>
                <strong>Free</strong>
              </div>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <strong>{money(orderSubtotal)}</strong>
            </div>
            <div className="flex flex-col gap-3">
              <Button variant="cinematic" className="w-full" onClick={() => setCheckout(true)}>
                Demo checkout <FontAwesomeIcon icon={faArrowRight} />
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/playstation">
                  <FontAwesomeIcon icon={faArrowLeft} /> Continue shopping
                </Link>
              </Button>
            </div>
            <p className="demo-note text-center mt-4">Demo only. No real payments or orders.</p>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          <FontAwesomeIcon icon={faBagShopping} />
          <h2>Your next adventure is waiting.</h2>
          <p>Find a game you love and add it to your cart.</p>
          <Button variant="cinematic" asChild>
            <Link to="/playstation">
              Continue shopping <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
