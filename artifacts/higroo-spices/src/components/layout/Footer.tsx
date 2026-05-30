import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl text-secondary uppercase tracking-widest mb-6 font-bold">HIGROO</h3>
            <p className="text-muted-foreground max-w-sm leading-relaxed mb-6">
              Bridging old-world sourcing credibility with modern premium quality. Premium Indian spices straight from the lush markets of Kerala.
            </p>
          </div>
          <div>
            <h4 className="font-sans font-bold tracking-widest text-sm uppercase mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link href="/retail" className="text-muted-foreground hover:text-secondary transition-colors">Retail Store</Link></li>
              <li><Link href="/wholesale" className="text-muted-foreground hover:text-secondary transition-colors">Wholesale & Bulk</Link></li>
              <li><Link href="/our-story" className="text-muted-foreground hover:text-secondary transition-colors">Our Story</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-sans font-bold tracking-widest text-sm uppercase mb-6">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>Kerala, India</li>
              <li>contact@higroospices.com</li>
              <li>
                <a href="tel:+919562286869" className="hover:text-secondary transition-colors">+91 95622 86869</a>
              </li>
              <li>
                <a href="tel:+919207167117" className="hover:text-secondary transition-colors">+91 92071 67117</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Higroo Spices. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-secondary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-secondary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
