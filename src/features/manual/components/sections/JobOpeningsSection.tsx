import { ManualFigure } from '../ManualFigure';
import { ManualSteps, ManualStep } from '../ManualSteps';
import { ManualCallout } from '../ManualCallout';
import { ManualTable } from '../ManualTable';

export function JobOpeningsSection() {
  return (
    <>
      <p>
        Publicar uma vaga gera um <strong>link</strong>. Quem recebe o link vê a descrição e envia o
        currículo direto — sem criar conta, sem senha. Você decide se a vaga também aparece na
        vitrine pública de vagas ou se fica acessível apenas por esse link.
      </p>

      <ManualFigure
        src="/manual/06-vagas.png"
        alt="Aba Vagas Publicadas, com a lista de vagas cadastradas"
        caption="Aba Vagas Publicadas"
      />

      <h3>Criar uma vaga</h3>

      <ManualSteps>
        <ManualStep>
          Na aba <strong>Vagas Publicadas</strong>, clique em <strong>Adicionar vaga</strong>.
        </ManualStep>
        <ManualStep>
          Preencha os campos:
          <ul className="mt-2">
            <li>
              <strong>Título</strong> — o cargo, como o candidato reconhece
            </li>
            <li>
              <strong>Modelo de trabalho</strong> — Remoto, Híbrido ou Presencial
            </li>
            <li>
              <strong>Tipo de contrato</strong> — CLT, PJ, Estágio ou Temporário
            </li>
            <li>
              <strong>Quem pode ver esta vaga</strong> — Pública ou Privada (veja abaixo)
            </li>
            <li>
              <strong>Faixa salarial</strong> (opcional)
            </li>
            <li>
              <strong>Requisitos</strong>, <strong>Diferenciais</strong> e{' '}
              <strong>Benefícios</strong> — um item por linha
            </li>
          </ul>
        </ManualStep>
        <ManualStep>
          Clique em <strong>Salvar vaga</strong>.
        </ManualStep>
      </ManualSteps>

      <ManualCallout title="Requisitos e diferenciais fazem mais do que informar">
        <p>
          Eles alimentam o cálculo de aderência das candidaturas. Quando alguém se inscreve pelo
          link, a Orm compara o currículo com essas listas e já mostra o percentual. Requisitos pesam
          mais que diferenciais: um requisito atendido vale 3 pontos e um diferencial vale 1. O
          percentual é a soma dos pontos atendidos sobre o total possível. A Orm entende variações
          (ReactJS e React, &ldquo;empilhadeira&rdquo; e &ldquo;operador de empilhadeira&rdquo;). No processo seletivo, o
          botão <strong>Por que essa nota?</strong> mostra o que o candidato atendeu e o que faltou.
        </p>
      </ManualCallout>

      <h3>Pública ou privada</h3>

      <p>
        Ao criar ou editar a vaga, escolha em <strong>Quem pode ver esta vaga</strong>:
      </p>

      <ManualTable
        headers={['', 'Pública', 'Privada']}
        rows={[
          ['Link direto funciona', 'Sim', 'Sim'],
          ['Aparece na vitrine de vagas do site', 'Sim', 'Não'],
          ['Pode ser encontrada no Google', 'Sim', 'Não'],
          ['Quem pode se candidatar', 'Qualquer pessoa', 'Só quem recebeu o link (e o código, se houver)'],
        ]}
      />

      <p>
        Use <strong>privada</strong> quando quiser poucos currículos e escolhidos: uma indicação, uma
        recolocação interna, um teste com um grupo pequeno. Use <strong>pública</strong> quando
        quiser o máximo de alcance.
      </p>

      <ManualFigure
        src="/manual/06b-vaga-codigo.png"
        alt="Janela Editar vaga com a vaga privada selecionada e o campo de código de acesso"
        caption="Editar vaga: visibilidade e código de acesso"
      />

      <ManualCallout title="Código de acesso (opcional)">
        <p>
          Na vaga privada, você pode definir um <strong>código de acesso</strong>. Quem abrir o link
          precisa digitar o código para ver a vaga e se candidatar. Envie o código por outro canal,
          separado do link. Por segurança, o código não pode ser exibido depois de salvo: para
          trocá-lo ou removê-lo, use <strong>Editar vaga</strong>.
        </p>
      </ManualCallout>

      <ManualFigure
        src="/manual/10b-vaga-codigo.png"
        alt="Página pública de uma vaga privada pedindo o código de acesso"
        caption="O candidato precisa digitar o código para ver a vaga"
      />

      <p>
        Na lista e no painel da vaga, a visibilidade aparece como <strong>Privada · com código</strong>{' '}
        quando há código. Depois de muitos códigos errados na mesma vaga, o acesso é bloqueado por
        alguns minutos.
      </p>

      <ManualCallout tone="warning" title="Sem código, o link é a única proteção">
        <p>
          Se a vaga privada não tiver código, qualquer pessoa com o link consegue abrir e se
          candidatar. Se o link for repassado, defina um código ou cancele a vaga e crie outra.
        </p>
      </ManualCallout>

      <p>
        A visibilidade aparece na coluna <strong>Visibilidade</strong> da lista de vagas e pode ser
        trocada a qualquer momento em <strong>Editar vaga</strong>. Ao tornar uma vaga pública, ela
        entra na vitrine; ao torná-la privada, sai da vitrine na hora, mas o link continua valendo
        para quem já tem.
      </p>

      <ManualCallout title="Consentimento e exclusão de dados (LGPD)">
        <p>
          Quem se candidata pelo link precisa aceitar, antes de enviar, o tratamento dos dados do
          currículo. O aceite fica gravado com data e aparece no candidato. Ao enviar, a pessoa recebe
          um link para apagar os próprios dados quando quiser; usado o link, o currículo, o nome e os
          contatos são removidos e o registro da candidatura continua, sem identificar ninguém. O texto
          do aceite deve ser revisado pelo jurídico da sua empresa.
        </p>
      </ManualCallout>

      <ManualFigure
        src="/manual/10c-excluir-dados.png"
        alt="Página pública em que o candidato apaga os próprios dados"
        caption="Página de exclusão de dados, aberta pelo link que o candidato recebe"
      />

      <p>
        O link de exclusão aparece <strong>uma única vez</strong>, na tela de confirmação do envio. Se o
        candidato o perder, a exclusão precisa ser pedida a um administrador da sua empresa. Uma nova
        candidatura com o mesmo e-mail gera um link novo e invalida o anterior.
      </p>

      <h3>Divulgar</h3>

      <p>
        Na lista de vagas, use a ação de <strong>copiar link</strong> e cole onde quiser: LinkedIn,
        grupo de WhatsApp, e-mail, site da empresa.
      </p>

      <ManualFigure
        src="/manual/10-vaga-detalhe.png"
        alt="Página pública de uma vaga, com a descrição e a área de envio de currículo"
        caption="O que o candidato vê ao abrir o link, com o aceite de tratamento de dados"
      />

      <p>
        Antes de enviar, o candidato marca o aceite do tratamento de dados; sem ele o envio fica
        bloqueado. Quem já se candidatou à mesma vaga com o mesmo e-mail recebe um aviso de candidatura
        duplicada e não entra de novo.
      </p>

      <h3>A vitrine de vagas</h3>

      <p>
        As vagas abertas marcadas como <strong>públicas</strong> aparecem juntas numa página pública
        de vagas, que funciona como uma vitrine geral. Vagas privadas não entram nessa lista.
      </p>

      <ManualFigure
        src="/manual/09-vagas-publicas.png"
        alt="Página pública com a lista de todas as vagas abertas"
        caption="Vitrine pública de vagas abertas"
      />

      <h3>O que acontece com quem se candidata</h3>

      <ManualSteps>
        <ManualStep>O candidato envia o currículo pelo link.</ManualStep>
        <ManualStep>A Orm lê o arquivo, como em qualquer importação.</ManualStep>
        <ManualStep>Ele entra automaticamente num processo seletivo daquela vaga.</ManualStep>
        <ManualStep>A aderência ao que a vaga pede já vem calculada.</ManualStep>
      </ManualSteps>

      <p>
        Ou seja: você não precisa fazer nada para receber. Basta abrir o processo seletivo da vaga e
        ver quem chegou.
      </p>

      <h3>Cancelar</h3>

      <p>
        Cancelar uma vaga tira o link do ar. Quem tentar acessá-lo verá que a vaga não está mais
        recebendo candidaturas.
      </p>
    </>
  );
}
