const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-12 mt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="font-display text-xl font-bold text-gradient-nebula">STELLARA</span>
            <p className="text-sm text-muted-foreground mt-3">
              Your gateway to interstellar tech. Premium gear for digital explorers.
            </p>
          </div>
          {[
            { title: "Shop", links: ["Products", "Categories", "Deals", "New Arrivals"] },
            { title: "Support", links: ["Contact", "FAQ", "Shipping", "Returns"] },
            { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-border/30 text-center text-xs text-muted-foreground">
          © 2026 Stellara. All rights reserved across all dimensions.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
