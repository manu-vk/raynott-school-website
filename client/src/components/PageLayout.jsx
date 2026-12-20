
const PageLayout = ({ title, subtitle, children }) => (
  <>
    <section className="relative overflow-hidden bg-gradient-to-r from-violet-900 via-violet-800 to-violet-900 text-white pt-12 pb-24 md:pt-14 md:pb-28 px-6 text-center">

      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-40 h-40 bg-orange-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-1/4 w-40 h-40 bg-violet-400/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 animate-page-title">
        <h1 className="text-3xl md:text-5xl font-bold">
          {title}
        </h1>

        <p className="mt-3 text-violet-100 text-sm md:text-lg">
          {subtitle}
        </p>

        <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto mt-5"></div>
      </div>

      {/* Bottom Fog Effect */}
      <div className="absolute bottom-0 left-0 w-full h-26 md:h-48 z-[5]
        bg-gradient-to-t from-white via-white/70 to-transparent">
      </div>

    </section>

    <main className="relative w-full max-w-7xl mx-auto px-6 pt-10 pb-12">
      {children}
    </main>
  </>
);

export default PageLayout;
