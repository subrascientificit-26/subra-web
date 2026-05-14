export default function Button({ text, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 text-white p-2 rounded"
    >
      {text}
    </button>
  );
}