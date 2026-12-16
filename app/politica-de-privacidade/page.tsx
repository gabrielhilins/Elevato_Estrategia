import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { NavbarSecundario } from "@/components/layout/NavbarSecundario";
import { CookiePreferencesButton } from "@/components/analytics/CookieBanner";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Elevato Estratégia coleta, usa e protege os dados enviados pelo site, em conformidade com a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: {
    url: "/politica-de-privacidade",
    title: "Política de Privacidade | Elevato Estratégia",
  },
};

const LAST_UPDATE = "16 de dezembro de 2026";

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <NavbarSecundario />
      <main className="flex-1 bg-canvas">
        <article className="mx-auto w-full max-w-[760px] px-5 pt-32 pb-24 font-sans text-[0.975rem] leading-[1.7] text-primary sm:px-8 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[1.35rem] [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:mb-4 [&_ul]:mb-4">
          <h1 className="font-display text-[2rem] font-semibold tracking-[-0.03em] sm:text-[2.5rem]">
            Política de Privacidade
          </h1>
          <p className="text-secondary">Última atualização: {LAST_UPDATE}</p>

          <h2>Quem somos</h2>
          <p>
            Este site é da Agência de Marketing Elevato Estratégia LTDA, CNPJ
            53.011.720/0001-19, com sede na R. Dionísio Rosendo, 155, Centro, Vitória
            (ES), CEP 29010-100. Somos a controladora dos dados pessoais
            tratados por meio deste site, nos termos da Lei Geral de Proteção de
            Dados (Lei 13.709/2018).
          </p>

          <h2>Quais dados coletamos</h2>
          <ul>
            <li>
              Dados que você informa no formulário de contato: nome, WhatsApp,
              e-mail, nome da empresa, faixa de faturamento mensal e segmento.
            </li>
            <li>
              Dados de navegação: páginas visitadas e origem da visita (como o
              anúncio ou link que trouxe você até aqui). Identificadores e
              cookies de medição do Meta e do Google só são usados se você
              aceitar os cookies.
            </li>
          </ul>
          <p>
            O que você digita no formulário fica salvo no seu navegador (por
            até 7 dias) para você continuar depois. Caso você informe um
            WhatsApp ou e-mail válido e fique inativo ou saia da página antes de
            concluir o envio, esses dados e a origem da visita podem ser
            registrados como rascunho no nosso atendimento (e-mail e CRM) para
            que nossa equipe possa dar continuidade ao contato, sem disparo de
            eventos de conversão publicitária.
          </p>

          <h2>Para que usamos</h2>
          <ul>
            <li>Responder ao seu pedido de contato e preparar o atendimento.</li>
            <li>
              Registrar o contato no nosso sistema de relacionamento com
              clientes (CRM).
            </li>
            <li>
              Medir o desempenho do site e das nossas campanhas de anúncios.
            </li>
          </ul>

          <h2>Com quem compartilhamos</h2>
          <p>
            Usamos fornecedores que tratam dados em nosso nome. Não vendemos
            seus dados.
          </p>
          <ul>
            <li>Hospedagem do site (Vercel) e envio de e-mails do formulário.</li>
            <li>
              Nosso CRM (sistema de relacionamento com clientes), que recebe os
              dados do formulário por uma automação.
            </li>
            <li>
              WhatsApp, que usamos para entrar em contato com você depois do
              envio.
            </li>
            <li>
              Meta (Facebook e Instagram): enviamos de volta a informação de
              que o contato aconteceu, com e-mail e telefone criptografados
              (hash), para medir e otimizar nossas campanhas.
            </li>
            <li>
              Google Analytics e Google Ads: enviamos de volta a informação de
              que o contato aconteceu, para medir e otimizar nossas campanhas.
            </li>
          </ul>
          <p>
            Alguns desses fornecedores podem armazenar dados fora do Brasil.
          </p>

          <h2>Cookies e medição</h2>
          <p>
            Ao entrar no site, você vê um aviso de cookies com as opções
            Aceitar e Recusar. O Pixel e a API de Conversões do Meta e as
            ferramentas do Google (Tag Manager, Analytics e Ads) só são
            ativados se você aceitar. Se recusar, o site funciona normalmente,
            sem esses cookies, e o formulário continua disponível.
          </p>
          <p>
            Você pode mudar sua escolha a qualquer momento:{" "}
            <CookiePreferencesButton />. Também é possível bloquear ou apagar
            cookies nas configurações do seu navegador.
          </p>

          <h2>Por quanto tempo guardamos</h2>
          <p>
            Guardamos os dados de quem preenche o formulário por até 1 ano
            depois do último contato, salvo quando a lei exigir um prazo
            maior. Depois disso, os dados são apagados.
          </p>

          <h2>Encarregado pelos dados</h2>
          <p>
            O responsável pelo tratamento de dados pessoais na Elevato é
            Ivan Boone Medeiros, que pode ser contatado pelo
            e-mail ivan_i.b.m@hotmail.com.
          </p>

          <h2>Seus direitos</h2>
          <p>
            Você pode pedir a confirmação, o acesso, a correção, a exclusão ou a
            portabilidade dos seus dados, e revogar o consentimento, pelo e-mail
            ivan_i.b.m@hotmail.com.
          </p>
        </article>
      </main>
      <Footer hideGrid backToHome />
    </>
  );
}
