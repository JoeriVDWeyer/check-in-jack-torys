
import { useState } from "react";
import { dishes } from "./data/menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";


const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-BE", {
    style: "currency",
    currency: "EUR",
  }).format(price);

function App() {
const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
const [checkoutOpen, setCheckoutOpen] = useState(false);
const houseSpecial = dishes.find(
  (dish) => dish.id === 1
);

  const addToCart = (id: number) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const quantity = (next[id] || 0) + amount;

      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }

      return next;
    });
  };

  const cartItems = dishes.filter((dish) => cart[dish.id]);

  const itemCount = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  const total = cartItems.reduce(
    (sum, dish) => sum + dish.price * cart[dish.id],
    0
  );

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#24201C]">
      {/* HEADER */}
      <header className="border-b border-[#24483B]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a
            href="#top"
            className="text-xl font-bold tracking-tight"
          >
            JACK <span className="text-[#8F302A]">&</span> TORY'S
          </a>

          <button
            onClick={() => setCartOpen(true)}
            className="rounded-full bg-[#24483B] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#18352B]"
          >
            Cart ({itemCount})
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8F302A]">
            Homemade Italian-inspired takeaway
          </span>

          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.08] md:text-7xl">
            A little Italy.
            <br />
            <span className="italic text-[#24483B]">
              Right at your table.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#665D52]">
            Comforting homemade dinners, crafted with care by
            Chef Giacamulto Mangare. Order your favourites and
            pick them up fresh.
          </p>

          <a
            href="#menu"
            className="mt-9 inline-flex rounded-full bg-[#8F302A] px-8 py-4 font-medium text-white transition hover:bg-[#74241F]"
          >
            Explore the menu
          </a>
        </section>

      
{/* HOUSE SPECIAL */}
<section className="bg-[#24483B] px-6 py-16 text-[#F5F0E5] md:py-24">
  <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
    <div className="overflow-hidden rounded-2xl">
      <img
src={`${import.meta.env.BASE_URL}images/chicken-cacciatore.png`}        alt="Chicken Cacciatore with tomato sauce and herbs"
        className="aspect-[4/3] w-full object-cover md:aspect-square"
        loading="lazy"
      />
    </div>

    <div>
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E5CEB5]">
        Jack & Tory's house special
      </span>

      <h2 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
        Chicken
        <span className="block italic text-[#E5CEB5]">
          Cacciatore.
        </span>
      </h2>

      <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#F5F0E5]/80">
        Tender chicken, slowly simmered with tomatoes,
        peppers, garlic and Italian herbs. A comforting
        classic, made with love.
      </p>

      <p className="mt-6 font-serif text-3xl">
{houseSpecial && formatPrice(houseSpecial.price)}      </p>

      <button
        onClick={() => {
  if (houseSpecial) addToCart(houseSpecial.id);
}}
        className="mt-8 rounded-full bg-[#F5F0E5] px-8 py-4 font-medium text-[#24483B] transition hover:bg-[#E5CEB5]"
      >
        Add to order +
      </button>
    </div>
  </div>
</section>


        {/* MENU */}
        <section id="menu" className="bg-white/60 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8F302A]">
              Made with love
            </span>

            <h2 className="mb-9 mt-3 font-serif text-4xl">
              Tonight's favourites
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              {dishes.map((dish) => (
                <div>
                <article key={dish.id} className="...">
    <img
src={`${import.meta.env.BASE_URL}${dish.image.replace(/^\/+/, "")}`}
      alt={dish.name}
      loading="lazy"
      className="aspect-[4/3] w-full rounded-xl object-cover"
    />

    {/* Your existing category, title, description,
        price and Add button remain here */}
  </article>
                <article
                  key={dish.id}
                  className="flex flex-col rounded-2xl border border-[#24483B]/10 bg-[#F5F0E5] p-6"
                >
                  <span className="text-xs uppercase tracking-widest text-[#8F302A]">
                    {dish.category}
                  </span>

                  <h3 className="mt-5 font-serif text-2xl">
                    {dish.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#665D52]">
                    {dish.description}
                  </p>

                  <div className="mt-8 flex items-center justify-between">
                    <strong>{formatPrice(dish.price)}</strong>

                    <button
                      onClick={() => addToCart(dish.id)}
                      className="rounded-full bg-[#24483B] px-5 py-2 text-sm text-white transition hover:bg-[#18352B]"
                    >
                      Add +
                    </button>
                  </div>
                </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
<footer className="bg-[#F5F0E5] px-6 py-12">
  <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 border-t border-[#24483B]/20 pt-8 md:flex-row md:items-end">
    <div>
      <h2 className="font-serif text-2xl">
        Check In @ Jack & Tory's
      </h2>
      <p className="mt-2 text-sm text-[#665D52]">
        A little Italy. Right at your table.
      </p>
    </div>

    <div className="text-sm text-[#665D52] md:text-right">
      <p>Made with love. Served with character.</p>
      <p className="mt-2">
        Portfolio concept — no real orders accepted.
      </p>
      <p className="mt-3">
        A concept by{" "}
        <a
          href="/projects/gorillax/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#24483B] underline underline-offset-4 transition hover:text-[#8F302A]"
        >
          GORILLAX ↗
        </a>
      </p>
    </div>
  </div>
</footer>


      {/* CART DRAWER */}
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
  <SheetContent
    side="right"
    className="flex w-full flex-col bg-[#F5F0E5] p-6 sm:max-w-md"
  >
    <SheetHeader>
      <SheetTitle className="font-serif text-3xl">
        Your order
      </SheetTitle>
    </SheetHeader>
          {/* BACKDROP */}
          <button
            aria-label="Close cart"
            className="absolute inset-0 bg-black/50"
            onClick={() => setCartOpen(false)}
          />

          {/* DRAWER */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F5F0E5] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#24483B]/15 pb-5">
              <h2 className="font-serif text-3xl">
                Your order
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close"
                className="text-2xl"
              >
                ×
              </button>
            </div>

            {/* CART ITEMS */}
            <div className="flex-1 space-y-5 overflow-y-auto py-6">
              {cartItems.length === 0 ? (
                <p className="text-[#665D52]">
                  Your cart is empty.
                </p>
              ) : (
                cartItems.map((dish) => (
                  <div
                    key={dish.id}
                    className="border-b border-[#24483B]/15 pb-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">
                          {dish.name}
                        </h3>
                        <p className="mt-1 text-sm text-[#665D52]">
                          {formatPrice(dish.price)} each
                        </p>
                      </div>

                      <strong>
                        {formatPrice(
                          dish.price * cart[dish.id]
                        )}
                      </strong>
                    </div>

                    {/* QUANTITY CONTROLS */}
                    <div className="mt-4 flex items-center gap-4">
                      <button
                        onClick={() =>
                          changeQuantity(dish.id, -1)
                        }
                        aria-label={`Remove one ${dish.name}`}
                        className="rounded-full border border-[#24483B]/25 px-3 py-1"
                      >
                        −
                      </button>

                      <span className="font-medium">
                        {cart[dish.id]}
                      </span>

                      <button
                        onClick={() =>
                          changeQuantity(dish.id, 1)
                        }
                        aria-label={`Add one ${dish.name}`}
                        className="rounded-full border border-[#24483B]/25 px-3 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* CART FOOTER */}
            <div className="border-t border-[#24483B]/15 pt-5">
              <div className="mb-5 flex items-center justify-between text-xl font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button
                disabled={itemCount === 0}
                onClick={() => {
  setCartOpen(false);
  setCheckoutOpen(true);
}}
                className="w-full rounded-full bg-[#24483B] py-4 font-medium text-white transition hover:bg-[#18352B] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue to checkout
              </button>

              <p className="mt-3 text-center text-xs text-[#665D52]">
                Portfolio demonstration — no real orders.
              </p>
            </div>
          </aside>
          </SheetContent>
</Sheet>
      <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
  <DialogContent className="bg-[#F5F0E5]">
  <DialogHeader>
    <DialogTitle className="font-serif text-3xl">
      Order preview
    </DialogTitle>
    <DialogDescription>
      Review your selected dishes below.
    </DialogDescription>
  </DialogHeader>

  <div className="space-y-3 py-4">
    {cartItems.map((dish) => (
      <div
        key={dish.id}
        className="flex items-center justify-between gap-4"
      >
        <span>
          {cart[dish.id]} × {dish.name}
        </span>
        <span className="font-medium">
          {formatPrice(dish.price * cart[dish.id])}
        </span>
      </div>
    ))}

    <div className="flex justify-between border-t border-[#24483B]/20 pt-4 text-lg font-semibold">
      <span>Total</span>
      <span>{formatPrice(total)}</span>
    </div>
  </div>

  <p className="text-xs text-[#665D52]">
    Portfolio demonstration only. No real order has been
    placed or payment processed.
  </p>
</DialogContent>
</Dialog>
    </div>
  );
}

export default App;
