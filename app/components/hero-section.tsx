import { cv } from "../data/cv";
import { url } from "../utils/url";

export const HeroSection = () => {
  return (
    <section className="hero justify-start py-10 sm:py-14 lg:pt-8 lg:pb-16">
      <div className="hero-content max-w-3xl p-0 text-left">
        <div>
          <p className="mb-3 text-xl">
            Hey there <span aria-hidden="true">👋</span>
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            I'm Fred Hong
          </h1>
          <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {cv.headline}
          </p>
          <p className="text-base-content/75 mt-2 text-base font-medium">
            {cv.specialization}
          </p>
          <p className="text-base-content/75 mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
            {cv.summary}
          </p>
          <p className="text-base-content/75 mt-3 max-w-2xl leading-relaxed">
            I'm particularly interested in building reliable software and
            making healthcare systems work together securely.
          </p>
          <p className="text-base-content/60 mt-3 text-sm leading-relaxed sm:text-base">
            {cv.availability}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <contact-form
              service-id={import.meta.env.VITE_EMAILJS_SERVICE_ID || ""}
              template-id={import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ""}
              public-key={import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""}
            >
              <a
                className="btn"
                href="mailto:frederickhong.5@gmail.com"
                aria-label="Let's connect by email"
              >
                Let's connect <span aria-hidden="true">↗</span>
              </a>
            </contact-form>
            <a className="btn btn-outline" href={url("/cv")}>
              View resume <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-outline" href={url("/projects")}>
              View my work <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
