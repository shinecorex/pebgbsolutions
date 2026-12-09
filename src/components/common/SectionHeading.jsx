export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  dark = false,
  italic = false,
  className = "",
}) {
  return (
    <div className={`${centered ? "text-center mx-auto max-w-3xl" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <div className={`eyebrow mb-5 ${dark ? "eyebrow-dark" : ""}`}>
          {eyebrow}
        </div>
      )}

      {title && (
        <h2
          className={`text-4xl sm:text-5xl font-black tracking-tight leading-[1.08]
            ${dark ? "text-[#EEE5D8]" : "text-[#17191C]"}
            ${italic ? "display-heading-italic" : ""}
          `}
          style={{ fontFamily: italic ? "'DM Serif Display', serif" : "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed font-normal ${
            dark ? "text-[#8C9BAE]" : "text-[#6B6560]"
          }`}
        >
          {description}
        </p>
      )}

      <div className={`amber-line mt-6 ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
