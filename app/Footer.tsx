export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e6ddd8] pt-6 pb-10 text-center text-xs text-[#8b7a71]">
      <p className="mb-1">
        Bloom Atelier ・ フラワーアトリエ
      </p>
      <p className="mb-2">
        Soft florals for slow, beautiful days.
      </p>
      <p>© {new Date().getFullYear()} Bloom Atelier. All rights reserved.</p>
    </footer>
  );
}