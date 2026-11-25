import { useForm, ValidationError } from "@formspree/react";
import { HiOutlineMail } from "react-icons/hi"; // Email Icon
import { FiMapPin } from "react-icons/fi"; // Location Icon
import { MdOutlineWorkOutline } from "react-icons/md"; // Internship/Status Icon
import { BsCloudCheck } from "react-icons/bs";
import { FaArrowLeft, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import {FiArrowRight} from 'react-icons/fi';
import LikeButton from "./like";


function Contact() {
  // Formspree setup bilkul sahi hai aapki ID ke sath
  const [state, handleSubmit] = useForm("xnjworbg");

  return (
    <section
      id="contact"
      className="relative z-10 flex min-h-screen items-center justify-center bg-[#050505]/10  px-6 py-20"
    >

      
   
      <div className="relative z-10 flex w-full max-w-4xl flex-col gap-12">
        {/* Header */}
        <div>
          <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[white]/55 hover:text-[white] transition-colors duration-300  mt-3 group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform " />
          <span  className="underline  inline-block transition-colors duration-300 hover:text-white">Back to home</span>
       
        </Link>
        </div>
        <div className="text-center">
          <p className="mb-2 text-sm tracking-widest text-white/55 uppercase">
            Get In Touch
          </p>
          <h2 className="text-4xl font-bold text-white">
            Contact{" "}
            <span className="bg-gradient-to-r from-white via-white/80 to-white/50 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="mt-4 text-white/65">
            Have a project in mind or want to say hello? Drop me a message and
            Let&apos;s build something amazing together.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-20 md:grid-cols-2">
          {/* Left - Info */}
          <div className="flex flex-col gap-6    ">
            {[
              {
                icon: <HiOutlineMail className="text-white/85" />,
                label: "Email",
                value: "umarasghar508@gmail.com",
              },
              {
                icon: <FiMapPin className="text-white/85" />,
                label: "Location",
                value: "Islamabad, Pakistan",
              },
              {
                icon: <MdOutlineWorkOutline className="text-white/85" />,
                label: "Status",
                value: "Open to Internships",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-white/55 uppercase md:text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-white/85">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Additional Info / Status indicator */}
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/15 bg-[#0c0c0c]/70 p-5 text-xs text-white/65">
              <span className="h-2 w-2 animate-ping rounded-full bg-white/80"></span>
              <span>Typically responds within 24 hours</span>
            </div>
          <LikeButton />     
          </div>

          {/* Right - Form (Uncommented and Integrated with Formspree) */}
          <div className="relative  bg-[#111111]/10  border-border-space rounded-2xl p-2 backdrop-blur-sm ">
            {state.succeeded ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-white/15 bg-[#0c0c0c] p-8 text-center">
                {/* Glowing Premium Icon */}
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 shadow-lg shadow-white/[0.05]">
                  <BsCloudCheck className="h-8 w-8 animate-bounce text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="mt-2 text-sm text-white/65">
                  Thank you,Your message has been routed directly to my inbox
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4  " >
                <div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Your Name"
                    required
                    className="w-full rounded-lg border border-white/15 bg-[#0c0c0c] px-4 py-3 text-white transition-colors placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                  <ValidationError
                    prefix="Name"
                    field="name"
                    errors={state.errors}
                    className="mt-1 text-xs text-red-400"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Your Email"
                    required
                    className="w-full rounded-lg border border-white/15 bg-[#0c0c0c] px-4 py-3 text-white transition-colors placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="mt-1 text-xs text-red-400"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-white/15 bg-[#0c0c0c] px-4 py-3 text-white transition-colors placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="mt-1 text-xs text-red-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="counter group mt-6 w-fit inline-flex items-center gap-2 rounded-lg border border-white/20 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:border-white/50 hover:bg-white/10"
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                    <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;