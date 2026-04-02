import {
  ArrowRight,
  ChevronDown,
  Gamepad2,
  Globe,
  Settings,
  Smartphone,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const TALLY_URL = "https://tally.so/r/D4DNVl";
const OUR_WORK_URL = "https://metabolic-adapt-6ay.caffeine.xyz";

function scrollToForm() {
  document
    .getElementById("form-section")
    ?.scrollIntoView({ behavior: "smooth" });
}

function GradientButton({
  children,
  onClick,
  href,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  [key: string]: unknown;
}) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white gradient-bg hover:opacity-90 transition-all duration-200 shadow-glow text-sm md:text-base";
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function OutlineGradientButton({
  children,
  onClick,
  href,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}) {
  const inner = (
    <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm md:text-base bg-[#0A0A0A] hover:bg-[#111] transition-all duration-200 w-full justify-center">
      {children}
    </span>
  );
  const wrapper = "gradient-border rounded-full cursor-pointer";
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${wrapper} ${className}`}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${wrapper} ${className}`}
    >
      {inner}
    </button>
  );
}

const features = [
  {
    icon: Globe,
    label: "Custom Websites",
    desc: "Pixel-perfect, fast websites built for your brand",
  },
  {
    icon: Smartphone,
    label: "Mobile Apps",
    desc: "iOS & Android apps that users love",
  },
  {
    icon: Zap,
    label: "SaaS Tools",
    desc: "Scalable platforms that grow with you",
  },
  {
    icon: Gamepad2,
    label: "Games",
    desc: "Interactive experiences and browser games",
  },
  {
    icon: Settings,
    label: "Automation Systems",
    desc: "Workflows that save time and cut costs",
  },
];

const steps = [
  {
    num: "01",
    title: "Submit Your Idea",
    desc: "Tell us about your project through our simple form. No tech jargon needed.",
  },
  {
    num: "02",
    title: "We Plan Your Solution",
    desc: "Our team analyzes your needs and maps out the perfect roadmap.",
  },
  {
    num: "03",
    title: "We Build & Deliver",
    desc: "You receive a fully functional product, ready to launch.",
  },
];

const trustBadges = [
  { label: "100% Custom", desc: "Every project is built from scratch" },
  { label: "24hr Response", desc: "We reply within one business day" },
  { label: "Idea to Product", desc: "From concept to deployed product" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-body">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
        <span className="flex items-center">
          <img
            src="/assets/andpulse-logo.png"
            alt="AndPulse"
            className="h-9 w-auto"
          />
        </span>
        <div className="flex items-center gap-3">
          <GradientButton href={TALLY_URL} data-ocid="nav.primary_button">
            Tell Us Your Needs
          </GradientButton>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden grid-pattern">
        {/* Background glows */}
        <div className="hero-glow animate-pulse-glow w-[600px] h-[600px] bg-[#00D4FF] top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
        <div
          className="hero-glow animate-pulse-glow w-[500px] h-[500px] bg-[#A855F7] bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 gradient-border text-[#A0A0A0]">
              Custom Software Studio
            </span>
          </motion.div>

          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            We Build Software That{" "}
            <span className="gradient-text">Solves Real Problems.</span>
          </motion.h1>

          <motion.p
            className="text-[#A0A0A0] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Websites, Apps, and Custom Tools — built exactly for your needs.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GradientButton
              onClick={scrollToForm}
              data-ocid="hero.primary_button"
              className="min-w-[220px]"
            >
              Get Your Project Built 🚀
            </GradientButton>
            <OutlineGradientButton
              href={TALLY_URL}
              data-ocid="hero.secondary_button"
              className="min-w-[220px]"
            >
              Tell Us Your Needs <ArrowRight size={16} />
            </OutlineGradientButton>
            <OutlineGradientButton
              href={OUR_WORK_URL}
              data-ocid="hero.our_work_button"
              className="min-w-[220px]"
            >
              See Our Work <ArrowRight size={16} />
            </OutlineGradientButton>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#A0A0A0]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <ChevronDown size={24} className="animate-bounce" />
        </motion.div>
      </section>

      {/* Section 2: Problem */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Got an Idea But Don't Know{" "}
              <span className="gradient-text">How to Build It?</span>
            </h2>
            <p className="text-[#A0A0A0] text-lg leading-relaxed">
              Most people have ideas but don't know how to turn them into real
              products. Developers are expensive, slow, or don't understand your
              exact needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Solution */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Why <span className="gradient-text">AndPulse?</span>
            </h2>
            <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
              AndPulse creates custom digital products tailored exactly to your
              needs. No templates. No confusion. Just solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                className="gradient-border rounded-xl p-6 group hover:scale-[1.02] transition-transform duration-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-ocid={`solution.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 shadow-glow">
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {f.label}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
            {/* 6th card: CTA card */}
            <motion.button
              type="button"
              className="rounded-xl p-6 gradient-bg flex flex-col items-start justify-between cursor-pointer hover:opacity-90 transition-opacity text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 5 * 0.08 }}
              onClick={scrollToForm}
            >
              <div>
                <h3 className="font-display font-bold text-lg mb-2">
                  Have something else in mind?
                </h3>
                <p className="text-white/80 text-sm">
                  We build almost anything — just tell us.
                </p>
              </div>
              <span className="mt-4 text-white font-semibold flex items-center gap-1 text-sm">
                Tell us <ArrowRight size={16} />
              </span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Section 4: How it Works */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Simple <span className="gradient-text">3-Step Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line on desktop */}
            <div className="hidden md:block absolute top-10 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-px bg-gradient-to-r from-[#00D4FF] to-[#A855F7] opacity-30" />

            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                data-ocid={`steps.item.${i + 1}`}
              >
                <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mb-6 shadow-glow text-2xl font-display font-bold relative z-10">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-[#A0A0A0] leading-relaxed text-sm md:text-base">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Trust */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Built Around <span className="gradient-text">Your Needs</span>
            </h2>
            <p className="text-[#A0A0A0] text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Every product is built from scratch based on your exact problem.
              We focus on real solutions, not generic builds.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {trustBadges.map((badge, i) => (
                <motion.div
                  key={badge.label}
                  className="gradient-border rounded-2xl px-8 py-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="gradient-text font-display text-2xl font-bold mb-1">
                    {badge.label}
                  </div>
                  <div className="text-[#A0A0A0] text-sm">{badge.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 6: Form */}
      <section id="form-section" className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Tell Us What You Want to{" "}
              <span className="gradient-text">Build</span>
            </h2>
            <p className="text-[#A0A0A0]">
              Fill the form and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          <motion.div
            className="gradient-border rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-ocid="form.panel"
          >
            <div className="bg-[#111] p-2 rounded-2xl">
              <iframe
                src="https://tally.so/embed/D4DNVl?alignLeft=1&hideTitle=1&transparentBackground=1"
                width="100%"
                height="520"
                frameBorder="0"
                title="AndPulse Project Form"
                className="rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div
          className="hero-glow w-[400px] h-[400px] bg-[#00D4FF] top-1/2 left-1/4 -translate-y-1/2"
          style={{ opacity: 0.08 }}
        />
        <div
          className="hero-glow w-[400px] h-[400px] bg-[#A855F7] top-1/2 right-1/4 -translate-y-1/2"
          style={{ opacity: 0.08 }}
        />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Your Idea Deserves to{" "}
              <span className="gradient-text">Exist.</span>
            </h2>
            <GradientButton
              onClick={scrollToForm}
              data-ocid="cta.primary_button"
              className="text-lg px-10 py-4"
            >
              Start Now 🚀
            </GradientButton>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <img
                src="/assets/andpulse-logo.png"
                alt="AndPulse"
                className="h-8 w-auto"
              />
              <p className="text-[#A0A0A0] text-sm">
                Building solutions, not just software.
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#A0A0A0]">
              <button
                type="button"
                onClick={scrollToForm}
                className="hover:text-white transition-colors"
                data-ocid="footer.link"
              >
                Contact
              </button>
              <a
                href="https://andpulse.com/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-[#A0A0A0] text-sm">
              AndPulse © {new Date().getFullYear()} &nbsp;·&nbsp; Built with{" "}
              <span className="gradient-text font-semibold">❤</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
