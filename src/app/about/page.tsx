import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&h=700&fit=crop"
          alt="Advisory team discussion"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/65" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto text-white">
            <div className="inline-block px-4 py-2 bg-slate-800/60 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 border border-slate-700/70">
              Our Story
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              About Us
            </h1>
            <p className="text-base md:text-lg text-slate-200 leading-relaxed">
              Learn more about who we are, our mission, vision, and the values 
              that guide everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Professional team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20"></div>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Who We Are
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Dedicated Sales Agency
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                S and S Clarity Core Advisory LLP is a dedicated sales agency that specializes 
                in promoting and distributing real estate solutions, fintech products and other 
                commercial offerings. With strong market knowledge and customer insight, we act 
                as a bridge between organizations seeking growth and customers seeking the right solutions.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                We operate with a core principle of clarity in communication, clarity in product 
                understanding and clarity in service delivery. Our experienced team is committed 
                to ensuring customer satisfaction and measurable business growth for every partner 
                we work with.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-slate-50 p-10 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200">
              <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Market Knowledge</h3>
              <p className="text-slate-700 leading-relaxed">
                Deep understanding of market dynamics and customer needs across 
                real estate, fintech, and commercial sectors.
              </p>
            </div>
            <div className="group bg-slate-50 p-10 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200">
              <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Customer Insight</h3>
              <p className="text-slate-700 leading-relaxed">
                Strong focus on understanding customer requirements and matching 
                them with the right solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-96 h-96 bg-slate-200 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Our Mission
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Delivering Value Through Excellence
              </h2>
              <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-200">
                <p className="text-xl text-slate-700 leading-relaxed">
                  Our mission is to deliver consistent, ethical and customer focused sales advisory 
                  services that create value for individuals and institutions. We aim to empower our 
                  partners with knowledge driven product representation and relationship based sales engagement.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=800&fit=crop"
                  alt="Mission and values"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=800&fit=crop"
                  alt="Vision and future"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/40"></div>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
                Our Vision
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Leading National Sales Advisory Partner
              </h2>
              <div className="bg-slate-50 p-10 rounded-2xl shadow-lg border border-slate-200">
                <p className="text-xl text-slate-700 leading-relaxed">
                  Our vision is to become a leading national sales advisory partner recognized for 
                  integrity, transparency and performance. We aim to build a trusted ecosystem where 
                  customers receive dependable solutions and partner companies achieve sustainable growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-4">
              Our Values
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              The Principles That Guide Us
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              The fundamental principles that guide our operations and relationships
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Integrity",
                description: "Integrity in every interaction, ensuring honesty and ethical conduct in all our business dealings."
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ),
                title: "Transparency",
                description: "Transparency in process and communication, building trust through open and clear dialogue."
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: "Customer First",
                description: "Customer first approach, prioritizing customer needs and satisfaction in every decision."
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
                title: "Performance",
                description: "Commitment to performance and accountability, delivering measurable results."
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Long-term Relationships",
                description: "Long term relationship building, focusing on sustainable partnerships."
              }
            ].map((value, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200"
              >
                <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Commitment Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Commitment
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-12">
              Our experienced team is committed to ensuring customer satisfaction and 
              measurable business growth for every partner we work with. We combine 
              market expertise with a customer-centric approach to deliver exceptional results.
            </p>
            <div className="bg-slate-800/50 backdrop-blur-md p-10 rounded-2xl border border-slate-700">
              <p className="text-2xl font-medium italic">
                "We operate with clarity in communication, clarity in product understanding 
                and clarity in service delivery."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
