// `className` and any other props (such as a data attribute) go on the outer span.
export default function RecTag({ children, variant = "red", className = "", ...props }) {
  const color = variant === "teal" ? "text-teal" : "text-red";
  const line = variant === "teal" ? "bg-teal" : "bg-red";

  return (
    <span {...props} className={`mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] ${color} ${className}`.trim()}>
      <span className={`h-px w-[22px] ${line}`} />
      {children}
    </span>
  );
}
