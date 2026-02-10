type HeaderProps = {
  heading: string;
};
export default function Header({ heading }: HeaderProps) {
  return (
    <header>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Welcome back!</h1>
      <p className="text-gray-600">{heading}</p>
    </header>
  );
}
