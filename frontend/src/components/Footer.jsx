function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900/95 via-blue-800/95 to-blue-900/95 border-t border-blue-700/50">
      <div className="max-w-7xl mx-auto px-8 py-12 text-center">
        <div className="text-3xl uppercase font-bold bg-gradient-to-r from-blue-300 via-blue-200 to-white bg-clip-text text-transparent mb-4">
          KlawSter
        </div>
        <p className="text-text-muted mb-2">OpenClaw-Powered Agent Token</p>
        <p className="text-text-muted mb-8">Autonomous AI that trades DeFi on-chain</p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a href="#" className="text-text-secondary hover:text-blue-300 transition-colors font-medium">Documentation</a>
          <a href="#" className="text-text-secondary hover:text-blue-300 transition-colors font-medium">GitHub</a>
          <a href="#" className="text-text-secondary hover:text-blue-300 transition-colors font-medium">Discord</a>
          <a href="#" className="text-text-secondary hover:text-blue-300 transition-colors font-medium">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;