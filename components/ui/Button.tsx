type ButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: ButtonProps) {
  return (
    <button
      {...props}
      className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
    />
  );
}