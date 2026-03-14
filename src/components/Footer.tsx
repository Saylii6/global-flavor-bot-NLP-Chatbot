const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground pt-12 pb-6">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="text-2xl font-extrabold text-primary mb-4">
              Snehal<span className="text-footer-foreground">Food's</span>
            </h3>
            <p className="text-footer-foreground/70 text-sm leading-relaxed">
              Serving authentic cuisine since 2010. Fresh ingredients, traditional recipes, modern experience.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-primary">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Menu", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-footer-foreground/70 hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-primary">
              Hours
            </h4>
            <p className="text-footer-foreground/70 text-sm">Mon - Sun</p>
            <p className="text-footer-foreground/70 text-sm">11:00 AM - 11:00 PM</p>
          </div>
        </div>
        <div className="border-t border-footer-foreground/10 pt-6 text-center text-sm text-footer-foreground/50">
          © 2024 Snehal Food's. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
