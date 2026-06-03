import { useState } from "react";
import {
  ArrowRight,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Newspaper,
  Receipt,
  User,
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const PortalCliente = () => {
  const [logado, setLogado] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [telaAtual, setTelaAtual] = useState<"inicio" | "boletos" | "orcamentos" | "informes" | "noticias">("inicio");

  const entrar = (event: React.FormEvent) => {
    event.preventDefault();

    // Login provisório apenas para validar a experiência visual.
    // Depois vamos trocar isso por login real com banco/API.
    if (cpf.trim() && senha.trim()) {
      setLogado(true);
    }
  };

  const servicos = [
    {
      titulo: "Boletos",
      subtitulo: "Segunda via e pagamentos",
      descricao: "Acesse seus boletos de forma simples.",
      icone: Receipt,
      acao: "Ver boletos",
      tela: "boletos" as const,
    },
    {
      titulo: "Orçamentos",
      subtitulo: "Abertos e finalizados",
      descricao: "Consulte seus orçamentos enviados pela Interdental.",
      icone: ClipboardList,
      acao: "Ver orçamentos",
      tela: "orcamentos" as const,
    },
    {
      titulo: "Informe de rendimentos",
      subtitulo: "Documentos para declaração",
      descricao: "Acesse ou solicite seus informes.",
      icone: FileText,
      acao: "Ver informes",
      tela: "informes" as const,
    },
    {
      titulo: "Notícias e campanhas",
      subtitulo: "Comunicados da Interdental",
      descricao: "Veja avisos, campanhas e novidades.",
      icone: Newspaper,
      acao: "Ver notícias",
      tela: "noticias" as const,
    },
  ];

  if (!logado) {
    return (
      <>
        <SEOHead
          title="Portal do Cliente | Interdental"
          description="Acesse o Portal do Cliente Interdental com login e senha."
          canonical="https://www.interdentaldf.com.br/portal-do-cliente"
        />

        <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
          <section className="w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Lock className="h-8 w-8 text-primary" />
                </div>

                <h1 className="text-3xl font-bold text-slate-900">
                  Portal do Cliente
                </h1>

                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Entre com seu CPF e senha para acessar seus serviços.
                </p>
              </div>

              <form onSubmit={entrar} className="space-y-5">
                <div>
                  <label className="block text-base font-semibold text-slate-900 mb-2">
                    CPF do titular
                  </label>

                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      value={cpf}
                      onChange={(event) => setCpf(event.target.value)}
                      placeholder="Digite seu CPF"
                      className="h-14 pl-12 text-base rounded-xl"
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-base font-semibold text-slate-900 mb-2">
                    Senha
                  </label>

                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      value={senha}
                      onChange={(event) => setSenha(event.target.value)}
                      placeholder="Digite sua senha"
                      className="h-14 pl-12 pr-12 text-base rounded-xl"
                      type={mostrarSenha ? "text" : "password"}
                    />

                    <button
                      type="button"
                      onClick={() => setMostrarSenha(!mostrarSenha)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      aria-label="Mostrar ou ocultar senha"
                    >
                      {mostrarSenha ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-14 rounded-xl text-base font-bold">
                  Entrar no portal
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </form>

              <div className="mt-6 space-y-3 text-center">
                <button className="text-primary font-semibold text-sm">
                  Esqueci minha senha
                </button>

                <p className="text-sm text-slate-500">
                  Precisa de ajuda? Fale com a Interdental pelo atendimento.
                </p>
              </div>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <SEOHead
        title="Portal do Cliente | Interdental"
        description="Área interna do Portal do Cliente Interdental."
        canonical="https://www.interdentaldf.com.br/portal-do-cliente"
      />

      <main className="min-h-screen bg-slate-50">
        <section className="bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">
                Interdental
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1">
                Olá, cliente
              </h1>
              <p className="text-slate-600 mt-2 text-base">
                Escolha o que você precisa acessar.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => setLogado(false)}
              className="h-11 rounded-xl"
            >
              Sair do portal
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {servicos.map((servico) => {
              const Icone = servico.icone;

              return (
                <button
                  key={servico.titulo}
                  onClick={() => setTelaAtual(servico.tela)}
                  className="text-left bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
                >
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                    <Icone className="h-7 w-7 text-primary" />
                  </div>

                  <p className="text-sm font-semibold text-primary mb-1">
                    {servico.subtitulo}
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mb-3">
                    {servico.titulo}
                  </h2>

                  <p className="text-slate-600 text-base leading-relaxed mb-5">
                    {servico.descricao}
                  </p>

                  <div className="flex items-center justify-between font-bold text-primary">
                    <span>{servico.acao}</span>
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </button>
              );
            })}
          </div>

          {telaAtual === "inicio" && (
            <div className="mt-8 bg-white border border-slate-200 rounded-3xl p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Avisos importantes
              </h2>

              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <h3 className="font-bold text-slate-900">
                    Campanhas da Interdental
                  </h3>
                  <p className="text-slate-600 mt-1">
                    Em breve, você verá aqui campanhas preventivas, comunicados e novidades.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <h3 className="font-bold text-slate-900">
                    Atendimento ao cliente
                  </h3>
                  <p className="text-slate-600 mt-1">
                    Em caso de dúvida, procure nossa equipe pelo canal de atendimento.
                  </p>
                </div>
              </div>
            </div>
          )}

          {telaAtual !== "inicio" && (
            <div className="mt-8 bg-white border border-slate-200 rounded-3xl p-6 md:p-8">
              <Button
                variant="outline"
                onClick={() => setTelaAtual("inicio")}
                className="mb-6 rounded-xl"
              >
                Voltar ao início
              </Button>

              {telaAtual === "boletos" && (
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">
                    Meus boletos
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Aqui o cliente verá boletos em aberto, segunda via e histórico de pagamentos.
                  </p>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-900">
                      Nenhum boleto carregado ainda
                    </h3>
                    <p className="text-slate-600 mt-1">
                      Esta área será conectada ao sistema financeiro da Interdental.
                    </p>
                  </div>
                </div>
              )}

              {telaAtual === "orcamentos" && (
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">
                    Meus orçamentos
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Aqui o cliente verá orçamentos em aberto, aprovados, recusados e finalizados.
                  </p>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-900">
                      Nenhum orçamento carregado ainda
                    </h3>
                    <p className="text-slate-600 mt-1">
                      Esta área será conectada ao sistema de orçamentos da Interdental.
                    </p>
                  </div>
                </div>
              )}

              {telaAtual === "informes" && (
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">
                    Informe de rendimentos
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Aqui o cliente poderá acessar documentos para declaração e organização financeira.
                  </p>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-900">
                      Nenhum informe carregado ainda
                    </h3>
                    <p className="text-slate-600 mt-1">
                      Esta área será conectada aos documentos da Interdental.
                    </p>
                  </div>
                </div>
              )}

              {telaAtual === "noticias" && (
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">
                    Notícias e campanhas
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Aqui o cliente verá comunicados, campanhas preventivas e novidades da Interdental.
                  </p>

                  <div className="space-y-4">
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                      <h3 className="font-bold text-slate-900">
                        Campanhas preventivas
                      </h3>
                      <p className="text-slate-600 mt-1">
                        Em breve, novas campanhas aparecerão aqui.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                      <h3 className="font-bold text-slate-900">
                        Comunicados importantes
                      </h3>
                      <p className="text-slate-600 mt-1">
                        Avisos da Interdental serão exibidos nesta área.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default PortalCliente;
