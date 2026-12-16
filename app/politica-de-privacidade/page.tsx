import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { NavbarSecundario } from "@/components/layout/NavbarSecundario";

// RASCUNHO para revisão da Elevato (e, se possível, de um advogado).
// Os campos entre colchetes precisam ser preenchidos antes de publicar.

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Elevato Estratégia coleta, usa e protege os dados enviados pelo site, em conformidade com a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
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
            [preencher], com sede na R. Dionísio Rosendo, 155, Centro, Vitória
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
              Dados preenchidos e ainda não enviados: o formulário salva o que
              você digitou para que você possa continuar depois, e nossa equipe
              pode receber esses dados para retomar o contato.
            </li>
            <li>
              Dados de navegação: páginas visitadas, origem da visita (como o
              anúncio ou link que trouxe você até aqui), identificadores de
              navegador e cookies de medição.
            </li>
          </ul>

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
            Usamos fornecedores que tratam dados em nosso nome: hospedagem do
            site (Vercel), envio de e-mails, automação e CRM, e plataformas de
            medição e anúncios (Meta e Google). Esses fornecedores podem
            armazenar dados fora do Brasil. Não vendemos seus dados.
          </p>

          <h2>Cookies e medição</h2>
          <p>
            Utilizamos o Pixel e a API de Conversões do Meta e ferramentas do
            Google (Tag Manager e Analytics) para entender como o site é usado
            e quais anúncios trazem resultado. Quando você envia o formulário,
            seus dados de contato podem ser enviados de forma criptografada
            (hash) ao Meta para medir a conversão. Você pode bloquear ou apagar
            cookies nas configurações do seu navegador.
          </p>

          <h2>Por quanto tempo guardamos</h2>
          <p>
            Guardamos os dados pelo tempo necessário para o atendimento e a
            relação comercial, ou pelo prazo exigido por lei. [Ajustar prazo,
            se houver um definido.]
          </p>

          <h2>Seus direitos</h2>
          <p>
            Você pode pedir a confirmação, o acesso, a correção, a exclusão ou a
            portabilidade dos seus dados, e revogar o consentimento, pelo e-mail
            [e-mail para pedidos de privacidade].
          </p>
        </article>
      </main>
      <Footer hideGrid backToHome />
    </>
  );
}
