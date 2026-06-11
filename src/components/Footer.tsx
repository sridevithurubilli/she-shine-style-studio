import { Link } from "react-router-dom";
import { Instagram, Heart } from "lucide-react";

const Footer = () => (
  <footer className=" bg-secondary border-t border-border mt-16">
    <div className="container mx-auto px-5 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8" >
        <div>
          <h3 className="font-heading text-xl font-bold text-primary mb-3">She Shine ✨</h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Quality you can trust, delivered with care.  <br></br>
             Your destination for trendy Korean-style hair accessories. Shine every day with our curated collection.
          </p>
        </div>
      <div>
        <h3  className="font-heading font-semibold mb-3 text-black " > Categories</h3>
        <div className="flex flex-col gap-2">
            {[{ to: "/Hair Accessories", label: "Hair Accessories" }, { to: "/Fashion Jewellery", label: "Fashion Jewellery" }, { to: "/Anti-Tarnish", label: "Anti-Tarnish" },
            {to:"/tradition",label: "Tradition"},{to: "/cosemetics", label: "Cosmetics"},{to: "/kids-collection", label: "Kids-Collection"},{to: "/korean&trending", label: "Korean & Trending"},
             {to:"/decorative&gifts", label: "Decorative & Gifts"},{to: "/combo&budget", label: "Combo & Budget"}].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">{l.label}
              </Link>
            ))}
          </div>
      </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 text-black ">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[{ to: "/shop", label: "Shop All" }, { to: "/about", label: "About Us" }, { to: "/contact", label: "Contact" }].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 text-black">Policies</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground font-body">
            <span>Shipping Policy</span>
            <span>Return & Refund</span>
            <span>Privacy Policy</span>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 ">Follow Us</h4>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-body"
          >
            <Instagram size={18} /> @sheshine
          </a>
        </div>
      </div>
      <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground font-body flex items-center justify-center gap-1"> 
        All rights are reserved © 2026. Made with <Heart size={14} className="text-primary fill-primary" /> by She Shine 
      </div>
    </div>
  </footer>
);
export default Footer;

// import { Link } from "react-router-dom";
// import { Instagram, Heart } from "lucide-react";

// const Footer = () => (
//   <footer className="bg-card border-t border-border mt-16">
//     <div className="container mx-auto px-4 py-12">
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//         <div>
//           <h3 className="font-heading text-xl font-bold text-primary mb-3">She Shine ✨</h3>
//           <p className="text-sm text-muted-foreground font-body leading-relaxed">
//             Your destination for trendy Korean-style hair accessories. Shine every day with our curated collection.
//           </p>
//         </div>
//         <div>
//           <h4 className="font-heading font-semibold mb-3 text-foreground">Quick Links</h4>
//           <div className="flex flex-col gap-2">
//             {[{ to: "/shop", label: "Shop All" }, { to: "/about", label: "About Us" }, { to: "/contact", label: "Contact" }].map((l) => (
//               <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">
//                 {l.label}
//               </Link>
//             ))}
//           </div>
//         </div>
//         <div>
//           <h4 className="font-heading font-semibold mb-3 text-foreground">Policies</h4>
//           <div className="flex flex-col gap-2 text-sm text-muted-foreground font-body">
//             <span>Shipping Policy</span>
//             <span>Return & Refund</span>
//             <span>Privacy Policy</span>
//           </div>
//         </div>
//         <div>
//           <h4 className="font-heading font-semibold mb-3 text-foreground">Follow Us</h4>
//           <a
//             href="https://instagram.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-body" > <Instagram size={18} /> @sheshine
//           </a>
//         </div>
//       </div>
//       <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground font-body flex items-center justify-center gap-1">
//         Made with <Heart size={14} className="text-primary fill-primary" /> by She Shine © 2026
//       </div>
//     </div>
//   </footer>
// ); export default Footer;
