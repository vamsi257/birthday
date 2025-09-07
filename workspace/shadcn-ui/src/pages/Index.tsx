import CountdownTimer from '@/components/CountdownTimer';
import WednesdayCard from '@/components/WednesdayCard';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-4xl animate-pulse opacity-30">🕷️</div>
        <div className="absolute top-20 right-20 text-3xl animate-bounce opacity-20">🦇</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-pulse opacity-25">🌙</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-bounce opacity-30">⚡</div>
        <div className="absolute top-1/2 left-1/4 text-2xl animate-pulse opacity-15">🖤</div>
        <div className="absolute top-1/3 right-1/3 text-2xl animate-bounce opacity-20">🕸️</div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-screen space-y-12">
          
          {/* Header */}
          <div className="text-center animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold font-serif text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text mb-4 animate-pulse">
              Wednesday Vibes
            </h1>
            <p className="text-purple-300 text-xl font-serif italic">
              A darkly delightful birthday celebration for Maha
            </p>
          </div>

          {/* Birthday Card */}
          <div className="w-full max-w-2xl animate-slide-up">
            <WednesdayCard />
          </div>

          {/* Countdown Timer */}
          <div className="w-full max-w-4xl animate-slide-up">
            <CountdownTimer />
          </div>

          {/* Footer */}
          <div className="text-center text-purple-400 font-serif animate-fade-in">
            <p className="text-sm">
              🕷️ Made with dark magic and birthday wishes 🕷️
            </p>
            <p className="text-xs mt-2 opacity-70">
              "We gladly feast on those who would subdue us" - Happy Birthday! 🖤
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}