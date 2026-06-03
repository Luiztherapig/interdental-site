import { useEffect } from "react";
import {
  BadgeCheck,
  Building2,
  Check,
  Clock,
  Headphones,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { initMarketingTracking, trackMarketingEvent } from "@/lib/tracking";

const whatsappNumber = "5561998605925";
const generalMessage = "Olá! Vim pelo site da Interdental e quero saber mais sobre os planos odontológicos.";

const differentials = [
  { icon: Clock, title: "35 anos no Distrito Federal" },
  { icon: Building2, title: "Rede própria" },
  { icon: MapPin, title: "Clínicas credenciadas" },
  { icon: Stethoscope, title: "Credenciados especialistas" },
  { icon: Users, title: "Planos individuais e familiares" },
  { icon: ShieldCheck, title: "Cobertura Rol ANS Ampliado" },
  { icon: HeartHandshake, title: "Atendimento local" },
];

const plans = [
  {
    name: "Standard Essencial",
    price: "R$ 57,20",
    description: "Plano completo para cuidados essenciais.",
    message: "Olá! Tenho interesse no plano Standard Essencial da Interdental.",
    emphasis: "Cuidados essenciais",
    coverage:
      "Consultas, prevenção, urgência, radiologia, odontopediatria, restauração em resina, periodontia, extração/cirurgia, canal/endodontia e prótese/coroa e bloco.",
    waitingPeriods: [
      "Urgência, emergência e diagnóstico: 24h",
      "Radiologia: 60 dias",
      "Odontopediatria e prevenção em saúde bucal: 90 dias",
      "Dentística, periodontia e cirurgia: 150 dias",
      "Prótese e endodontia: 180 dias",
    ],
  },
  {
    name: "VIP Premium",
    price: "R$ 119,50",
    description: "Cobertura completa, incluindo clareamento convencional.",
    message: "Olá! Tenho interesse no plano VIP Premium da Interdental.",
    emphasis: "Inclui clareamento",
    featured: true,
    coverage:
      "Consultas, prevenção, urgência, radiologia, odontopediatria, restauração em resina, periodontia, extração/cirurgia, canal/endodontia, prótese/coroa e bloco e clareamento dentário.",
    waitingPeriods: [
      "Urgência, emergência, diagnóstico e radiologia: 24h",
      "Odontopediatria e prevenção em saúde bucal: 60 dias",
      "Cirurgia, dentística, endodontia e periodontia: 90 dias",
      "Prótese: 180 dias",
    ],
  },
  {
    name: "Master Orto",
    price: "R$ 182,50",
    description: "Plano completo com tratamento ortodôntico.",
    message: "Olá! Tenho interesse no plano Master Orto da Interdental.",
    emphasis: "Com ortodontia",
    coverage:
      "Consultas, prevenção, urgência, radiologia, odontopediatria, restauração em resina, periodontia, extração/cirurgia, canal/endodontia, prótese/coroa e bloco, ortodontia, aparelhos, exames e revisões.",
    waitingPeriods: [
      "Urgência, emergência e diagnóstico: 24h",
      "Radiologia: 30 dias",
      "Prevenção em saúde bucal, cirurgia, odontopediatria e dentística: 90 dias",
      "Instalação e documentação do aparelho: 120 dias",
      "Dentística e periodontia: 150 dias",
      "Prótese e endodontia: 180 dias",
    ],
  },
];

const comparisonRows = [
  ["Mensalidade", "R$ 57,20", "R$ 119,50", "R$ 182,50"],
  ["Consultas, prevenção e urgência", "Inclui", "Inclui", "Inclui"],
  ["Radiologia e odontopediatria", "Inclui", "Inclui", "Inclui"],
  ["Canal, periodontia e cirurgia", "Inclui", "Inclui", "Inclui"],
  ["Prótese/coroa e bloco", "Inclui", "Inclui", "Inclui"],
  ["Clareamento dentário", "Não inclui", "Inclui", "Não inclui"],
  ["Ortodontia, aparelhos e revisões", "Não inclui", "Não inclui", "Inclui"],
];

const faq = [
  {
    question: "Como contratar?",
    answer:
      "Clique em um dos botões de WhatsApp e fale com a equipe comercial da Interdental. Um atendente orienta sobre documentação, elegibilidade e próximos passos.",
  },
  {
    question: "Tem carência?",
    answer:
      "Sim. As carências variam conforme o plano e o procedimento. A página apresenta os principais prazos de forma clara para apoiar uma decisão consciente.",
  },
  {
    question: "Posso contratar plano familiar?",
    answer:
      "Sim. A Interdental oferece planos individuais e familiares. A equipe comercial pode indicar a melhor configuração para cada composição familiar.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "As formas de pagamento devem ser confirmadas com o atendimento comercial no momento da contratação, conforme disponibilidade e regras vigentes.",
  },
  {
    question: "Tem clareamento?",
    answer: "Sim. O clareamento dentário está previsto no plano VIP Premium, conforme cobertura e regras contratuais.",
  },
  {
    question: "Tem aparelho?",
    answer:
      "Sim. O tratamento ortodôntico, com aparelhos, exames e revisões, está previsto no plano Master Orto, conforme cobertura e regras contratuais.",
  },
  {
    question: "Posso falar com um atendente?",
    answer:
      "Sim. Use o botão de WhatsApp fixo ou o botão do plano desejado para conversar com a equipe comercial da Interdental.",
  },
];

const buildWhatsAppUrl = (message: string) =>
  `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

const handleWhatsAppClick = (source: string, planName?: string) => {
  if (planName) {
    trackMarketingEvent("SelectPlan", {
      plan_name: planName,
      page_path: "/plano-odontologico-df",
    });
  }

  trackMarketingEvent("Contact", {
    contact_method: "whatsapp",
    source,
    plan_name: planName,
    page_path: "/plano-odontologico-df",
  });
};

const PlanoOdontologicoDF = () => {
  useEffect(() => {
    initMarketingTracking();
    trackMarketingEvent("PageView", {
      page_path: "/plano-odontologico-df",
      page_title: "Planos odontológicos individuais e familiares no DF",
    });
  }, []);

  return (
    <>
      <SEOHead
        title="Planos odontológicos individuais e familiares no DF"
        description="Interdental: planos odontológicos individuais e familiares no DF com 35 anos de mercado, rede própria, clínicas credenciadas e especialistas."
        canonical="/plano-odontologico-df"
      />

      <div className="bg-background text-foreground">
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-trust text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(255,255,255,0.12),transparent_24%)]" />
          <div className="container relative mx-auto grid min-h-[680px] items-center gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                <BadgeCheck className="h-4 w-4" />
                Atendimento odontológico local no Distrito Federal
              </div>
              <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Planos odontológicos individuais e familiares no DF
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/88 sm:text-xl">
                Interdental: 35 anos de mercado, rede própria, clínicas credenciadas e atendimento com
                especialistas.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <a
                    href="#planos"
                    onClick={() =>
                      trackMarketingEvent("SelectPlan", {
                        plan_name: "Ver planos",
                        page_path: "/plano-odontologico-df",
                      })
                    }
                  >
                    Ver planos
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary"
                >
                  <a
                    href={buildWhatsAppUrl(generalMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsAppClick("hero")}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Falar com atendente
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-white/20 bg-white/12 p-6 shadow-2xl backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                {differentials.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 rounded-md bg-white/12 p-4">
                    <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <span className="text-sm font-medium leading-6 text-white">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="planos" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Planos Interdental</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Escolha a cobertura adequada para sua rotina</h2>
              <p className="mt-4 text-muted-foreground">
                Todos os planos reúnem atendimento local, rede própria e clínicas credenciadas para cuidados
                odontológicos individuais e familiares no DF.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`flex h-full flex-col rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-elevated ${
                    plan.featured ? "border-primary ring-2 ring-primary/15" : "border-border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-primary">{plan.emphasis}</p>
                      <h3 className="mt-2 text-2xl font-bold">{plan.name}</h3>
                    </div>
                    {plan.featured && (
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        Completo
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-4xl font-bold text-primary">
                    {plan.price}
                    <span className="text-base font-normal text-muted-foreground">/mês</span>
                  </p>
                  <p className="mt-4 min-h-12 text-muted-foreground">{plan.description}</p>

                  <div className="mt-6">
                    <h4 className="font-semibold">Cobertura</h4>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{plan.coverage}</p>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-semibold">Carências</h4>
                    <ul className="mt-3 space-y-2">
                      {plan.waitingPeriods.map((period) => (
                        <li key={period} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-trust" />
                          {period}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild size="lg" className="mt-8 w-full">
                    <a
                      href={buildWhatsAppUrl(plan.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleWhatsAppClick("plan_card", plan.name)}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Tenho interesse
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/40 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Comparativo</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Compare as principais coberturas</h2>
              <p className="mt-4 text-muted-foreground">
                Uma visão simples para diferenciar os planos. As condições finais seguem contrato, cobertura e regras
                vigentes.
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg border bg-card">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-muted/60">
                    <th className="p-4 text-left font-semibold">Item</th>
                    {plans.map((plan) => (
                      <th key={plan.name} className="p-4 text-left font-semibold">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map(([item, standard, vip, master]) => (
                    <tr key={item} className="border-b last:border-b-0">
                      <td className="p-4 font-medium">{item}</td>
                      <td className="p-4 text-muted-foreground">{standard}</td>
                      <td className="p-4 text-muted-foreground">{vip}</td>
                      <td className="p-4 text-muted-foreground">{master}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Transparência</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Carências apresentadas com clareza</h2>
              <p className="mt-4 text-muted-foreground">
                Cada plano possui prazos específicos para determinados procedimentos. A contratação deve considerar
                cobertura, carências e condições contratuais antes da adesão.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <div key={plan.name} className="rounded-lg border bg-card p-5">
                  <h3 className="font-bold">{plan.name}</h3>
                  <ul className="mt-4 space-y-3">
                    {plan.waitingPeriods.map((period) => (
                      <li key={period} className="text-sm leading-6 text-muted-foreground">
                        {period}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-white">
          <div className="container mx-auto grid gap-8 px-4 py-14 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-7 w-7 shrink-0" />
              <div>
                <h3 className="font-bold">Segurança de cobertura</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">Planos com Rol ANS Ampliado e regras claras.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Sparkles className="mt-1 h-7 w-7 shrink-0" />
              <div>
                <h3 className="font-bold">Especialistas credenciados</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">Rede preparada para diferentes necessidades.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Headphones className="mt-1 h-7 w-7 shrink-0" />
              <div>
                <h3 className="font-bold">Atendimento comercial local</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">Converse com um atendente antes de contratar.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">FAQ</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Dúvidas frequentes</h2>
              <p className="mt-4 text-muted-foreground">
                Respostas objetivas para apoiar a escolha do plano odontológico.
              </p>
            </div>

            <Accordion type="single" collapsible className="rounded-lg border bg-card px-5">
              {faq.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <a
          href={buildWhatsAppUrl(generalMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleWhatsAppClick("fixed_button")}
          className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:h-auto md:w-auto md:px-5 md:py-4"
          aria-label="Falar com a Interdental pelo WhatsApp"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
          <span className="ml-2 hidden text-sm font-semibold md:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
};

export default PlanoOdontologicoDF;
