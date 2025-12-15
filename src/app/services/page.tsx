import Image from 'next/image';

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&h=700&fit=crop"
          alt="Business strategy and planning"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto text-white">
            <div className="inline-block px-4 py-2 bg-slate-800/60 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 border border-slate-700/70">
              Our Services
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              What We Offer
            </h1>
            <p className="text-base md:text-lg text-slate-200 leading-relaxed">
              We provide specialized sales and advisory solutions across multiple sectors, 
              connecting quality solutions with the right customers.
            </p>
          </div>
        </div>
      </section>

      {/* Real Estate Sales Advisory */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
                  alt="Real estate development"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/30"></div>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Real Estate
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Real Estate Sales Advisory
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                We collaborate with reputable real estate developers to market residential 
                and commercial projects. Our services include customer engagement, project 
                explanation, site visit coordination and complete sales support.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                We aim to guide customers with clarity and confidence throughout their 
                property buying journey.
              </p>
              <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Our Services Include:</h3>
                <ul className="space-y-3 text-slate-700">
                  {[
                    "Customer engagement and relationship building",
                    "Detailed project explanation and presentation",
                    "Site visit coordination and management",
                    "Complete sales support and facilitation",
                    "Guidance throughout the property buying journey"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-slate-800 mr-3 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fintech Product Distribution */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-slate-200 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Fintech Solutions
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Fintech Product Distribution
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                We support fintech companies in scaling their digital products and platforms. 
                Our team helps in user acquisition, activation and customer onboarding with 
                a focus on trust and simplicity.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                This includes digital lending solutions, payment products, investment tools, 
                insurance related fintech services and other technology driven financial offerings.
              </p>
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-md">
                <h3 className="text-xl font-bold text-slate-900 mb-4">We Support:</h3>
                <ul className="space-y-3 text-slate-700">
                  {[
                    "Digital lending solutions",
                    "Payment products and platforms",
                    "Investment tools and platforms",
                    "Insurance related fintech services",
                    "Other technology driven financial offerings"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-slate-800 mr-3 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                  alt="Fintech and digital finance"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate and Consumer Product Sales Support */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
                  alt="Corporate sales and business"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/30"></div>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Corporate Solutions
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Corporate and Consumer Product Sales Support
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                We offer sales representation for organizations that provide consumer services, 
                lifestyle products, business services and technology based solutions.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                Our team manages lead generation, product explanation and sales facilitation 
                to help brands reach their target audience effectively.
              </p>
              <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">We Cover:</h3>
                <ul className="space-y-3 text-slate-700">
                  {[
                    "Consumer services and products",
                    "Lifestyle products and solutions",
                    "Business services and solutions",
                    "Technology based solutions",
                    "Lead generation and management"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-slate-800 mr-3 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional and Individual Sales Partnerships */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-96 h-96 bg-slate-200 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Partnerships
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Institutional and Individual Sales Partnerships
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                We provide partnership opportunities for individuals and institutions who want 
                to earn commissions and brokerage through product distribution.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                Partners receive support for training, process guidance and transparent payout handling.
              </p>
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-md">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Partnership Benefits:</h3>
                <ul className="space-y-3 text-slate-700">
                  {[
                    "Commission and brokerage opportunities",
                    "Comprehensive training and support",
                    "Process guidance and best practices",
                    "Transparent payout handling",
                    "Ongoing support and relationship management"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-slate-800 mr-3 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                  alt="Partnership and collaboration"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              What sets us apart in the sales and advisory space
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Trusted Expertise",
                description: "Years of experience in sales and distribution across multiple sectors"
              },
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Scalable Solutions",
                description: "Reliable and scalable sales support that grows with your business"
              },
              {
                icon: (
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Customer Focus",
                description: "Customer-first approach ensuring satisfaction and long-term relationships"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 text-center"
              >
                <div className="w-20 h-20 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
