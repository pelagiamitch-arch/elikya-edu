interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <button className="rounded-lg bg-blue-600 px-5 py-3 text-white">
      {children}
    </button>
  );
}