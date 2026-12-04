export default function HoverCard({ children, className = '' }) {
  return (
    <div
      className={`transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] ${className}`}
    >
      {children}
    </div>
  );
}