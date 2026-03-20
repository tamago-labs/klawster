 
 
function Hero({ onNavigate }) {
  return (
    <section className="w-full bg-gradient-to-br from-blue-900 via-blue-800 to-bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                OpenClaw-Powered Agent Token
              </h1>

              <div className="space-y-4">
                <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                  An autonomous AI that trades DeFi on-chain. When the AI agent generates profit, it automatically buys back and burns $KLAW tokens.
                </p>

                <p className="text-blue-200 text-sm lg:text-lg flex">
                  <span>Live on</span>
                  <img src="https://kilolend.xyz/images/blockchain-icons/kub-chain-icon.png" alt="KUB" className="w-6 h-6 mx-2" />
                  <span className='hidden lg:inline'>KUB and</span>
                  <img src="https://kilolend.xyz/images/blockchain-icons/kaia-token-icon.png" alt="KAIA" className="w-6 h-6 mx-2" />
                  <span className='hidden lg:inline'>KAIA · Chat with AI on Discord</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => window.open('https://kilolend.xyz/', '_blank')}
                  className="px-8 py-3 bg-white text-blue-900 hover:bg-blue-50 border-2 border-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  Trade $KLAW
                </button>
                <button
                  onClick={() => window.open('https://discord.gg/BDQnjcHbnj', '_blank')}
                  className="px-8 py-3 bg-transparent text-white border-2 border-blue-300 hover:bg-blue-300 hover:text-blue-900 font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  Join Discord
                </button>
              </div>
            </div>

            {/* Right side - Token image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="float-animation">
                  <img
                    src="klaw-hero.png"
                    alt="Klawster"
                    width={400}
                    height={400}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;