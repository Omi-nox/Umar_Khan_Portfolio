import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { FiMapPin } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { LuCoffee } from "react-icons/lu";
import { Link } from "react-router-dom";

const socials = [
  {
    icon: <FaGithub />,
    href: "https://github.com/Omi-Nox",
    label: "GitHub",
  },
  {
    icon: <FaInstagram />,
    href: "https://instagram.com/umarkhan_.ysfxi_",
    label: "Instagram",
  },
  {
    icon: <FaXTwitter />,
    href: "https://twitter.com/@Umari6x9",
    label: "Twitter",
  },
  {
    icon: <FaLinkedin />,
    href: "https://www.linkedin.com/in/umar-asghar-000a253b2/?skipRedirect=true",
    label: "LinkedIn",
  },
];

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
];
const link=["Home", "Projects", "Contact"]

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505]">
      

      {/* Subtle Monochrome Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/[0.04] blur-[120px]" />
        <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-white/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {/* Column 1 - Brand + Description */}
          <div className="flex flex-col gap-4">
            <span className="inline-block text-2xl font-bold text-white md:text-3xl">
              Omi<span className="text-white/60">-Nox</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-white/65">
              Building AI/ML workflows, responsive full-stack web apps, and
              practical Python automation tools.
            </p>
            <div className="mt-2 flex items-center gap-3 text-sm text-white/65">
              <FiMapPin className="text-white/80 md:text-lg" />
              <span>Islamabad, Pakistan</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/65">
              <HiOutlineMail className="text-white/80 md:text-lg" />
              <a
                href="mailto:umarasghar508@gmail.com"
                className="transition-colors hover:text-white"
              >
                umarasghar508@gmail.com
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
             {
              link.map((name,index)=>{
                const slug = name.toLowerCase().replace(/\s+/g, "-");
              return (
                <div key={index} className="transform text-sm text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-white">
                  {name === "Home" ? (
                    <Link to="/" className="inline-block  " onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}>
                      {name}
                    </Link>
                  ) : (
                    <Link to={`/${name.replace(/\s+/g, '-').toLowerCase()}`}  className="inline-block " onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}>
                     
                       
                        {name}
                     
                    </Link>
                  )}
                </div>
              )
              })
             }
             
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transform text-sm text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3 - Social + CTA */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">
              Connect With Me
            </h4>
            <p className="text-sm text-white/65">
              Let&apos;s build something solid together. Reach out anytime.
            </p>
            <div className="mt-2  flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group flex h-12 w-12 items-center justify-center rounded-full border  border-white/15 bg-[#0c0c0c] text-white/70 transition-all duration-300 hover:scale-110 hover:border-white/40 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                >
                  <span className="text-lg transition-transform group-hover:rotate-50 ">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="relative my-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-xs text-white/60 md:text-sm">
            © {new Date().getFullYear()} Muhammad Umar Asghar. All rights
            reserved.
          </p>

          {/* <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="cursor-pointer text-xs font-bold text-white/65 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <span className="h-4 w-px bg-white/15" />
            <LuCoffee size={20} className="text-white/75" />

            <Link
              to="/terms"
              className="cursor-pointer text-xs font-bold text-white/65 transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div> */}

          <p className="flex items-center gap-1.5 text-xs text-white/60">
            <span>Built with</span>
            <span className="animate-pulse text-white">
              <FaRegHeart size={16} />
            </span>
            <span>using React</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;