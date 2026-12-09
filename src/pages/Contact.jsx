import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  FileCheck,
} from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { companyInfo } from "../data/company";
import { servicesData } from "../data/services";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "pre-engineered-buildings",
    projectLocation: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const leftRef = useReveal();
  const rightRef = useReveal();

  // Google Ads conversion
  useEffect(() => {
    window.gtag?.("event", "conversion", {
      send_to: "AW-18505503462/NtrECOGNtsMdEOaljvhE",
    });
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full Name is required";
    if (!formData.email.trim()) errs.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      errs.email = "Please enter a valid email address";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim()))
      errs.phone = "Please enter a valid contact number (8-15 digits)";
    if (!formData.message.trim())
      errs.message = "Please provide a brief description of your project requirements";
    else if (formData.message.trim().length < 10)
      errs.message = "Description must be at least 10 characters long";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setSubmitted(true);
    setSubmittedData({ ...formData });
  };

  const getMailtoLink = () => {
    const selectedServiceObj = servicesData.find((s) => s.slug === formData.service);
    const serviceName = selectedServiceObj ? selectedServiceObj.title : formData.service;
    const subject = encodeURIComponent(`Project Inquiry: ${serviceName} - ${formData.fullName || "New Client"}`);
    const body = encodeURIComponent(
      `Dear G.B SOLUTIONS PEB Engineering Team,\n\nI would like to discuss an industrial engineering project:\n\n` +
      `Name: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n` +
      `Service: ${serviceName}\nProject Location: ${formData.projectLocation || "To be specified"}\n\n` +
      `Requirements:\n${formData.message}\n\nBest regards,\n${formData.fullName}`
    );
    return `mailto:${companyInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  const getWhatsAppLink = () => {
    const selectedServiceObj = servicesData.find((s) => s.slug === formData.service);
    const serviceName = selectedServiceObj ? selectedServiceObj.title : formData.service;
    const text = encodeURIComponent(
      `Hello G.B SOLUTIONS PEB,\nI am interested in ${serviceName}.\n` +
      `Name: ${formData.fullName || "Client"}\nLocation: ${formData.projectLocation || "Hyderabad"}\n` +
      `Note: ${formData.message || "I would like to discuss a project."}`
    );
    return `https://wa.me/919505552033?text=${text}`;
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 text-sm bg-[#DCEAF5] border rounded-sm focus:bg-[#F0F6FA] focus:outline-none focus:ring-1 transition-all duration-200 ${
      errors[field]
        ? "border-red-400 focus:ring-red-400"
        : "border-stone-300 focus:border-amber-600 focus:ring-amber-600"
    }`;

  return (
    <>
      <SEO
        title="Contact Us | Project Inquiries & Quotations"
        description="Contact G.B SOLUTIONS PEB at Narkoda Village, Shamshabad, Hyderabad. Call +91 95055 52025 or email gbsolutions4@gmail.com for industrial shed and civil contracting quotations."
      />

      <PageHero
        title="Contact & Enquiries"
        eyebrow="Direct Engagement"
        subtitle="Speak with our engineering team regarding your industrial shed requirements, structural steel calculations, or civil contracting works."
        breadcrumbs={[{ label: "Contact" }]}
        image="/new/WhatsApp Image 2026-11-28 at 19.53.17.jpeg"
        badgeText="Hyderabad Office • Prompt Technical Response"
      />

      {/* Main contact section */}
      <section className="py-16 lg:py-24 bg-[#D5E2EC] border-b border-[#B8CEDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

            {/* ── LEFT: Contact info (5 cols) ── */}
            <div className="lg:col-span-5 space-y-7 reveal" ref={leftRef}>
              <div>
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="inline-block w-6 h-0.5 bg-amber-600 rounded-full" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono text-amber-600">
                    Registered Office
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#101C2C] tracking-tight font-sans">
                  Reach Our Hyderabad Engineering Team
                </h2>
                <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                  Whether you are planning an industrial shed, warehouse expansion, precast panels, or turnkey civil foundations, our team is ready to assist.
                </p>
              </div>

              {/* Contact cards — dark */}
              <div className="space-y-4">
                {[
                  {
                    icon: <MapPin className="w-5 h-5" />,
                    label: "Office Location",
                    main: companyInfo.name,
                    sub: companyInfo.contact.address.full,
                  },
                  {
                    icon: <Phone className="w-5 h-5" />,
                    label: "Direct Phone / Mobile",
                    main: companyInfo.contact.phone,
                    sub: `Promoter: ${companyInfo.promoter.name} (${companyInfo.promoter.phone})`,
                    href: `tel:${companyInfo.contact.phoneRaw}`,
                  },
                  {
                    icon: <Mail className="w-5 h-5" />,
                    label: "Electronic Mail",
                    main: companyInfo.contact.email,
                    sub: "Send drawings, PDFs, or architectural specifications",
                    href: `mailto:${companyInfo.contact.email}`,
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    label: "Working Hours",
                    main: companyInfo.contact.workingHours,
                    sub: null,
                  },
                ].map((card, i) => (
                  <div
                    key={i}
                    className="p-5 bg-[#101C2C] border border-slate-700/50 rounded-sm flex items-start gap-4 hover:border-amber-500/30 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 bg-amber-600/15 border border-amber-500/30 rounded-sm flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase text-slate-500">{card.label}</h4>
                      {card.href ? (
                        <a href={card.href} className="text-sm font-bold text-amber-400 hover:text-orange-300 font-mono mt-1 block transition-colors">
                          {card.main}
                        </a>
                      ) : (
                        <p className="text-sm font-bold text-white mt-1">{card.main}</p>
                      )}
                      {card.sub && <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Instant channels */}
              <div className="p-6 bg-[#141B25] border border-slate-700/50 rounded-sm">
                <p className="text-xs font-mono uppercase text-amber-400 font-bold">Direct Channels</p>
                <p className="text-sm text-slate-400 mt-1">Connect instantly via WhatsApp or direct phone call</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={companyInfo.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-emerald-900/40"
                  >
                    <span>WhatsApp Inquiry</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`tel:${companyInfo.contact.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/8 hover:bg-white/14 text-white border border-slate-600 hover:border-slate-400 text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-200"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call Directly</span>
                  </a>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Inquiry form (7 cols) ── */}
            <div className="lg:col-span-7 reveal-right" ref={rightRef}>
              <div className="border rounded-sm p-7 sm:p-10 shadow-xl shadow-slate-900/5" style={{ background: "#F0F6FA", borderColor: "#B8CEDF" }}>
                <div className="border-b border-[#B8CEDF] pb-6 mb-8">
                  <h3 className="text-xl sm:text-2xl font-black text-[#101C2C] tracking-tight font-sans">
                    Project Quotation & Technical Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                    Please provide your building requirements. This form validates your input and provides instant mailto / WhatsApp forwarding actions.
                  </p>
                </div>

                {submitted ? (
                  <div className="space-y-6">
                    <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-sm">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-base font-bold text-emerald-900">Inquiry Prepared Successfully!</h4>
                          <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
                            Thank you, <strong>{submittedData.fullName}</strong>. Your project details have been validated.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-bold">Portfolio Demonstration Notice:</strong>
                        <p className="mt-0.5 text-amber-800 leading-relaxed">
                          This is a frontend-only corporate portfolio demo. To transmit your inquiry to G.B SOLUTIONS PEB, please use the direct action buttons below:
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-[#DCEAF5] border border-[#B8CEDF] rounded-sm text-xs space-y-2">
                      <p><strong className="text-slate-800">Interested Service:</strong> {servicesData.find((s) => s.slug === submittedData.service)?.title}</p>
                      <p><strong className="text-slate-800">Client Contact:</strong> {submittedData.phone} | {submittedData.email}</p>
                      {submittedData.projectLocation && <p><strong className="text-slate-800">Location:</strong> {submittedData.projectLocation}</p>}
                      <p><strong className="text-slate-800">Requirements:</strong> {submittedData.message}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a href={getMailtoLink()} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-200">
                        <Mail className="w-4 h-4" />
                        <span>Send via Email Client</span>
                      </a>
                      <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-200">
                        <ExternalLink className="w-4 h-4" />
                        <span>Send to WhatsApp</span>
                      </a>
                      <button type="button" onClick={() => setSubmitted(false)} className="px-4 py-3 bg-[#D5E2EC] hover:bg-[#C9DCEB] text-slate-700 text-xs font-semibold rounded-sm transition-colors">
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name <span className="text-amber-600">*</span>
                      </label>
                      <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g., Rajesh Kumar" className={inputClass("fullName")} />
                      {errors.fullName && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.fullName}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email Address <span className="text-amber-600">*</span>
                        </label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="client@company.com" className={inputClass("email")} />
                        {errors.email && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number <span className="text-amber-600">*</span>
                        </label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 95055 52025" className={inputClass("phone")} />
                        {errors.phone && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Service Interested In
                        </label>
                        <select id="service" name="service" value={formData.service} onChange={handleChange} className={inputClass("service")}>
                          {servicesData.map((s) => <option key={s.id} value={s.slug}>{s.title}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="projectLocation" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Project Site Location / Area
                        </label>
                        <input type="text" id="projectLocation" name="projectLocation" value={formData.projectLocation} onChange={handleChange} placeholder="e.g., IDA Nacharam / 25,000 sq.ft" className={inputClass("projectLocation")} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Description / Scope <span className="text-amber-600">*</span>
                      </label>
                      <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Please describe clear-span requirements, eave height, crane capacity, foundation readiness, or timeline..." className={inputClass("message")} />
                      {errors.message && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.message}</p>}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/30 hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Project Inquiry</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400">* Required fields. All specifications treated with client confidentiality.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="py-14 bg-[#101C2C] border-b border-slate-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h3 className="text-xl font-black text-white tracking-tight font-sans">
              Location & Industrial Zone Access
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Registered Office: {companyInfo.contact.address.full}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-[#141B25] border border-slate-700/40 rounded-sm overflow-hidden shadow-xl">
            <div className="lg:col-span-8 h-80 sm:h-96 w-full bg-slate-800 relative">
              <iframe
                title="G.B SOLUTIONS PEB Location"
                src="https://maps.google.com/maps?q=Survey+No+327+%26+328,+Sukanya+Farma,+Shamshabad,+Hyderabad+-+501218&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="lg:col-span-4 p-7 sm:p-9 space-y-4">
              <h4 className="text-base font-bold text-white">Registered Office</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Located near Sukanya Farms in Shamshabad, providing direct proximity to Hyderabad's major industrial fabrication corridors and transport networks.
              </p>
              <div className="pt-4 border-t border-slate-700/40 text-xs text-slate-400 space-y-2">
                <p><strong className="text-slate-200">Address:</strong> Survey No. 327 & 328, Near Sukanya Farms</p>
                <p><strong className="text-slate-200">Area:</strong> Narkoda Village, Shamshabad</p>
                <p><strong className="text-slate-200">City / Pin:</strong> Hyderabad - 501218, Telangana</p>
                <p><strong className="text-slate-200">Phone:</strong> {companyInfo.contact.phone}</p>
                <p><strong className="text-slate-200">Email:</strong> {companyInfo.contact.email}</p>
              </div>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Survey+No+327+%26+328,+Sukanya+Farma,+Shamshabad,+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-orange-300 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
