import { FiFacebook, FiInstagram, FiTwitter, FiMail } from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-orange-600 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 md:flex md:justify-between md:items-start">
        {/* About */}
        <div className="mb-6 md:mb-0 md:w-1/3">
          <h3 className="text-xl font-bold mb-3">Foodzy</h3>
          <p className="text-orange-100 w-2/3">
            Delicious meals, delivered fresh. Bringing taste and joy to your table.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-6 md:mb-0 md:w-1/3">
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul>
            <li>
              <a href="/" className="hover:text-orange-300">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-orange-300">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-orange-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div className="md:w-1/3">
          <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-4 text-2xl">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-300"
              aria-label="Facebook"
            >
              <FiFacebook />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-300"
              aria-label="Instagram"
            >
              <FiInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-300"
              aria-label="Twitter"
            >
              <FiTwitter />
            </a>
            <a
              href="mailto:support@foodzy.com"
              className="hover:text-orange-300"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8 border-t border-orange-500 pt-4 text-center text-orange-200 text-sm">
        &copy; {new Date().getFullYear()} Foodzy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
