type DashboardSearchProps = {
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
};

export function DashboardSearch({
  onChange,
  placeholder,
  value,
}: DashboardSearchProps) {
  return (
    <label className="mb-4 block max-w-md space-y-2">
      <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
        Search
      </span>
      <input
        className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none transition placeholder:text-muted-gray/55 focus:border-saturn-cyan"
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
    </label>
  );
}
