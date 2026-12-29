import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ChevronDown, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import WordReveal from "../../common-component/WordReavel";

const DISPLAY = "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif";

const faqs = [
  { question: "What are your business hours?", answer: "We operate Monday to Friday from 10:00 AM to 7:00 PM. Weekend support is available for urgent projects or scheduled consultations." },
  { question: "What services do you offer?", answer: "We provide end-to-end digital solutions including web development, WordPress development, SEO optimization, digital marketing, website maintenance, and custom web solutions." },
  { question: "Do you build custom websites?", answer: "Yes! We design and develop fully custom, responsive websites tailored to your business goals using modern technologies and best practices." },
  { question: "Do you offer SEO and digital marketing services?", answer: "Absolutely. Our SEO and digital marketing services help improve your online visibility, drive organic traffic, and grow your business across search engines and social platforms." },
  { question: "Do you provide ongoing support and maintenance?", answer: "Yes, we offer reliable website maintenance, updates, performance optimization, and technical support to keep your site secure and running smoothly." },
];

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const inputClass =
  "w-full bg-zinc-900 text-gray-300 placeholder-gray-600 px-4 sm:px-5 py-3 sm:py-4 border border-[#3a3a3a] focus:border-[#4795fe] focus:outline-none transition-colors text-base disabled:opacity-50";

const Label = ({ children }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="w-2 h-2 bg-[#4795fe] rounded-full" />
    <span className="text-gray-500 text-xs tracking-widest">{children}</span>
  </div>
);

const InfoCard = ({ icon: Icon, title, titleClass = "font-serif", titleStyle, className = "", children }) => (
  <div className={`bg-zinc-800 p-6 lg:p-8 border border-zinc-900 border-t-2 border-t-[#4795fe] ${className}`}>
    <div className="flex items-center gap-3 mb-4">
      <Icon className="w-5 h-5 text-[#4795fe] shrink-0" strokeWidth={1.5} />
      <h3 className={`text-white text-base font-medium ${titleClass}`} style={titleStyle}><WordReveal as="span" text={title} /></h3>
    </div>
    <div className="text-gray-500 text-sm leading-relaxed space-y-3 break-words">{children}</div>
  </div>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const isLoading = submitStatus === "loading";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch("https://deboxtechnology.com/contact_send.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus("error");
        setErrorMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  const scrollToForm = () => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <style>{`@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;700&family=Exo+2:wght@400;700&display=swap");`}</style>


      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
        {/* Header + info cards */}
        <section>
          <motion.div {...fade} className="mb-8 sm:mb-12">
            <Label>Contact us</Label>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight font-serif">
              <span className="text-white" style={{ fontFamily: DISPLAY }}><WordReveal as="span" text="GET IN" /></span>
              <span className="text-[#4795fe]"><WordReveal as="span" text="TOUCH" delay={0.3} /></span>
            </h2>
          </motion.div>

          <motion.div {...fade} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-4 sm:gap-6">
            <InfoCard icon={MapPin} title="Office Location" titleClass="" titleStyle={{ fontFamily: "inter, sans-serif" }} className="md:col-span-2 lg:col-span-1">
              <p>1. OFFICE NO. 1529, 15Th FLOOR, GALAXY DIAMOND PLAZA, SECTOR 4<br />GREATER NOIDA LINE RD, GREATER NOIDA, NOIDA, UTTAR PRADESH - 201016</p>
              <p>2. BAKARGANJ LAHERIASARAI DARBHANGA BIHAR - 846001</p>
            </InfoCard>
            <InfoCard icon={Clock} title="Working Hours">
              <p>Mon - Sat: 10:00 AM - 7:00 PM</p>
            </InfoCard>
            <InfoCard icon={Phone} title="Communication">
              <p className="flex flex-col items-start gap-1">
                <a href="tel:+919708455757" className="hover:text-[#4795fe]">+91 97084 55757</a>
                <a href="tel:+911206502774" className="hover:text-[#4795fe]">+91 12065 02774</a>
                <a href="mailto:info@deboxtechnology.com" className="hover:text-[#4795fe] break-all">info@deboxtechnology.com</a>
              </p>
            </InfoCard>
          </motion.div>
        </section>

        {/* Image + form */}
        <motion.section {...fade} id="contact-form" className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] border border-zinc-800 scroll-mt-24">
          <div className="relative min-h-[260px] sm:min-h-[360px]">
            <img src="https://i.pinimg.com/1200x/86/3f/8c/863f8ced40d457c944cd49c8c3367931.jpg" alt="Contact Background" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10">
              <WordReveal as="span" text="Have any query?" className="text-gray-300 text-sm" />
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-wide sm:tracking-widest my-2 sm:my-4" style={{ fontFamily: DISPLAY }}>
                <WordReveal as="span" text="CONTACT" /><span className="text-[#4795fe]"><WordReveal as="span" text="US" delay={0.15} /></span>
              </h2>
              <WordReveal text="Got a question or idea? We're just a message away. Reach out anytime— we'd love to hear from you." className="text-gray-300 text-sm leading-relaxed max-w-md" />
            </div>
          </div>

          <div className="bg-zinc-800 p-5 sm:p-8 lg:p-12">
            <div aria-live="polite">
              {submitStatus === "success" && (
                <div className="flex gap-3 p-4 mb-5 rounded-md border border-[#4ade80]/30 bg-[#4ade80]/10">
                  <CheckCircle2 className="w-5 h-5 text-[#4ade80] shrink-0" />
                  <div>
                    <p className="text-[#4ade80] text-sm font-semibold">Message Sent!</p>
                    <p className="text-[#86efac] text-[13px]">We'll get back to you as soon as possible.</p>
                  </div>
                </div>
              )}
              {submitStatus === "error" && (
                <div className="flex gap-3 p-4 mb-5 rounded-md border border-[#ef4444]/30 bg-[#ef4444]/10">
                  <AlertCircle className="w-5 h-5 text-[#f87171] shrink-0" />
                  <p className="text-[#f87171] text-[13px]">{errorMessage}</p>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <input type="text" name="name" aria-label="Name" value={formData.name} onChange={handleChange} placeholder="What's your Name?" disabled={isLoading} required className={inputClass} />
                <input type="email" name="email" aria-label="Email" value={formData.email} onChange={handleChange} placeholder="Your email" disabled={isLoading} required className={inputClass} />
              </div>
              <textarea name="message" aria-label="Message" rows={7} value={formData.message} onChange={handleChange} placeholder="Message" disabled={isLoading} required className={`${inputClass} resize-none`} />
              <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-2 bg-[#4795fe] text-black font-semibold py-4 hover:bg-[#3d84e8] transition-colors disabled:opacity-70 disabled:cursor-not-allowed">
                {isLoading ? (<><Loader2 className="w-4 h-4 animate-spin" />Sending...</>) : "Send Message"}
              </button>
            </form>
          
          </div>
        </motion.section>

        {/* Map + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
          <motion.section {...fade} className="flex flex-col">
            <Label>Find us</Label>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-serif" style={{ fontFamily: "'Orbitron', 'Exo 2', sans-serif" }}>
              <WordReveal as="span" text="OUR" /><span className="text-[#4795fe]"><WordReveal as="span" text="LOCATION" delay={0.15} /></span>
            </h2>
            <iframe
              title="Debox Technology office map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.768419336326!2d77.42913277495583!3d28.60672338525323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce50fd161c533%3A0x8279af2259758a25!2sDebox%20Technology!5e0!3m2!1sen!2sin!4v1769691634940!5m2!1sen!2sin"
              className="w-full flex-1 min-h-[300px] sm:min-h-[420px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="bg-zinc-800 p-5 sm:p-6 border border-[#4795fe]">
              <h4 className="text-white text-lg font-medium mb-2"><WordReveal as="span" text="Visit Our Office" /></h4>
              <p className="text-gray-400 text-sm mb-3">Office No. 1529, 15Th Floor, GALAXY DIAMOND PLAZA, SECTOR 4<br />Greater Noida Line Rd, Greater Noida, Noida, Uttar Pradesh 201016</p>
              <a
                href="https://www.google.com/maps/dir//Debox+Technology,+1529,+15Th+Floor,+GALAXY+DIAMOND+PLAZA,+SECTOR+4,+Greater+Noida+W+Rd,+MALL,+Greater+Noida,+Noida,+Uttar+Pradesh+201016/@28.6095946,77.4357733,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x390ce50fd161c533:0x8279af2259758a25!2m2!1d77.4317077!2d28.6067187?entry=ttu&g_ep=EgoyMDI2MDEyNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4795fe] text-sm hover:underline"
              >
                Get Directions <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.section>

          <motion.section {...fade}>
            <Label>FAQ</Label>
            <h2 className="text-xl sm:text-3xl font-bold text-white mb-6" style={{ fontFamily: DISPLAY }}>
              <WordReveal as="span" text="FREQUENTLY" /><span className="text-[#4795fe]"><WordReveal as="span" text="ASKED QUESTIONS" delay={0.15} /></span>
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => {
                const open = openFaq === i;
                return (
                  <div key={faq.question} className={`bg-zinc-800 border transition-colors ${open ? "border-[#4795fe]" : "border-zinc-900"}`}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)} className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left">
                      <h3 className="text-white text-sm font-medium">{faq.question}</h3>
                      <ChevronDown className={`w-5 h-5 text-white shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    <motion.div initial={false} animate={{ height: open ? "auto" : 0 }} className="overflow-hidden">
                      <p className="px-4 sm:px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 bg-zinc-800 p-5 sm:p-8 border border-zinc-900 text-center">
              <h3 className="text-xl font-light text-white mb-2" style={{ fontFamily: DISPLAY }}><WordReveal as="span" text="Still Have Questions?" /></h3>
              <WordReveal text="Can't find the answer you're looking for? Please reach out to our friendly team." className="text-gray-400 text-sm mb-5" />
              <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 bg-[#4795fe] text-black text-sm font-semibold px-6 py-3 hover:bg-[#3d84e8] transition-colors">
                Contact Support <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}