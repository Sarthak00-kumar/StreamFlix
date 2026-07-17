function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-800 bg-[#0B0D12] py-10">
      <div className="max-w-7xl mx-auto px-8 text-center">
        <h2 className="text-3xl font-extrabold text-red-600">StreamFlix</h2>

        <p className="mt-3 text-gray-400">
          Your Ultimate Movie Streaming Companion
        </p>

        <div className="mt-6 flex justify-center gap-8 text-gray-400 text-sm">
          <span>Unlimited Movies , Endless Entertainment</span>
        </div>

        <p className="mt-8 text-gray-500 text-sm">
          Developed by{" "}
          <span className="text-white font-semibold">Sarthak Kumar</span>
        </p>

        <p className="mt-2 text-gray-600 text-xs">
          © 2026 StreamFlix. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
