type InputProps =
  React.InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: InputProps) {
  return (
    <input
      {...props}
      className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-black"
    />
  );
}