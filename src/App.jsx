import { useState, useRef } from "react";
import {
  ArrowRight,
  MessageCircle,
  Hand,
  Sparkles,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  Scissors,
  Heart,
  Package,
  Quote,
} from "lucide-react";

const WHATSAPP_BASE = "https://wa.link/fku3yd";

function waLink(message) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const IMG = {
  hero: "/images/hero-shot.jpg",
  detail: "/images/detail-shot.jpg",
  logo: "/images/kr-monogram.png",
  mochilaPreto: "/images/mochila-preto-absoluto.jpg",
  mochilaVerde: "/images/mochila-verde-botanico.jpg",
  mochilaAzul: "/images/mochila-azul-marinho-classico.jpg",
  mochilaMarsala: "/images/mochila-marsala-premium.jpg",
  mochilaMarrom: "/images/mochila-marrom-cacau.jpg",
  tiracoloPreto: "/images/tiracolo-preto-absoluto.jpg",
  tiracoloMarsala: "/images/tiracolo-marsala-premium.jpg",
  tiracoloAzul: "/images/tiracolo-azul-marinho-classico.jpg",
  tiracoloMarrom: "/images/tiracolo-marrom-cacau.jpg",
  tiracoloVerde: "/images/tiracolo-verde-botanico.jpg",
};

const benefits = [
  { icon: Hand, label: "Produção artesanal" },
  { icon: Sparkles, label: "Design elegante" },
  { icon: ShieldCheck, label: "Materiais selecionados" },
  { icon: Truck, label: "Entrega para todo o Brasil" },
];

const differentiators = [
  { title: "Leves e confortáveis", text: "Pensadas para o movimento da mulher moderna sem perder o estilo." },
  { title: "Design exclusivo", text: "Cada peça é desenhada para ser única e marcante em qualquer ocasião." },
  { title: "Alta durabilidade", text: "Materiais selecionados que envelhecem com beleza e história." },
];

const mochilas = [
  { name: "Mochila Preto Absoluto", color: "Preto Absoluto", old: "119,90", price: "99,90", img: IMG.mochilaPreto },
  { name: "Mochila Verde Botânico", color: "Verde Botânico", old: "119,90", price: "99,90", img: IMG.mochilaVerde },
  { name: "Mochila Azul Marinho Clássico", color: "Azul Marinho Clássico", old: "119,90", price: "99,90", img: IMG.mochilaAzul },
  { name: "Mochila Marsala Premium", color: "Marsala Premium", old: "119,90", price: "99,90", img: IMG.mochilaMarsala },
  { name: "Mochila Marrom Cacau", color: "Marrom Cacau", old: "119,90", price: "99,90", img: IMG.mochilaMarrom },
];

const tiracolos = [
  { name: "Tiracolo Preto Absoluto", color: "Preto Absoluto", old: "99,90", price: "79,90", img: IMG.tiracoloPreto },
  { name: "Tiracolo Marsala Premium", color: "Marsala Premium", old: "99,90", price: "79,90", img: IMG.tiracoloMarsala },
  { name: "Tiracolo Azul Marinho Clássico", color: "Azul Marinho Clássico", old: "99,90", price: "79,90", img: IMG.tiracoloAzul },
  { name: "Tiracolo Marrom Cacau", color: "Marrom Cacau", old: "99,90", price: "79,90", img: IMG.tiracoloMarrom },
  { name: "Tiracolo Verde Botânico", color: "Verde Botânico", old: "99,90", price: "79,90", img: IMG.tiracoloVerde },
];

const process = [
  { icon: Scissors, title: "Criação & Corte", text: "Modelagens pensadas para o seu conforto e praticidade no dia a dia." },
  { icon: Heart, title: "Costura & Afeto", text: "Confecção própria e detalhista. Cada costura é feita com precisão e cuidado." },
  { icon: Package, title: "Revisão & Envio", text: "Sua bolsa passa por um rigoroso controle de qualidade antes de ser embalada e enviada com todo carinho." },
];

const testimonials = [
  { text: "Minha bolsa chegou impecável! O acabamento é perfeito e o carinho na embalagem conquistou meu coração.", name: "Aline S." },
  { text: "A mochila é linda, super resistente e cabe tudo o que preciso. Uso todos os dias!", name: "Mariana R." },
  { text: "Comprar de quem faz com amor faz toda a diferença. Superou minhas expectativas!", name: "Camila T." },
];

const faqs = [
  { q: "Como faço para comprar?", a: "É só clicar no botão \"Comprar pelo WhatsApp\"! Você será direcionada para falar comigo e escolher as cores e modelos disponíveis." },
  { q: "Vocês enviam para todo o Brasil?", a: "Sim! Enviamos via Correios (PAC ou Sedex) para todo o país." },
  { q: "Qual é o prazo de confecção?", a: "Como nossas peças são artesanais, temos modelos a pronta entrega e opções sob encomenda com prazo de envio informado no momento do atendimento." },
  { q: "Quais as formas de pagamento?", a: "Aceitamos Pix e cartão de crédito." },
];

function ProductCard({ item, category }) {
  const message = `Olá! Tenho interesse na ${category} ${item.color} (de R$ ${item.old} por R$ ${item.price}). Ainda está disponível?`;
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="kr-card kr-carousel-item group block bg-white rounded-xl overflow-hidden shadow-sm"
    >
      <div className="overflow-hidden relative" style={{ aspectRatio: "1 / 1" }}>
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ backgroundColor: "rgba(31,27,25,0.45)" }}
        >
          <span className="flex items-center gap-2 bg-white text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-full kr-text-primary">
            <MessageCircle size={14} />
            Comprar
          </span>
        </div>
      </div>
      <div className="p-3 text-center">
        <h3 className="font-bold text-sm">{category}</h3>
        <p className="text-xs kr-text-tertiary mb-1">{item.color}</p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="text-xs line-through" style={{ color: "#b8a9a3" }}>De R$ {item.old}</span>
          <span className="font-bold text-sm kr-text-primary">R$ {item.price}</span>
        </div>
      </div>
    </a>
  );
}

function ProductCarousel({ items, category }) {
  const ref = useRef(null);
  const scroll = (dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 420, behavior: "smooth" });
  };
  return (
    <div style={{ position: "relative", maxWidth: "890px", margin: "0 auto" }}>
      <div ref={ref} className="kr-carousel">
        {items.map((item) => (
          <ProductCard key={item.name} item={item} category={category} />
        ))}
      </div>
      <button
        onClick={() => scroll(-1)}
        aria-label="Anterior"
        className="kr-carousel-arrow"
        style={{ left: -6 }}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => scroll(1)}
        aria-label="Próximo"
        className="kr-carousel-arrow"
        style={{ right: 10 }}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default function KellyRibeiroLanding() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="kr-root min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600&display=swap');
        .kr-root {
          --kr-bg: #fff8f6;
          --kr-surface-low: #fbf2ef;
          --kr-surface-mid: #f5ece9;
          --kr-surface-high: #f0e6e4;
          --kr-primary: #7c5548;
          --kr-primary-hover: #623e32;
          --kr-primary-container: #d4a393;
          --kr-on-primary-container: #5c392d;
          --kr-on-surface: #1f1b19;
          --kr-on-surface-variant: #514440;
          --kr-tertiary: #5f5e5e;
          --kr-outline-variant: #d5c3bd;
          background: var(--kr-bg);
          color: var(--kr-on-surface);
          font-family: 'Hanken Grotesk', sans-serif;
        }
        .kr-display { font-family: 'Playfair Display', serif; }
        .kr-bg-primary { background: var(--kr-primary); transition: background .2s ease; }
        .kr-bg-primary:hover { background: var(--kr-primary-hover); }
        .kr-text-primary { color: var(--kr-primary); }
        .kr-bg-primary-container { background: var(--kr-primary-container); }
        .kr-text-on-primary-container { color: var(--kr-on-primary-container); }
        .kr-bg-surface-low { background: var(--kr-surface-low); }
        .kr-bg-surface-mid { background: var(--kr-surface-mid); }
        .kr-bg-surface-high { background: var(--kr-surface-high); }
        .kr-text-variant { color: var(--kr-on-surface-variant); }
        .kr-text-tertiary { color: var(--kr-tertiary); }
        .kr-border-outline { border-color: var(--kr-outline-variant); }
        .kr-card { transition: transform .3s ease, box-shadow .3s ease; }
        .kr-card:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(124,85,72,0.18); }
        .kr-link:hover { color: var(--kr-primary); }

        /* Layout helpers based on container width (flex-wrap), not viewport breakpoints,
           so it looks right both in the narrow artifact panel and full-width pages. */
        .kr-row { display: flex; flex-wrap: wrap; align-items: center; gap: 2.5rem; }
        .kr-row > .kr-col-text { flex: 1 1 300px; }
        .kr-row > .kr-col-img { flex: 1 1 260px; max-width: 360px; margin: 0 auto; }

        .kr-benefits { display: flex; flex-wrap: wrap; justify-content: center; gap: 2rem 2.5rem; }
        .kr-benefits > div { flex: 0 1 140px; }

        .kr-flexcards { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.1rem; }
        .kr-flexcard { flex: 1 1 280px; max-width: 320px; }

        .kr-footer-row { display: flex; flex-wrap: wrap; gap: 2.5rem; justify-content: space-between; }
        .kr-footer-row > div { flex: 1 1 200px; }

        .kr-carousel {
          display: flex;
          gap: 0.9rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 4px 4px 12px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: var(--kr-outline-variant) transparent;
        }
        .kr-carousel::-webkit-scrollbar { height: 6px; }
        .kr-carousel::-webkit-scrollbar-thumb { background: var(--kr-outline-variant); border-radius: 4px; }
        .kr-carousel-item { flex: 0 0 auto; width: 185px; scroll-snap-align: start; }
        .kr-carousel-arrow {
          position: absolute;
          top: 40%;
          transform: translateY(-50%);
          width: 34px; height: 34px;
          border-radius: 9999px;
          background: white;
          color: var(--kr-primary);
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
          display: flex; align-items: center; justify-content: center;
          border: none;
          cursor: pointer;
        }
      `}</style>

      {/* Nav */}
      <nav
        className="sticky top-0 z-50 backdrop-blur-md border-b kr-border-outline"
        style={{ backgroundColor: "rgba(255,248,246,0.9)" }}
      >
        <div className="kr-row" style={{ justifyContent: "space-between", maxWidth: "1152px", margin: "0 auto", padding: "0.6rem 1.25rem", gap: "1rem" }}>
          <div className="flex items-center gap-2" style={{ flex: "0 0 auto" }}>
            <img src={IMG.logo} alt="Kelly Ribeiro" className="h-9 w-auto object-contain" />
            <span className="kr-display font-bold text-xl kr-text-primary tracking-wide">KELLY RIBEIRO</span>
          </div>
          <a
            href={waLink("Olá! Vim pelo site e gostaria de saber mais sobre as bolsas Kelly Ribeiro.")}
            target="_blank"
            rel="noopener noreferrer"
            className="kr-bg-primary text-white px-6 py-2 rounded-full text-xs uppercase tracking-widest font-semibold shadow-sm active:scale-95 transition-transform"
            style={{ flex: "0 0 auto" }}
          >
            WhatsApp
          </a>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section style={{ maxWidth: "1152px", margin: "0 auto", padding: "3rem 1.25rem" }}>
          <div className="kr-row">
            <div className="kr-col-text space-y-6">
              <h1 className="kr-display font-bold text-4xl leading-tight">
                Sua próxima bolsa favorita está aqui.
              </h1>
              <p className="text-lg kr-text-variant max-w-md">
                Modelos artesanais produzidos com carinho, qualidade e atenção aos detalhes.
              </p>
              <a
                href={waLink("Olá! Vim pelo site e gostaria de comprar uma bolsa Kelly Ribeiro.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 kr-bg-primary-container kr-text-on-primary-container px-7 py-3.5 rounded-full font-semibold shadow-lg hover:text-white transition-colors"
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--kr-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
              >
                Comprar pelo WhatsApp
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="kr-col-img relative">
              <div className="rounded-xl overflow-hidden shadow-2xl" style={{ aspectRatio: "4 / 5" }}>
                <img src={IMG.hero} alt="Bolsa Kelly Ribeiro" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 kr-bg-surface-high px-4 py-3 rounded-lg shadow-sm">
                <p className="text-xs uppercase tracking-widest kr-text-primary font-semibold">Edição limitada</p>
                <p className="kr-display text-lg">Artesanal</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="kr-bg-surface-low" style={{ padding: "2.75rem 0" }}>
          <div className="kr-benefits" style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.25rem" }}>
            {benefits.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center gap-3">
                <Icon size={30} className="kr-text-primary" />
                <h3 className="text-xs uppercase tracking-widest font-semibold">{label}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" style={{ padding: "4.5rem 0" }}>
          <div style={{ maxWidth: "640px", margin: "0 auto", padding: "0 1.25rem" }} className="text-center space-y-5">
            <h2 className="kr-display font-bold text-3xl">Sobre</h2>
            <p className="text-lg kr-text-variant leading-relaxed">
              A Kelly Ribeiro nasceu do amor pelo feito à mão e do desejo de criar bolsas autênticas, funcionais e cheias de afeto.
            </p>
            <p className="text-lg kr-text-variant leading-relaxed">
              Cada peça é 100% desenhada e confeccionada por mim, em um processo artesanal cuidadoso que preza pela qualidade do acabamento, pela escolha dos materiais e pela durabilidade. Mais do que um acessório, entrego uma bolsa feita especialmente para você.
            </p>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="kr-bg-surface-low" style={{ padding: "4.5rem 0" }}>
          <div className="kr-row" style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.25rem" }}>
            <div className="kr-col-img rounded-xl overflow-hidden shadow-lg" style={{ aspectRatio: "4 / 5" }}>
              <img src={IMG.detail} alt="Detalhe da bolsa Kelly Ribeiro" className="w-full h-full object-cover" />
            </div>
            <div className="kr-col-text space-y-6">
              <h2 className="kr-display font-bold text-3xl leading-tight">
                Mais que uma bolsa.<br />Um acessório para todos os dias.
              </h2>
              <ul className="space-y-5">
                {differentiators.map(({ title, text }) => (
                  <li key={title} className="flex items-start gap-4">
                    <CheckCircle2 size={22} className="kr-text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">{title}</h4>
                      <p className="kr-text-tertiary">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Coleção */}
        <section id="colecao" style={{ padding: "4.5rem 0" }}>
          <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.25rem" }}>
            <div className="text-center mb-10">
              <h2 className="kr-display font-bold text-3xl mb-4">Nossa Coleção</h2>
              <div className="h-1 w-24 kr-bg-primary mx-auto rounded-full" />
            </div>

            <h3 className="kr-display font-bold text-xl mb-4">Mochilas</h3>
            <div style={{ marginBottom: "2.5rem" }}>
              <ProductCarousel items={mochilas} category="Mochila" />
            </div>

            <h3 className="kr-display font-bold text-xl mb-4">Tiracolo</h3>
            <ProductCarousel items={tiracolos} category="Tiracolo" />
          </div>
        </section>

        {/* Processo */}
        <section id="processo" className="kr-bg-surface-mid" style={{ padding: "4.5rem 0" }}>
          <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.25rem" }}>
            <div className="text-center mb-10">
              <h2 className="kr-display font-bold text-3xl mb-3">Feito à mão</h2>
              <p className="kr-text-tertiary">A jornada de cada bolsa até você.</p>
            </div>
            <div className="kr-flexcards">
              {process.map(({ icon: Icon, title, text }) => (
                <div key={title} className="kr-flexcard bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                  <div className="rounded-2xl kr-bg-primary-container flex items-center justify-center flex-shrink-0" style={{ width: 52, height: 52 }}>
                    <Icon size={24} className="kr-text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-base">{title}</h4>
                    <p className="text-sm kr-text-tertiary">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" style={{ padding: "4.5rem 0" }}>
          <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.25rem" }}>
            <h2 className="kr-display font-bold text-3xl text-center mb-10">Nossas clientes amam</h2>
            <div className="kr-flexcards">
              {testimonials.map(({ text, name }) => (
                <div key={name} className="kr-flexcard kr-bg-surface-low rounded-2xl p-5 border kr-border-outline flex items-start gap-4">
                  <div className="rounded-2xl kr-bg-primary-container flex items-center justify-center flex-shrink-0" style={{ width: 44, height: 44 }}>
                    <Quote size={18} className="kr-text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="italic kr-text-variant text-sm mb-2">{text}</p>
                    <p className="text-xs uppercase tracking-widest font-bold">— {name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="kr-bg-surface-low" style={{ padding: "4.5rem 0" }}>
          <div style={{ maxWidth: "640px", margin: "0 auto", padding: "0 1.25rem" }}>
            <h2 className="kr-display font-bold text-3xl text-center mb-10">Perguntas Frequentes</h2>
            <div className="space-y-2">
              {faqs.map(({ q, a }, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={q} className="border-b kr-border-outline">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex justify-between items-center text-left py-4 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: "var(--kr-primary)" }}
                    >
                      <span className="font-bold text-lg">{q}</span>
                      <ChevronDown
                        size={20}
                        className="flex-shrink-0 ml-4"
                        style={{ transition: "transform .2s ease", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                      />
                    </button>
                    {isOpen && <div className="pb-4 kr-text-variant">{a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section style={{ maxWidth: "1152px", margin: "3rem auto", padding: "0 1.25rem" }}>
          <div className="kr-bg-surface-low rounded-3xl text-center" style={{ padding: "3rem 1.5rem" }}>
            <h2 className="kr-display font-bold text-3xl leading-tight mb-7">
              Receba atendimento personalizado e escolha sua bolsa ideal.
            </h2>
            <a
              href={waLink("Olá! Vim pelo site e gostaria de atendimento personalizado.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 kr-bg-primary text-white px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 active:scale-95 transition-transform"
            >
              <MessageCircle size={20} />
              Conversar agora no WhatsApp
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="kr-bg-surface-low border-t kr-border-outline">
        <div className="kr-footer-row" style={{ maxWidth: "1152px", margin: "0 auto", padding: "3rem 1.25rem" }}>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src={IMG.logo} alt="Kelly Ribeiro" className="h-8 w-auto object-contain" />
              <span className="kr-display font-bold text-lg kr-text-primary">KELLY RIBEIRO</span>
            </div>
            <p className="kr-text-tertiary text-sm">
              © 2026 Kelly Ribeiro Bolsas. Feito à mão com excelência.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-xs uppercase tracking-widest">
            <h4 className="font-bold mb-1">Links Rápidos</h4>
            <a className="kr-text-tertiary kr-link underline" href="#sobre">Sobre</a>
            <a className="kr-text-tertiary kr-link underline" href="#colecao">Coleção</a>
            <a className="kr-text-tertiary kr-link underline" href="#faq">FAQ</a>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-widest">Contato</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/bolsas_kellyribeiro/" target="_blank" className="kr-text-tertiary kr-link transition-colors"><Instagram size={22} /></a>
              <a href="mailto:kelly.bolsasempresa@gmail.com" className="kr-text-tertiary kr-link transition-colors"><Mail size={22} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
