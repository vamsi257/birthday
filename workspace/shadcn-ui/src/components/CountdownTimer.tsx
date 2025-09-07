import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let targetDate = new Date(currentYear, 8, 6); // September 6th (month is 0-indexed)
      
      // If the birthday has passed this year, target next year
      if (now > targetDate) {
        targetDate = new Date(currentYear + 1, 8, 6);
      }

      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-purple-900 to-black border-2 border-purple-600 rounded-lg p-4 min-w-[80px] shadow-lg shadow-purple-900/50">
        <div className="text-3xl md:text-4xl font-bold text-purple-100 font-serif">
          {value.toString().padStart(2, '0')}
        </div>
      </div>
      <div className="text-purple-300 text-sm mt-2 font-serif uppercase tracking-wider">
        {label}
      </div>
    </div>
  );

  return (
    <Card className="bg-black/80 border-purple-600 shadow-2xl shadow-purple-900/50 backdrop-blur-sm">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-purple-100 font-serif mb-2">
            ⏰ Next Birthday Countdown
          </h2>
          <p className="text-purple-300 font-serif">
            Time until Maha's special day...
          </p>
        </div>
        
        <div className="flex justify-center gap-4 md:gap-8">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      </CardContent>
    </Card>
  );
}