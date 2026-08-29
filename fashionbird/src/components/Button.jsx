export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    light: "bg-white text-brand hover:bg-[#fff0ec]",
    outline: "border border-white/30 text-white hover:bg-white/10",
    dark: "bg-[#171313] text-white hover:bg-black",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}