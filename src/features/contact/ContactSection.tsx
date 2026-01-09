import { FaFacebook } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="py-8 text-center">
      <h2 className="text-2xl md:text-4xl font-bold text-primary">
        Contact us
      </h2>

      <p className="text-center text-[10px] md:text-sm mt-4">0948-373-3465</p>

      {/* Facebook link */}
      <div className="mt-4 flex justify-center">
        <a
          href="https://www.facebook.com/profile.php?id=100090504360272"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-primary hover:text-blue-600 transition">
          <FaFacebook size={18} />
          <span className="text-[10px] md:text-sm">Follow us on Facebook</span>
        </a>
      </div>
    </section>
  );
}
