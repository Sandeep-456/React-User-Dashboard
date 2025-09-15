export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by name or email...",
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-3 text-white outline-none"
    />
  );
}
