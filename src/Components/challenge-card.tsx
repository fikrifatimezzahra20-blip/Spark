import Button from "./buttons";

type Props = {
  challenge: {
    title: string;
    category: string;
    description: string;
  };
  completed: boolean;
  onComplete: () => void;
};

export default function ChallengeCard({
  challenge,
  completed,
  onComplete,
}: Props) {
  return (
    <div
      className={`bg-[#3F3F46] p-5 rounded-2xl shadow transition ${
        completed ? "opacity-60 scale-95" : "hover:scale-105"
      }`}
    >
      <div className="flex justify-between text-sm mb-2">
        <span className="bg-[#A78BFA] px-3 py-1 rounded-full text-black">
          {challenge.category}
        </span>
        <span>Today</span>
      </div>

      <h2 className="text-lg font-bold">{challenge.title}</h2>
      <p className="text-gray-300 text-sm mt-2">
        {challenge.description}
      </p>

      <div className="mt-4">
        <Button onClick={onComplete} disabled={completed} />
      </div>
    </div>
  );
}