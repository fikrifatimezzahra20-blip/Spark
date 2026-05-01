type Props = {
  onClick: () => void;
  disabled: boolean;
};

export default function Button({ onClick, disabled }: Props) {
  if (disabled) {
    return (
      <p className="text-[#34D399] animate-fadeIn">
        ✨ Amazing! You completed today's challenge
      </p>
    );
  }

  return (
    <button
      onClick={onClick}
      className="w-full py-3 rounded-xl bg-[#A78BFA]  from-purple-400 to-purple-500 text-black font-semibold shadow-lg hover:scale-105 transition"
    >
      Mark as Complete
    </button>
  );
}