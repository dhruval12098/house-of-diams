const MoreThanDiamond = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-8"
          style={{ fontFamily: "var(--font-title)" }}
        >
          More Than Just Diamonds
        </h2>

        <p
          className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto"
          style={{ fontFamily: "var(--font-body)" }}
        >
          We believe in creating heirlooms that tell stories. Every piece is a testament to
          love, commitment, and the precious moments that define our lives.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-title)" }}>
              Precision
            </h3>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-gray-600 dark:text-gray-400">
              Every cut, every measurement, every detail crafted with meticulous care.
            </p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-4">💚</div>
            <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-title)" }}>
              Integrity
            </h3>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-gray-600 dark:text-gray-400">
              Ethically sourced, fully certified, and transparent pricing always.
            </p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-title)" }}>
              Legacy
            </h3>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-gray-600 dark:text-gray-400">
              Timeless pieces that become family treasures for generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoreThanDiamond;
