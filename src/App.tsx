import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { categories, photo, products, projects, services } from "./data";

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const whatsappUrl = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const basinFormEndpoint = import.meta.env.VITE_BASIN_FORM_ENDPOINT?.trim() ?? "";
const enquiryCategories = Array.from(new Set([
  ...categories.slice(1),
  "Bespoke Furniture",
  "Wardrobes & Storage",
  "Complete Interiors",
  "Office & Commercial Furniture",
  "Repair & Restoration",
  "Something else",
]));
const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": { title: "Gurdev & Grandsons — Crafted for the way you live", description: "Thoughtfully made furniture and custom woodworking for modern living. Designed and crafted in Mohali, Punjab." },
  "/collections": { title: "Furniture Collection — Gurdev & Grandsons", description: "Explore made-to-order beds, wardrobes, dining tables, kitchens and custom furniture from Gurdev & Grandsons, Mohali." },
  "/design": { title: "Custom Furniture Design — Gurdev & Grandsons", description: "Plan a custom furniture piece around your dimensions, materials, finish and room. Start a design enquiry with Gurdev & Grandsons." },
  "/services": { title: "Furniture & Woodwork Services — Gurdev & Grandsons", description: "Custom furniture, modular kitchens, wardrobes, interiors, commercial furniture, and restoration in Mohali." },
  "/projects": { title: "Project Journal — Gurdev & Grandsons", description: "Explore illustrative furniture and interior design references from Gurdev & Grandsons, based in Mohali, Punjab." },
  "/about": { title: "Our Story — Gurdev & Grandsons Furniture", description: "A family woodworking craft meets a fresh approach to furniture design in Mohali, Punjab." },
  "/contact": { title: "Request a Furniture Quote — Gurdev & Grandsons", description: "Tell Gurdev & Grandsons about your furniture or woodworking project and request a quote in Mohali, Punjab." },
  "/privacy-policy": { title: "Privacy Policy — Gurdev & Grandsons", description: "Learn how Gurdev & Grandsons handles information submitted through its furniture enquiry forms." },
};

function usePageTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const metadata = routeMetadata[pathname] ?? { title: "Page not found — Gurdev & Grandsons", description: "Explore thoughtfully made furniture and custom woodworking from Gurdev & Grandsons, Mohali." };
    document.title = metadata.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = metadata.description;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { to: "/collections", label: "Furniture" },
    { to: "/services", label: "What we do" },
    { to: "/projects", label: "Our work" },
    { to: "/about", label: "Our story" },
  ];

  return (
    <header className={`site-header ${scrolled || open ? "header-solid" : ""}`}>
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Gurdev & Grandsons home">
          <span className="wordmark-main">Gurdev &amp; Grandsons</span>
          <span className="wordmark-sub">FURNITURE · MOHALI</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/contact">Start a project <ArrowDownRight size={15} /></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">
            {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}<ArrowDownRight size={16} /></NavLink>)}
            <Link to="/design">Design something custom <ArrowDownRight size={16} /></Link>
            <Link to="/contact">Get in touch <ArrowDownRight size={16} /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-intro">
          <span className="eyebrow">Gurdev &amp; Grandsons · Mohali, Punjab</span>
          <h2>Make room for<br /><em>something lasting.</em></h2>
          <Link className="button button-light" to="/contact">Tell us what you have in mind <ArrowRight size={16} /></Link>
        </div>
        <div className="footer-links">
          <div><span className="footer-label">Explore</span><Link to="/collections">Furniture</Link><Link to="/services">Our services</Link><Link to="/projects">Selected work</Link><Link to="/about">Our story</Link></div>
          <div><span className="footer-label">Get in touch</span><Link to="/contact">Request a quote</Link><Link to="/design">Design your piece</Link><a href={whatsappUrl("Hello Gurdev & Grandsons, I'd like to enquire about a furniture project.")} target="_blank" rel="noreferrer">WhatsApp us ↗</a><span>Mohali, Punjab, India</span></div>
          <div><span className="footer-label">Legal</span><Link to="/privacy-policy">Privacy Policy</Link></div>
        </div>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark footer-mark" to="/"><span className="wordmark-main">Gurdev &amp; Grandsons</span><span className="wordmark-sub">FURNITURE · MOHALI</span></Link>
        <span>Crafted with Experience. Designed for Modern Living.</span>
        <span>© {new Date().getFullYear()} Gurdev &amp; Grandsons.</span>
      </div>
    </footer>
  );
}

function PageShell({ children }: { children: ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><a className="whatsapp-float" href={whatsappUrl("Hello Gurdev & Grandsons, I'd like to talk about a furniture project.")} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><span className="wa-dot" /> Let’s talk</a></>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function SectionHeading({ label, title, italic, copy }: { label: string; title: string; italic?: string; copy?: string }) {
  return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}{italic && <> <em>{italic}</em></>}</h2>{copy && <p>{copy}</p>}</div>;
}

function Image({ id, alt, className = "", width = 1100 }: { id: string; alt: string; className?: string; width?: number }) {
  return <img className={className} src={photo(id, width)} alt={alt} loading="lazy" />;
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker"><span /> MADE WITH MEANING · MOHALI, INDIA</span>
          <h1>Crafting Spaces.<br /><em>Creating Experiences.</em></h1>
          <p>Bespoke furniture and considered woodwork, made around the way you live.</p>
          <div className="hero-actions"><Link className="button button-light" to="/collections">Explore the collection <ArrowRight size={16} /></Link><Link className="text-link light-link" to="/design">Request a custom design <ArrowDownRight size={15} /></Link></div>
        </div>
        <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
        <span className="hero-caption">01 / MADE FOR YOUR EVERYDAY</span>
      </section>

      <section className="intro-section section-wrap" id="intro">
        <Reveal className="intro-aside"><span className="eyebrow">A more personal kind of furniture</span><span className="intro-line" /></Reveal>
        <Reveal className="intro-copy"><h2>Rooted in craft.<br />Made for <em>what’s next.</em></h2><p>We bring a hands-on understanding of wood to a fresh way of making furniture. Thoughtful design, careful making, and a process that starts by listening to you.</p><Link className="text-link" to="/about">A little about us <ArrowDownRight size={15} /></Link></Reveal>
        <Reveal className="intro-photo"><Image id="photo-1600607687939-ce8a6c25118c" alt="Warm modern living space with natural wood furniture" /><span>THE BEAUTY IS IN THE DETAILS</span></Reveal>
      </section>

      <section className="collection-section">
        <div className="section-wrap">
          <Reveal className="section-head-row"><SectionHeading label="Made to live with" title="Objects with" italic="intention." copy="Pieces for the everyday, made thoughtfully and finished by hand." /><Link className="text-link" to="/collections">Explore all furniture <ArrowRight size={15} /></Link></Reveal>
          <div className="home-products">
            {products.slice(0, 3).map((product, index) => <Reveal className={`home-product product-${index}`} key={product.name}><Link to="/collections" className="product-image"><Image id={product.image} alt={`${product.name}, ${product.category.toLowerCase()} furniture`} /><span className="image-arrow"><ArrowUpRightIcon /></span></Link><div className="product-meta"><div><span className="product-category">{product.category} · {product.tag}</span><h3>{product.name}</h3></div><span className="product-material">{product.material}</span></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-image"><Image id="photo-1600210491892-03d54c0aaf87" alt="Quiet, thoughtfully furnished home interior" /></div>
        <div className="manifesto-content"><span className="eyebrow">Not off the shelf. All yours.</span><h2>Good design<br />makes room for<br /><em>real life.</em></h2><p>Your home is not like anyone else’s. Your furniture shouldn’t be either. Start with a blank page, a favourite corner, or an idea you can’t quite describe yet.</p><Link className="button button-dark" to="/design">Design something custom <ArrowRight size={16} /></Link><span className="manifesto-index">02 — PERSONAL, BY DESIGN</span></div>
      </section>

      <section className="principles section-wrap">
        <Reveal><SectionHeading label="A different way to make" title="Good work is" italic="felt." copy="In how a drawer closes. In how a room comes together. In the care taken when no one is looking." /></Reveal>
        <div className="principle-list">
          {[["01", "Made around you", "Your room, your measurements, your way of living. Every detail starts with a conversation."], ["02", "Materials with a point of view", "We’ll help you find the right grain, finish and feel for the life your piece will live."], ["03", "Thoughtfully made", "A careful process, a steady hand, and attention that carries through to the final fit."]].map(([number, title, copy]) => <Reveal key={number} className="principle"><span>{number}</span><h3>{title}</h3><p>{copy}</p><ArrowDownRight size={17} /></Reveal>)}
        </div>
      </section>

      <section className="process-section">
        <div className="process-photo"><Image id="photo-1600607687920-4e2a09cf159d" alt="Custom fitted kitchen with warm timber cabinetry" /></div>
        <div className="process-content"><span className="eyebrow">From first thought to final fit</span><h2>A good piece<br />begins with <em>a good conversation.</em></h2><div className="process-steps">{[["01", "Tell us about it", "The space, the idea, even the problem you’re trying to solve."], ["02", "Make a plan together", "We’ll shape the design, measurements, materials and details with you."], ["03", "Made, then made yours", "Your piece takes shape, with the details and finishing sorted for your home."]].map(([n, t, d]) => <div className="process-step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div><Link className="text-link" to="/services">See how we work <ArrowRight size={15} /></Link></div>
      </section>

      <section className="projects-section section-wrap">
        <Reveal className="section-head-row"><SectionHeading label="A few things we’ve been making" title="Made for" italic="living." copy="A glimpse of the possibilities. The work shown here is illustrative; project photography will be added as it becomes available." /><Link className="text-link" to="/projects">View selected work <ArrowRight size={15} /></Link></Reveal>
        <div className="home-project-grid">
          {projects.slice(0, 2).map((project, index) => <Link className={`home-project home-project-${index}`} to="/projects" key={project.title}><div className="project-image"><Image id={project.image} alt={`${project.type} interior project concept`} /><span className="image-arrow"><ArrowUpRightIcon /></span></div><span className="product-category">{project.type} · CONCEPT IMAGE</span><h3>{project.title}</h3></Link>)}
        </div>
      </section>

      <section className="customer-stories section-wrap">
        <div><span className="eyebrow">Good work, told honestly</span><h2>Real stories,<br /><em>from real homes.</em></h2></div>
        <div><span className="customer-story-mark">“</span><p>Customer stories will find their place here as our first projects take shape. We believe trust is earned in real homes, in real words.</p><span className="product-category">NO MADE-UP REVIEWS. JUST THE REAL THING.</span></div>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><blockquote>The best spaces don’t just look like you.<br /><em>They feel like you.</em></blockquote><span>OUR DESIGN PHILOSOPHY</span></section>

      <section className="consultation section-wrap"><div><span className="eyebrow">The first step is the easiest</span><h2>Have a space in mind?<br /><em>Let’s talk it through.</em></h2></div><div className="consultation-action"><p>No drawings or perfect plans needed. Just tell us what you’re thinking, and we’ll take it from there.</p><Link className="button button-dark" to="/contact">Book a conversation <ArrowRight size={16} /></Link></div></section>
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="arrow-diagonal" size={18} />;
}

function PageHero({ eyebrow, title, italic, copy, image }: { eyebrow: string; title: string; italic?: string; copy: string; image?: string }) {
  return <section className={`page-hero ${image ? "page-hero-image" : ""}`} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(28,27,24,.66), rgba(28,27,24,.08)), url("${photo(image, 1800)}")` } : undefined}><div className="page-hero-content"><span className="eyebrow">{eyebrow}</span><h1>{title}{italic && <> <em>{italic}</em></>}</h1><p>{copy}</p></div><span className="page-hero-mark">A · MOHALI</span></section>;
}

function ProductCard({ product, onSelect }: { product: typeof products[number]; onSelect: () => void }) {
  return <article className="catalog-card"><button className="catalog-image" onClick={onSelect} aria-label={`View ${product.name} details`}><Image id={product.image} alt={`${product.name}, ${product.material}`} /><span className="catalog-tag">{product.tag}</span><span className="image-arrow"><ArrowUpRightIcon /></span></button><div className="catalog-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><span className="catalog-material">{product.material}</span><div className="catalog-actions"><button className="text-link" onClick={onSelect}>View details <ArrowDownRight size={14} /></button><Link className="text-link" to="/contact" state={{ category: product.category, product: product.name }}>Request a quote <ArrowRight size={14} /></Link></div></div></article>;
}

function ProductModal({ product, close }: { product: typeof products[number] | null; close: () => void }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [product, close]);
  return <AnimatePresence>{product && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><motion.section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }}><button className="modal-close" onClick={close} aria-label="Close details"><X size={20} /></button><Image id={product.image} alt={`${product.name} furniture`} /><div className="modal-copy"><span className="eyebrow">{product.category} · {product.tag}</span><h2 id="modal-title">{product.name}</h2><p>{product.description}</p><div className="modal-material"><span>Shown material direction</span><strong>{product.material}</strong></div><p className="small-note">Each piece can be adapted to your dimensions, material and finish preferences. Final specifications are confirmed together before making.</p><Link className="button button-dark" to="/contact" state={{ category: product.category, product: product.name }} onClick={close}>Enquire about this piece <ArrowRight size={15} /></Link></div></motion.section></motion.div>}</AnimatePresence>;
}

function Collections() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof products[number] | null>(null);
  const filtered = products.filter((p) => (active === "All" || p.category === active) && `${p.name} ${p.category} ${p.description} ${p.material}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHero eyebrow="The furniture collection" title="Pieces with" italic="purpose." copy="A considered starting point. Made to order, and always open to a conversation about making it yours." />
    <section className="catalog-section section-wrap">
      <div className="catalog-topline"><span>{filtered.length} thoughtfully made pieces</span><label className="search-field"><Search size={16} /><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a piece" aria-label="Search furniture" />{search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>}</label></div>
      <div className="filter-row" role="group" aria-label="Filter by furniture category">{categories.map((category) => <button key={category} className={`filter-chip ${active === category ? "selected" : ""}`} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}</div>
      {filtered.length ? <div className="catalog-grid">{filtered.map((product) => <ProductCard key={product.name} product={product} onSelect={() => setSelected(product)} />)}</div> : <div className="empty-state"><span className="eyebrow">Nothing here just yet</span><h2>No pieces found.</h2><p>Try a different search or explore all categories.</p><button className="text-link" onClick={() => { setActive("All"); setSearch(""); }}>Clear filters <ArrowRight size={14} /></button></div>}
      <div className="catalog-footnote"><span className="footnote-mark">i</span><p>These are sample designs to spark ideas, not fixed stock. Materials, dimensions and finishes can all be discussed when we plan your piece.</p></div>
    </section>
    <section className="catalog-cta"><span className="eyebrow">Can’t quite find what you’re looking for?</span><h2>That’s where the fun <em>starts.</em></h2><Link className="button button-dark" to="/design">Design something of your own <ArrowRight size={16} /></Link></section>
    <ProductModal product={selected} close={() => setSelected(null)} />
  </>;
}

function EnquiryForm({ custom = false }: { custom?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const location = useLocation();
  const state = location.state as { category?: string; product?: string } | null;
  const [category, setCategory] = useState(state?.category ?? "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneInput = form.elements.namedItem("phone");
    if (phoneInput instanceof HTMLInputElement) {
      const validPhone = /^\+?[0-9 ()-]{8,18}$/.test(phoneInput.value.trim());
      phoneInput.setCustomValidity(validPhone ? "" : "Enter a valid phone number.");
    }
    if (!form.reportValidity()) return;
    if (!basinFormEndpoint) {
      setSubmitError("The enquiry form is not connected yet. Please contact us on WhatsApp instead.");
      return;
    }

    setLoading(true);
    setSubmitError("");
    try {
      const response = await fetch(basinFormEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) {
        throw new Error(`Basin returned HTTP ${response.status}.`);
      }
      setSent(true);
      form.reset();
    } catch (error) {
      console.error("Basin enquiry submission failed.", error);
      setSubmitError("We couldn't send your enquiry. Your details are still here—please try again or contact us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) return <div className="form-success" role="status"><span className="success-icon"><Check size={20} /></span><span className="eyebrow">Enquiry received</span><h2>Thank you for<br /><em>starting a conversation.</em></h2><p>Your enquiry has been sent to Gurdev &amp; Grandsons. The team will be in touch soon.</p><a className="button button-dark" href={whatsappUrl("Hello Gurdev & Grandsons, I'd like to discuss a furniture project.")} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowRight size={15} /></a></div>;

  return <form className="enquiry-form" onSubmit={submit}>
    {state?.product && <div className="form-prefill"><span>Enquiring about</span><strong>{state.product}</strong></div>}
    <div className="form-grid">
      <label>Your name <input name="name" autoComplete="name" placeholder="How should we address you?" required /></label>
      <label>Phone number <input name="phone" type="tel" autoComplete="tel" placeholder="+91" onChange={(event) => event.currentTarget.setCustomValidity("")} required /></label>
      <label>Email address <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label>City <input name="city" autoComplete="address-level2" placeholder="Where is your project?" required /></label>
      <label>What are you looking for? <span className="select-wrap"><select name="category" value={category} onChange={(e) => setCategory(e.target.value)} required><option value="" disabled>Choose a category</option>{enquiryCategories.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></span></label>
      <label>Approximate budget <span className="select-wrap"><select name="budget" defaultValue=""><option value="" disabled>Choose a range</option><option>Under ₹50,000</option><option>₹50,000 – ₹1 lakh</option><option>₹1 – 3 lakh</option><option>₹3 – 5 lakh</option><option>₹5 lakh and above</option><option>Still figuring it out</option></select><ChevronDown size={16} /></span></label>
      {custom && <><label>Approximate dimensions <input name="dimensions" placeholder="e.g. 180 cm wide, 90 cm high" /></label><label>Material preference <span className="select-wrap"><select name="material" defaultValue=""><option value="">Open to suggestions</option><option>Solid wood</option><option>Wood veneer</option><option>Engineered wood</option><option>Not sure yet</option></select><ChevronDown size={16} /></span></label></>}
      <label className="form-full">Tell us a little about your project <textarea name="description" rows={4} placeholder="What are you hoping to make? Any details, ideas or little must-haves…" required /></label>
      <label className="upload-field form-full"><span className="upload-label">Have a room photo or reference?</span><span className="upload-control"><input name="attachments[]" type="file" accept="image/*" multiple onChange={(event) => { const input = event.currentTarget; const files = Array.from(input.files ?? []); const invalid = files.find((file) => !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024); input.setCustomValidity(invalid ? `${invalid.name} must be an image under 10 MB.` : ""); }} /><span>Choose images <span className="upload-hint">JPG, PNG or WebP · up to 10 MB each</span></span></span><span className="upload-help">Sharing a reference is optional. We’ll use it only to understand your project.</span></label>
    </div>
    <div className="form-submit"><button className="button button-dark" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Sending enquiry…</> : <>Send your enquiry <ArrowRight size={16} /> </>}</button><p>Prices are confirmed after discussing measurements, material choices and design details. Your enquiry and any reference images will be sent to Basin so the team can respond.</p></div>
    {submitError && <p className="form-submit-error" role="alert">{submitError} <a href={whatsappUrl("Hello Gurdev & Grandsons, I'd like to discuss a furniture project.")} target="_blank" rel="noreferrer">Message us on WhatsApp.</a></p>}
  </form>;
}

function Design() {
  return <>
    <PageHero eyebrow="Made for your measurements" title="Start with an idea." italic="We’ll shape the rest." copy="A custom piece doesn’t have to start with a perfect plan. Tell us what you need, and we’ll work through the details together." image="photo-1600210492486-724fe5c67fb0" />
    <section className="design-intro section-wrap"><div><span className="eyebrow">Your space, your way</span><h2>Make it yours,<br /><em>one detail at a time.</em></h2></div><p>Share what you’re imagining and we’ll help turn it into a piece that fits your room, your routine and the way you want it to feel.</p></section>
    <section className="design-workflow section-wrap"><div className="workflow-aside"><span className="eyebrow">A few things to think about</span><h3>No need to have<br />all the answers.</h3><p>Not sure about a material or measurement? That’s what the conversation is for. We can figure it out together.</p><div className="workflow-photo"><Image id="photo-1600607687939-ce8a6c25118c" alt="Thoughtfully designed timber furniture in a light-filled interior" /></div></div>
      <div className="design-form-wrap"><div className="form-heading"><span className="eyebrow">Tell us a little about it</span><h2>Your custom <em>brief.</em></h2><p>Fields marked with * are required. The more you share, the better we can prepare for a conversation.</p></div><EnquiryForm custom /></div></section>
    <section className="pricing-note"><span className="pricing-icon">i</span><div><strong>Every piece is different. So is every quote.</strong><p>Final prices depend on your measurements, chosen materials, finish and design specifications. We’ll talk through all the details and agree on a clear quote before anything is made.</p></div></section>
  </>;
}

function Services() {
  return <>
    <PageHero eyebrow="Considered, from start to finish" title="A good fit for" italic="every space." copy="From one made-to-measure piece to a whole room of joinery, we bring care and clarity to every part of the process." image="photo-1600607687920-4e2a09cf159d" />
    <section className="services-intro section-wrap"><span className="eyebrow">Thoughtful work, made personal</span><p>Some projects start with a room plan. Others start with a drawer that never quite fit. Wherever you’re starting, we’ll help work out what comes next.</p></section>
    <section className="service-list">{services.map((service, index) => <article className={`service-row ${index % 2 ? "reverse" : ""}`} key={service.title}><div className="service-photo"><Image id={service.image} alt={`${service.title}, interior design example`} /><span className="service-number">0{index + 1}</span></div><div className="service-copy"><span className="eyebrow">Made around your space · 0{index + 1}</span><h2>{service.title.split(" ").slice(0, -1).join(" ")} <em>{service.title.split(" ").slice(-1)}</em></h2><p>{service.detail}</p><Link className="text-link" to="/contact" state={{ category: service.title }}>Talk to us about it <ArrowRight size={15} /></Link></div></article>)}</section>
    <section className="services-end section-wrap"><span className="eyebrow">Not sure what you need yet?</span><h2>Tell us what’s not <em>working.</em></h2><p>We’re happy to help you find the right place to begin.</p><Link className="button button-dark" to="/contact">Start a conversation <ArrowRight size={15} /></Link></section>
  </>;
}

function Projects() {
  const filters = ["All", "Living room", "Bedroom", "Dining", "Kitchen", "Office", "Storage"];
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const visible = projects.filter((project) => active === "All" || project.type === active);
  return <>
    <PageHero eyebrow="A glimpse of what’s possible" title="A place for" italic="good living." copy="Every project begins with a person and a place. Here are a few ideas for what yours might become." />
    <section className="portfolio-section section-wrap">
      <div className="portfolio-note"><span className="eyebrow">Project journal · Mohali & beyond</span><p>These images are illustrative references, not commissioned Gurdev & Grandsons projects. We’ll add real project photography as it becomes available.</p></div>
      <div className="filter-row portfolio-filters" role="group" aria-label="Filter projects">{filters.map((filter) => <button className={`filter-chip ${active === filter ? "selected" : ""}`} key={filter} onClick={() => setActive(filter)} aria-pressed={active === filter}>{filter}</button>)}</div>
      <div className="portfolio-grid">{visible.map((project, i) => <button className={`portfolio-card portfolio-${i % 3}`} key={project.title} onClick={() => setSelected(project)}><span className="portfolio-image"><Image id={project.image} alt={`${project.type} interior concept`} /><span className="image-arrow"><ArrowUpRightIcon /></span></span><span className="portfolio-meta"><span><span className="product-category">{project.type} · CONCEPT IMAGE</span><strong>{project.title}</strong></span><span>{project.location}</span></span></button>)}</div>
    </section>
    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.title} initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 20 }}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project"><X size={20} /></button><Image id={selected.image} alt={`${selected.type} interior concept`} /><div><span className="eyebrow">{selected.type} · {selected.location} · CONCEPT IMAGE</span><h2>{selected.title}</h2><p>This image is an illustrative design reference, not a completed Gurdev & Grandsons commission. Your project will be shaped around your space, needs and material preferences.</p><Link className="button button-dark" to="/contact">Discuss your project <ArrowRight size={15} /></Link></div></motion.div></motion.div>}</AnimatePresence>
  </>;
}

function About() {
  return <>
    <PageHero eyebrow="A little about us" title="A family craft," italic="a fresh perspective." copy="Gurdev & Grandsons is a family-led carpentry business in Mohali, Punjab. The craft is real; this story is ready for your details." image="photo-1600210491892-03d54c0aaf87" />
    <section className="about-story section-wrap"><div className="about-story-image"><Image id="photo-1600607687939-ce8a6c25118c" alt="Natural wood textures in a contemporary home" /><span>THE WAY THINGS ARE MADE MATTERS</span></div><div className="about-story-copy"><span className="eyebrow">An old understanding, a new way of working</span><h2>Hands that know wood.<br /><em>Eyes on what’s next.</em></h2><p>There’s something you learn from working with wood over time: it rewards patience. Grain has a direction. A good fit is measured twice. The finishing touches matter.</p><p>We’re bringing that hands-on family craft into a more considered furniture experience: thoughtful design, clearer choices, and pieces made for how people live today.</p><p className="placeholder-note">Add the family’s verified story, names and experience here before launch.</p></div></section>
    <section className="values-section"><div className="values-title"><span className="eyebrow">What we believe</span><h2>Good furniture<br />should feel <em>right.</em></h2></div><div className="values-list">{[["Craft, without shortcuts", "Traditional woodworking knowledge and a genuine respect for the material."], ["Designed for real life", "Modern forms, useful details and choices that work for the way you live."], ["Made with you, not just for you", "An open, collaborative process from early sketch through final fit."], ["A relationship worth keeping", "Honest conversations, clear expectations and care for the piece beyond delivery."]].map(([title, detail], i) => <div className="value-item" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div></section>
    <section className="about-quote"><span className="eyebrow">Crafted with experience</span><h2>Designed for <em>modern living.</em></h2><Link className="button button-light" to="/contact">Come say hello <ArrowRight size={15} /></Link></section>
  </>;
}

function Contact() {
  const location = useLocation();
  const state = location.state as { category?: string } | null;
  return <>
    <PageHero eyebrow="A good place to begin" title="Let’s talk about" italic="your space." copy="A room, a piece, or a small idea that’s been on your mind. We’d love to hear what you’re thinking." />
    <section className="contact-layout section-wrap"><div className="contact-aside"><span className="eyebrow">An open invitation</span><h2>It starts with<br /><em>a conversation.</em></h2><p>Tell us a little about what you need. We’ll get back to you to talk through the details, materials and what might be possible.</p><div className="contact-detail"><span>COME FIND US</span><strong>Mohali, Punjab, India</strong><small>Workshop and studio address to be added before launch.</small></div><div className="contact-detail"><span>OR SAY HELLO ON WHATSAPP</span><a href={whatsappUrl("Hello Gurdev & Grandsons, I'd like to discuss a furniture project.")} target="_blank" rel="noreferrer">Open a WhatsApp conversation <ArrowRight size={14} /></a><small>Set the business WhatsApp number before launch.</small></div><div className="map-placeholder"><span className="map-pin">G</span><div><strong>MOHALI, PUNJAB</strong><span>Google Maps location to be added</span></div></div></div><div className="contact-form-panel">{state?.category && <div className="form-prefill"><span>Enquiring about</span><strong>{state.category}</strong></div>}<div className="form-heading"><span className="eyebrow">Request a quote</span><h2>Tell us what you <em>need.</em></h2><p>We’ll follow up to learn a little more. No commitment, just a conversation.</p></div><EnquiryForm /></div></section>
  </>;
}

function PrivacyPolicy() {
  return <>
    <PageHero eyebrow="Your information, treated with care" title="Privacy" italic="policy." copy="This policy explains how Gurdev & Grandsons handles information you share when you enquire about our furniture and services." />
    <section className="policy-content section-wrap">
      <p className="policy-updated">Last updated: December 16, 2026</p>
      <h2>Information you share</h2>
      <p>When you submit an enquiry, we receive the details you provide, which may include your name, phone number, email address, city, project requirements, budget, and any reference images you attach.</p>
      <h2>How we use it</h2>
      <p>We use this information to understand your project, respond to your enquiry, discuss design and pricing, and provide related customer service. Please avoid including sensitive personal information in your enquiry or reference images.</p>
      <h2>Service providers and external links</h2>
      <p>Enquiry form submissions and attachments are sent to Basin, our form processing provider, so we can receive and respond to your request. Their handling of your information is also subject to their own privacy terms. If you choose to contact us through WhatsApp, that interaction is handled by WhatsApp under its privacy policy.</p>
      <h2>Storage and security</h2>
      <p>We keep enquiry information only for as long as it is reasonably needed to follow up on your request, manage our customer relationship, and meet applicable legal obligations. We take reasonable steps to protect information, but no method of online transmission or storage can be guaranteed completely secure.</p>
      <h2>Your choices and questions</h2>
      <p>You may ask us to access, correct, or delete information you have submitted, subject to applicable legal requirements. To make a request or ask a privacy question, please <Link to="/contact">contact us</Link>.</p>
    </section>
  </>;
}

export default function App() {
  usePageTop();
  const location = useLocation();
  return <PageShell><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} className="route-transition" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/collections" element={<Collections />} /><Route path="/design" element={<Design />} /><Route path="/services" element={<Services />} /><Route path="/projects" element={<Projects />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy-policy" element={<PrivacyPolicy />} /><Route path="*" element={<NotFound />} /></Routes></motion.div></AnimatePresence></PageShell>;
}

function NotFound() {
  return <section className="not-found"><span className="eyebrow">404 · A wrong turn</span><h1>This page is<br /><em>off the map.</em></h1><Link className="button button-dark" to="/">Back to the beginning <ArrowLeft size={15} /></Link></section>;
}
