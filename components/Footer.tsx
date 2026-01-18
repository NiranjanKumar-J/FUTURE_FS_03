import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"; // Icons (Check note below)

export default function Footer() {
  return (
    <footer className="bg-snickersBlue text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Brand Info */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-black tracking-tighter">
            SNICKERS<span className="text-snickersRed">.AI</span>
          </h2>
          <p className="text-blue-200 mt-2 text-sm max-w-xs">
            The future of hunger management. <br /> Reimagined with Artificial Intelligence.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex gap-8 text-sm font-semibold text-blue-100">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">AI Ethics</a>
        </div>

        {/* Social & Credit */}
        <div className="text-center md:text-right">
          <p className="text-blue-200 text-sm mb-2">Designed by <span className="text-white font-bold">Niranjan</span></p>
          <div className="flex gap-4 justify-center md:justify-end text-xl">
            {/* Simple Text Icons if react-icons not installed */}
            <span className="cursor-pointer hover:text-snickersRed">𝕏</span>
            <span className="cursor-pointer hover:text-snickersRed">📸</span>
            <span className="cursor-pointer hover:text-snickersRed">in</span>
          </div>
        </div>

      </div>
      
      {/* Copyright */}
      <div className="border-t border-blue-800 mt-10 pt-6 text-center text-blue-400 text-xs">
        © 2026 Snickers AI Rebrand Project. Not an official site.
      </div>
    </footer>
  );
}