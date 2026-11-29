const TEXTILE_SEGMENTS = [
  {
    color: "#11171A",
    pattern:
      "repeating-linear-gradient(90deg, transparent 0 6px, rgba(244,241,234,.72) 6px 8px)",
  },
  {
    color: "#E5E0D6",
    pattern:
      "linear-gradient(45deg, transparent 36%, rgba(17,23,26,.88) 36% 45%, transparent 45% 55%, rgba(17,23,26,.88) 55% 64%, transparent 64%)",
  },
  {
    color: "#566166",
    pattern:
      "repeating-linear-gradient(135deg, transparent 0 7px, rgba(255,255,255,.58) 7px 9px)",
  },
  {
    color: "#F5F1E9",
    pattern:
      "repeating-linear-gradient(0deg, transparent 0 5px, rgba(17,23,26,.5) 5px 7px)",
  },
  {
    color: "#1A2F38",
    pattern:
      "linear-gradient(45deg, transparent 32%, rgba(244,237,220,.72) 32% 40%, transparent 40% 60%, rgba(244,237,220,.72) 60% 68%, transparent 68%)",
  },
  {
    color: "#8B8B85",
    pattern:
      "repeating-linear-gradient(90deg, transparent 0 5px, rgba(17,23,26,.48) 5px 7px)",
  },
  {
    color: "#151515",
    pattern:
      "linear-gradient(135deg, transparent 36%, rgba(244,237,220,.66) 36% 44%, transparent 44% 56%, rgba(244,237,220,.66) 56% 64%, transparent 64%)",
  },
  {
    color: "#C5BFB3",
    pattern:
      "repeating-linear-gradient(45deg, transparent 0 7px, rgba(17,23,26,.52) 7px 9px)",
  },
] as const;

export default function AdminTextileBand({
  vertical = false,
  className = "",
}: {
  vertical?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex overflow-hidden ${vertical ? "flex-col" : "flex-row"} ${className}`}
    >
      {TEXTILE_SEGMENTS.map((segment, index) => (
        <span
          key={`${segment.color}-${index}`}
          className={`min-h-0 min-w-0 flex-1 border-[#F4EDDC]/20 ${vertical ? "[&:not(:last-child)]:border-b" : "[&:not(:last-child)]:border-r"}`}
          style={{
            backgroundColor: segment.color,
            backgroundImage: segment.pattern,
          }}
        />
      ))}
    </div>
  );
}
