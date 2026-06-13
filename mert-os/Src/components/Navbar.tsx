import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 border-b border-gray-800 bg-[#0b0b0f] text-white">
      <div className="font-bold text-xl">MertOS</div>

      <div className="flex gap-6 text-sm text-gray-300">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/chat">AI Chat</Link>
      </div>
    </nav>
  );
}