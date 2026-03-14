import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/40 via-[#0a0a0f] to-[#0a0a0f]" />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 text-4xl animate-float opacity-20">🏛️</div>
      <div className="absolute top-40 right-20 text-3xl animate-float opacity-20" style={{ animationDelay: "1s" }}>🎨</div>
      <div className="absolute bottom-40 left-20 text-3xl animate-float opacity-20" style={{ animationDelay: "2s" }}>🤖</div>
      <div className="absolute bottom-60 right-10 text-4xl animate-float opacity-20" style={{ animationDelay: "0.5s" }}>🏯</div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Logo icon */}
        <div className="text-7xl mb-6 animate-float">🔮</div>

        {/* Title */}
        <h1 className="font-[var(--font-display)] text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
          TimeLens
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-purple-300 mb-4 font-light">
          AI로 시간을 여행하세요
        </p>

        {/* Description */}
        <p className="text-gray-400 text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          사진이나 키워드를 입력하고 시대를 선택하면,
          <br />
          AI가 해당 시대의 사진으로 새롭게 변환해드립니다.
        </p>

        {/* CTA */}
        <Link
          href="/create"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium text-lg transition-all hover:from-purple-500 hover:to-purple-400 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 active:scale-95"
        >
          시작하기
          <span className="text-xl">→</span>
        </Link>

        {/* Era preview chips */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {["🏛️ 고대 이집트", "🏯 조선시대", "🎨 르네상스", "🎩 빅토리아", "📺 80년대 한국", "💿 90년대 한국", "🤖 미래 서울"].map(
            (label) => (
              <span
                key={label}
                className="px-3 py-1 rounded-full text-xs text-gray-400 glass"
              >
                {label}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
