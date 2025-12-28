import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="hidden md:block bg-primary text-white">
      {/* Top Footer */}
      <div className="max-w-[1400px] mx-auto px-[100px] py-16 grid grid-cols-3 gap-16">
        {/* ADDRESS */}
        <div>
          <h3 className="font-[700] mb-4">Address</h3>
          <p className="text-sm leading-6">
            Plot No 648, Nadsur Village,
            <br />
            Khopoli Pali Road, Raigad, Sudhagad,
            <br />
            Maharashtra 410205
          </p>

          <p className="mt-4 text-sm">
            Contact - 9920060062
            <br />
            Mail - hello@locationshub.in
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
              <FaFacebookF />
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
              <FaYoutube />
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
              <FaInstagram />
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
              <FaWhatsapp />
            </span>
          </div>
        </div>

        {/* BLOG POSTS */}
        <div>
          <h3 className="font-[700] mb-6">Blog posts</h3>

          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-full border border-white/30"></span>
              <span>Top 15 Pre Wedding Photographers in Pune</span>
            </li>

            <li className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-full border border-white/30"></span>
              <span>Top 15 Pre Wedding Photographers in Mumbai</span>
            </li>

            <li className="flex items-start gap-4">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                className="w-12 h-12 rounded-full object-cover"
                alt=""
              />
              <span>Top 10 Wedding photographers in Mumbai</span>
            </li>
          </ul>
        </div>

        {/* USEFUL LINKS */}
        <div>
          <h3 className="font-[700] mb-6">Useful Links</h3>
          <ul className="space-y-3 text-sm">
            <li>BLOG</li>
            <li>ABOUT US</li>
            <li>CANCELLATION POLICY</li>
            <li>TERMS AND CONDITION</li>
            <li>PRIVACY POLICY</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="max-w-[1400px] mx-auto px-[100px] py-6 flex justify-between items-center text-sm">
          <p>
            Locations Hub © 2024. All Rights Reserved. Powered By
            Kleverk Design Pvt Ltd
          </p>

          <div className="flex gap-6">
            <span>BLOG</span>
            <span>CANCELLATION POLICY</span>
            <span>TERMS AND CONDITION</span>
            <span>PRIVACY POLICY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
