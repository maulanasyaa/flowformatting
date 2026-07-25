export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-8 border-t border-primary-900/50">
      <div className="container-custom flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <p className="font-display font-bold text-white">
          Flow<span className="text-primary-400">Formatting</span>
        </p>
        <p>© {new Date().getFullYear()} FlowFormatting. All rights reserved.</p>
        <p className="text-xs">Affordable Price & Guaranteed Quality</p>
      </div>
    </footer>
  );
}
