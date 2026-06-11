import { Link } from "react-router-dom";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

import catClips from "@/assets/cat-clips.jpg";
import catBands from "@/assets/cat-bands.jpg";
import catScrunchies from "@/assets/cat-scrunchies.jpg";
import catNew from "@/assets/cat-new.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const reviews = [
  { name: "Priya S.", text: "Absolutely love the pearl clips! So elegant and affordable. Will order again! 💖", rating: 5 },
  { name: "Ananya M.", text: "The scrunchies are so soft and don't damage my hair. Best quality at this price!", rating: 5 },
  { name: "Riya K.", text: "Obsessed with the butterfly clip! Got so many compliments. She Shine is my go-to now ✨", rating: 5 },
];

const categories = [
  { name: "Hair Clips", image: catClips, slug: "hair-clips" },
  { name: "Rubber Bands", image: catBands, slug: "rubber-bands" },
  { name: "Scrunchies", image: catScrunchies, slug: "scrunchies" },
  { name: "New Arrivals", image: catNew, slug: "new-arrivals" },
];

const galleryImages = [gallery1, gallery2, gallery3, gallery4];

const Index = () => {
  const featured = products.filter((p) => p.isBestseller || p.isNew).slice(0, 4);

  const heroImages = [
    "/sheshine_img1.jpeg",
    "/sheshine_img2.jpg",
    "/hero-banner.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((current + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <div>


      <section className="relative h-[85vh] min-h-[500px] overflow-hidden">

        <img
          src={heroImages[current]}
          alt="She Shine accessories"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-card/80 via-card/40 to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-lg animate-fade-up">

            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-primary" />
              <span className="text-sm font-body font-medium text-primary tracking-wider uppercase">
                Korean Style Accessories
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">
              Shine Every Day with She Shine ✨
            </h1>

            <p className="font-body text-muted-foreground text-lg mb-8 leading-relaxed">
              Discover trendy, affordable hair accessories that make every day a little more beautiful.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-full hover:opacity-90 transition-all shadow-soft hover:shadow-hover hover:-translate-y-0.5"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded"
        >
          ❯
        </button>

      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-center mb-10 text-foreground">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-square shadow-soft hover:shadow-hover transition-all hover:-translate-y-1"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-heading font-bold text-lg text-card">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-heading text-3xl font-bold text-foreground">Featured Products</h2>
            <Link to="/shop" className="text-sm font-body font-medium text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-center mb-10 text-foreground">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground mb-4 italic">"{r.text}"</p>
              <p className="font-body font-semibold text-sm text-foreground">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <h2 className="font-heading text-3xl font-bold text-center mb-3 text-foreground">Follow Us on Instagram</h2>
        <p className="text-center text-muted-foreground font-body mb-10">@sheshine • Tag us to get featured!</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {galleryImages.map((img, i) => (
            <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group rounded-2xl overflow-hidden aspect-square">
              <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </a>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Index;
