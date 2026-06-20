interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  title = "No results found",
  description = "Try adjusting your search or filters.",
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#071224]/50 px-6 py-16 text-center">
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="mb-6 text-sm text-gray-400">{description}</p>
      {action}
    </div>
  );
}
