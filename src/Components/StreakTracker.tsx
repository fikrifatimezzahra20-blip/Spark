type Props = {
  streak: number;
};

export default function StreakTracker({ streak }: Props) {
  return (
    <div className="bg-[#3F3F46] p-4 rounded-xl mt-4 shadow transform transition hover:scale-105">
      
      <div className="flex justify-between items-center">
        <p className="text-gray-300">Your streak</p>
        <p className="text-[#A78BFA] font-bold text-lg">🔥 {streak} days</p>
      </div>

      <div className="flex gap-3 mt-4">
        {[...Array(7)].map((_, i) => {

          if (i < streak - 1) {
            return (
              <div
                key={i}
                className="w-9 h-9 rounded-full bg-[#34D399] flex items-center  justify-center shadow shadow-[#82f6cb]">
                    <span className="text-black text-sm">✓</span>

              </div>
            );
          }

          if (i === streak - 1) {
            return (
              <div
                key={i}
               className="w-9 h-9 rounded-full bg-[#A78BFA] flex items-center justify-center shadow shadow-[#ae95f8]">
                  
              </div>
            );
          }

          return (
            <div
              key={i}
             className="w-9 h-9 rounded-full bg-gray-500 opacity-30 shadow shadow-gray-500"
            ></div>
          );
        })}
      </div>
    </div>
  );
}