import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500 mb-4">
                Sales & Distribution Advisory
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 mb-6">
                Clarity-driven sales advisory for real estate, fintech and products.
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                S and S Clarity Core Advisory LLP connects high quality solutions to individuals and businesses
                through a structured, ethical and customer-focused sales approach.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  View our services
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Learn more about us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                  alt="Advisory discussion"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Our Value Proposition
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              Creating Clarity, Trust and Value
            </h2>
            <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our firm connects high quality solutions to individuals and businesses through 
              a structured advisory and sales approach.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Suitable Products",
                description: "We ensure that clients access suitable products while partner institutions benefit from reliable and scalable sales support.",
                color: "slate"
              },
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: "Professional Representation",
                description: "Discover a new standard of professional sales representation through our focused advisory model.",
                color: "slate"
              },
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Long-term Relationships",
                description: "Built on transparency, expertise and long-term relationships that create sustainable value for all stakeholders.",
                color: "slate"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200 hover:border-slate-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-slate-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-semibold mb-6 shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              What We Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
              Our Services
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              Focused sales and distribution support across real estate, fintech, corporate and partnership channels.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Real Estate",
                description: "Sales advisory for residential and commercial projects",
                icon: "🏢"
              },
              {
                title: "Fintech",
                description: "Product distribution and scaling for digital financial solutions",
                icon: "💳"
              },
              {
                title: "Corporate Sales",
                description: "Sales support for consumer and business services",
                icon: "📊"
              },
              {
                title: "Partnerships",
                description: "Institutional and individual sales partnership opportunities",
                icon: "🤝"
              }
            ].map((service, index) => (
              <Link
                key={index}
                href="/services"
                className="group bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-slate-200 hover:border-slate-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-900 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <span className="text-lg">{service.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-slate-800 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 group-hover:gap-2 transition-all">
                  View details
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles Section */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-semibold mb-6 shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Our Foundation
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              Our Core Principles
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              The fundamental values that guide our operations and drive our success
            </p>
          </div>

          {/* Principles Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                ),
                title: "Clarity in Communication",
                description: "Transparent and clear communication at every step."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                title: "Clarity in Product Understanding",
                description: "Deep knowledge of products and solutions we represent."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Clarity in Service Delivery",
                description: "Consistent and reliable service delivery standards."
              }
            ].map((principle, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200"
              >
                <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                  {principle.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          {/* Supporting Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Why Choose Us Card */}
            <div className="rounded-2xl  overflow-hidden">
              <div className="relative h-full w-full">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
                  alt="Professional team meeting"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/30"></div>
              </div>
            </div>

            {/* Our Advantages Card */}
            <div className="bg-slate-900 rounded-2xl shadow-lg p-6 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-5 tracking-tight">
                Our Advantages
              </h3>
              <ul className="space-y-3.5 flex-1">
                {[
                  "Experienced team committed to customer satisfaction",
                  "Strong market knowledge and customer insight",
                  "Measurable business growth for partners",
                  "Ethical and customer-focused approach",
                  "Knowledge-driven product representation"
                ].map((advantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="shrink-0 w-5 h-5 bg-slate-700 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-200 text-base leading-relaxed font-medium">{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/60 backdrop-blur-sm rounded-full text-sm font-semibold mb-8 border border-slate-700/50">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Let's Work Together
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight tracking-tight">
                Ready to Expand Your Market Reach?
              </h2>
              <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
                Connect with us to discuss how we can support your real estate, fintech 
                or product distribution requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="px-10 py-5 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-lg text-center"
                >
                  Get Started Today →
                </Link>
                <Link
                  href="/about"
                  className="px-10 py-5 bg-transparent text-white font-bold rounded-lg border-2 border-slate-600 hover:bg-slate-800/70 hover:border-slate-500 transition-all duration-300 text-lg text-center"
                >
                  Learn More About Us
                </Link>
              </div>
            </div>
            <div className="relative lg:pl-8">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl ring-4 ring-slate-800/50">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=800&fit=crop"
                  alt="Business handshake"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
