const Footer = () => {
  return (
    <footer className="footer footer-center p-10 bg-gray-400 text-base-content rounded">
      <nav className="grid grid-flow-col gap-4">
        <a href="#menu" className="link link-hover">Menu</a>
        <a href="#best" className="link link-hover">Best Items</a>
        <a href="#reviews" className="link link-hover">Reviews</a>
        <a href="#contact" className="link link-hover">Contact</a>
      </nav>
      <aside>
        <p>© 2025 Coffee House. All rights reserved.</p>
        <p>Thank you for stay with us 🤎</p>
      </aside>
    </footer>
  );
};

export default Footer;
