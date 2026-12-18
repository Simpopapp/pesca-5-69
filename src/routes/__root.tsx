import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { GrainOverlay } from "@/components/site/GrainOverlay";
import { PageFade } from "@/components/site/PageFade";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SITE } from "@/content/site";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Archivo:wght@300..700&family=Space+Mono:wght@400;700&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-light text-foreground">404</h1>
        <h2 className="mt-4 font-display text-xl font-medium text-foreground">
          Essa página não existe
        </h2>
        <p className="mt-2 font-sans text-sm text-muted-foreground">
          O caminho que você abriu não está mais aqui. Volte para a home do pesqueiro.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-moss px-4 py-2 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-moss-deep"
          >
            Voltar para o pesqueiro
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-medium tracking-tight text-foreground">
          Essa página não carregou
        </h1>
        <p className="mt-2 font-sans text-sm text-muted-foreground">
          Algo deu errado do nosso lado. Você pode tentar de novo ou voltar para a home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-moss px-4 py-2 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-moss-deep"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-line bg-background px-4 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:bg-sand"
          >
            Voltar para o pesqueiro
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Pesqueiro São Francisco — pesca, comida caseira e lazer em Campinas",
      },
      {
        name: "description",
        content:
          "Pesque-pague, restaurante de comida caseira e espaço de lazer na Chácara São Rafael, em Campinas. Lago com tambaqui, tilápia, pacu e pintado, estacionamento e música ao vivo aos fins de semana.",
      },
      { name: "author", content: SITE.name },
      {
        property: "og:title",
        content: "Pesqueiro São Francisco — pesca, comida caseira e lazer em Campinas",
      },
      {
        property: "og:description",
        content:
          "Lago, fogão a lenha e conversa que não tem pressa. Veja como funciona a pesca, o cardápio e como chegar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: FONT_HREF },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <ScrollProgress />
      <main id="conteudo">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <PageFade>
          <Outlet />
        </PageFade>
      </main>
      <SiteFooter />
      <GrainOverlay />
    </QueryClientProvider>
  );
}
