type Props = {
  item: {
    title: string;
    category: string;
    date: string;
  };
};

export default function HistoryItem ({ item }: Props) {
  return (
    <div className="bg-[#3F3F46] p-4 rounded-xl flex justify-between items-center hover:scale-[1.02] transition">
      <div>
        <p className="font-semibold">{item.title}</p>
        <div className="flex gap-2 text-sm text-gray-400">
          <span className="bg-[#A78BFA] px-2 rounded text-black">
            {item.category}
          </span>
          <span>{item.date}</span>
        </div>
      </div>

      <div className="bg-[#34D399] w-8 h-8 rounded-full flex items-center justify-center">
        ✓
      </div>
    </div>
  );
}