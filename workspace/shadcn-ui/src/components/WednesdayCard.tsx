import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function WednesdayCard() {
  const birthdayMessages = [
    "Happy Birthday, Maha! 🖤",
    "Another year of delightfully dark adventures awaits...",
    "May your birthday be as mysterious and wonderful as Wednesday herself!",
    "Celebrating you with all the gothic glamour you deserve! ⚡"
  ];

  return (
    <Card className="bg-gradient-to-br from-gray-900 to-black border-purple-600 shadow-2xl shadow-purple-900/50 backdrop-blur-sm hover:shadow-purple-800/60 transition-all duration-500 transform hover:scale-105">
      <CardContent className="p-8 text-center">
        <div className="mb-6">
          <div className="text-6xl mb-4 animate-bounce">🕷️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-purple-100 font-serif mb-4 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            Happy Birthday, Maha!
          </h1>
          <div className="text-6xl mb-4">🎂</div>
        </div>

        <div className="space-y-4 mb-8">
          {birthdayMessages.map((message, index) => (
            <p 
              key={index} 
              className="text-purple-200 text-lg font-serif leading-relaxed animate-pulse"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              {message}
            </p>
          ))}
        </div>

        {/* Special message from Aytas */}
        <div className="mb-8 p-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg border border-purple-500/30 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-2xl mb-2">💜</div>
            <p className="text-purple-100 text-xl font-serif font-bold mb-2">
              Best Wishes from Aytas
            </p>
            <p className="text-purple-300 text-sm font-serif italic">
              "Wishing you a birthday filled with dark magic and endless joy! 🖤✨"
            </p>
            <div className="text-2xl mt-2">🌙</div>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <div className="text-purple-300 font-serif text-center">
            <p className="mb-2">🌙 "I'm not a psychopath, I'm a high-functioning sociopath." 🌙</p>
            <p className="text-sm italic">- Wednesday Addams vibes for your special day</p>
          </div>
          
          <Button 
            className="bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white font-serif px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            onClick={() => {
              // Create confetti effect
              const colors = ['#8B5CF6', '#EC4899', '#000000'];
              for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                  const confetti = document.createElement('div');
                  confetti.innerHTML = ['🕷️', '🖤', '⚡', '🌙', '🦇'][Math.floor(Math.random() * 5)];
                  confetti.style.position = 'fixed';
                  confetti.style.left = Math.random() * 100 + 'vw';
                  confetti.style.top = '-10px';
                  confetti.style.fontSize = '20px';
                  confetti.style.pointerEvents = 'none';
                  confetti.style.zIndex = '1000';
                  confetti.style.animation = 'fall 3s linear forwards';
                  document.body.appendChild(confetti);
                  
                  setTimeout(() => confetti.remove(), 3000);
                }, i * 100);
              }
            }}
          >
            🎉 Celebrate! 🎉
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}