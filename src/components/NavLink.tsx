// import { Link, useLocation } from "react-router-dom";
// import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
// import { useCart } from "@/context/CartContext";
// import { useState } from "react";
// import logo from "@/assets/logo.jpeg";

// const Navbar = () => {
//   const { totalItems, wishlist } = useCart();
//   const location = useLocation();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [searchOpen, setSearchOpen] = useState(false);

//   const links = [
//     { to: "/", label: "Home" },
//     { to: "/shop", label: "Shop" },
//     { to: "/about", label: "About" },
//     { to: "/contact", label: "Contact" },
//   ];

//   return (
//     <>
//       {/* 🔥 MARQUEE TOP */}
//       <div className="marquee-container">
//         <div className="marquee">
//           <span>
//             ✨ Free Shipping on Orders Above ₹499 | 💎 Anti-Tarnish Guarantee | 🎀 New Korean Collection Arrived &nbsp;&nbsp;&nbsp;
//           </span>
//           <span>
//             ✨ Free Shipping on Orders Above ₹499 | 💎 Anti-Tarnish Guarantee | 🎀 New Korean Collection Arrived &nbsp;&nbsp;&nbsp;
//           </span>
//         </div>
//       </div>

//       {/* 🔥 NAVBAR */}
//       <nav className="sticky top-[40px] z-50 bg-card/80 backdrop-blur-lg border-b border-border">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between">
//           <Link to="/" className="flex items-center gap-2">
//             <img src={logo} alt="She Shine" className="h-10 w-10 rounded-full object-cover" />
//             <span className="font-heading text-xl font-bold text-primary tracking-wide">She Shine</span>
//           </Link>

//           <div className="hidden md:flex items-center gap-8">
//             {links.map((l) => (
//               <Link
//                 key={l.to}
//                 to={l.to}
//                 className={`font-body text-sm font-medium tracking-wide transition-colors hover:text-primary ${
//                   location.pathname === l.to ? "text-primary" : "text-foreground/70"
//                 }`}
//               >
//                 {l.label}
//               </Link>
//             ))}
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => setSearchOpen(!searchOpen)}
//               className="p-2 rounded-full hover:bg-muted transition-colors"
//             >
//               <Search size={20} className="text-foreground/70" />
//             </button>

//             <Link to="/cart" className="p-2 rounded-full hover:bg-muted transition-colors relative">
//               <Heart size={20} className="text-foreground/70" />
//               {wishlist.length > 0 && (
//                 <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
//                   {wishlist.length}
//                 </span>
//               )}
//             </Link>

//             <Link to="/cart" className="p-2 rounded-full hover:bg-muted transition-colors relative">
//               <ShoppingBag size={20} className="text-foreground/70" />
//               {totalItems > 0 && (
//                 <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
//                   {totalItems}
//                 </span>
//               )}
//             </Link>

//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
//             >
//               {mobileOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>

//         {searchOpen && (
//           <div className="border-b border-border bg-card px-4 py-3 animate-fade-up">
//             <div className="container mx-auto">
//               <input
//                 type="text"
//                 placeholder="Search for hair clips, scrunchies..."
//                 className="w-full bg-muted rounded-full px-5 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-primary/30"
//                 autoFocus
//               />
//             </div>
//           </div>
//         )}

//         {mobileOpen && (
//           <div className="md:hidden border-b border-border bg-card px-4 py-4 animate-fade-up">
//             <div className="flex flex-col gap-3">
//               {links.map((l) => (
//                 <Link
//                   key={l.to}
//                   to={l.to}
//                   onClick={() => setMobileOpen(false)}
//                   className={`font-body text-sm font-medium py-2 px-3 rounded-lg transition-colors ${
//                     location.pathname === l.to
//                       ? "bg-primary/10 text-primary"
//                       : "text-foreground/70 hover:bg-muted"
//                   }`}
//                 >
//                   {l.label}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>
//     </>
//   );
// }; export default Navbar;


// import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
// import { forwardRef } from "react";
// import { cn } from "@/lib/utils";

// interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
//   className?: string;
//   activeClassName?: string;
//   pendingClassName?: string;
// }
// const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
//   ({ className, activeClassName, pendingClassName, to, ...props }, ref) => {
//     return (
//       <RouterNavLink
//         ref={ref}
//         to={to}
//         className={({ isActive, isPending }) =>
//           cn(className, isActive && activeClassName, isPending && pendingClassName)
//         }
//         {...props}
//       />
//     );
//   },
// );
// NavLink.displayName = "NavLink";
// export { NavLink };
