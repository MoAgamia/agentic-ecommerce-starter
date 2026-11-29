export default function Footer() {
  return (
    <footer className="border-t mt-16 py-8 text-center text-gray-500 text-sm">
      <p>&copy; {new Date().getFullYear()} ShopStarter. All rights reserved.</p>
      <p className="mt-1">Built with Next.js, Tailwind CSS, and Playwright.</p>
    </footer>
  );
}
