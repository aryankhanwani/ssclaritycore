import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="S and S Clarity Core Advisory LLP logo"
                width={320}
                height={120}
                className="h-10 w-auto brightness-0 invert"
                quality={100}
                unoptimized={false}
              />
            </div>
            <p className="text-gray-400 text-base leading-relaxed mb-4">
              A trusted sales and distribution partner connecting high quality solutions 
              to individuals and businesses through a structured advisory and sales approach.
            </p>
            <p className="text-gray-400 text-base">
              Creating clarity, trust and value in every customer interaction.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'What We Offer' },
                { href: '/contact', label: 'Contact Us' }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-base hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-base text-gray-400">
              <li>
                <span className="block text-gray-500 mb-1">Email:</span>
                <a href="mailto:services@ssclaritycore.com" className="text-gray-300 hover:text-white transition-colors">
                  services@ssclaritycore.com
                </a>
              </li>
              <li>
                <span className="block text-gray-500 mb-1">Phone:</span>
                <a href="tel:+918700346281" className="text-gray-300 hover:text-white transition-colors">
                  +91 87003 46281
                </a>
              </li>
              <li>
                <span className="block text-gray-500 mb-1">Address:</span>
                <span className="text-gray-300">
                  Building No. RZF - 12, KH No 44/6, Dass Garden Baprola, Suvidha Enclave, New Delhi
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} S and S Clarity Core Advisory LLP. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2 md:mt-0">
              Built on transparency, expertise and long-term relationships.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

