const Button = ({ children, onClick, variant = "primary", className = "", disabled = false }) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary: "bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-500 shadow-lg hover:shadow-xl",
    secondary: "bg-white text-amber-700 border-2 border-amber-600 hover:bg-amber-50 focus:ring-amber-500",
    outline: "bg-transparent text-amber-700 border-2 border-amber-300 hover:border-amber-600 focus:ring-amber-500",
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
      {children}
    </button>
  );
};

export default Button;
