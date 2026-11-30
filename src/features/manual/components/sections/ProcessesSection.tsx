import { Badge } from '@/components/ui/Badge';
import { ManualFigure } from '../ManualFigure';
import { ManualTable } from '../ManualTable';
import { ManualCallout } from '../ManualCallout';

export function ProcessesSection() {
  return (
    <>
      <p>
        O processo seletivo é onde a seleção acontece: um grupo de candidatos, uma vaga e um desfecho
        registrado.
      </p>

      <ManualFigure
        src="/manual/05-processos.png"
        alt="Aba Processos Seletivos, com a lista de processos, seus status e o botão Quadro em cada linha"
        caption="Aba Processos Seletivos, com o botão Quadro em cada linha"
      />

      <p>
        Cada linha tem o nome, o número de candidatos, a vaga, o status, a data de criação e o botão{' '}
        <strong>Quadro</strong>, que abre direto o quadro do processo. Clicar no resto da linha abre o
        painel lateral.
      </p>

      <h3>Os quatro estados</h3>

      <ManualTable
        headers={['Status', 'Significa']}
        rows={[
          [<Badge key="open" tone="success">Em andamento</Badge>, 'Aberto, recebendo e avaliando candidatos'],
          [<Badge key="concluded" tone="accent">Concluído</Badge>, 'Terminou com alguém contratado'],
          [<Badge key="closed" tone="neutral">Fechado</Badge>, 'Encerrado sem contratação'],
          [<Badge key="cancelled" tone="danger">Cancelado</Badge>, 'Interrompido — a vaga deixou de existir, por exemplo'],
        ]}
      />

      <h3>O painel do processo</h3>

      <ManualFigure
        src="/manual/05g-processo-nota.png"
        alt="Painel lateral de um processo em andamento, com a vaga, os candidatos, a etapa de cada um e a explicação da nota"
        caption="Painel lateral: cada candidato mostra a etapa em que está e a aderência à vaga"
      />

      <p>No painel você pode:</p>

      <ul>
        <li>
          <strong>Abrir o quadro do processo</strong>
        </li>
        <li>
          <strong>Adicionar candidatos</strong> que entraram depois
        </li>
        <li>
          <strong>Vincular ou alterar a vaga</strong> do processo
        </li>
        <li>
          <strong>Concluir</strong>, escolhendo o candidato contratado
        </li>
        <li>
          <strong>Fechar</strong>, quando terminou sem contratação
        </li>
        <li>
          <strong>Cancelar</strong>, quando o processo foi interrompido
        </li>
      </ul>

      <h3>Aderência e &ldquo;Por que essa nota?&rdquo;</h3>

      <p>
        Com uma vaga vinculada, cada candidato mostra a porcentagem de aderência aos requisitos e
        diferenciais da vaga. Clique em <strong>Por que essa nota?</strong> para ver, item por item, o
        que ele atendeu e o que faltou. <strong>Requisitos pesam 3 e diferenciais pesam 1</strong>: a
        nota é a soma dos pontos atendidos sobre o total possível. A Orm entende variações de nome, como
        ReactJS e React.
      </p>

      <h3>O quadro do processo</h3>

      <ManualFigure
        src="/manual/05b-quadro.png"
        alt="Quadro do processo, com colunas por etapa e cartões de candidatos"
        caption="Quadro do processo, com uma coluna para cada etapa"
      />

      <p>
        Os candidatos aparecem em colunas por etapa: <strong>Triagem, Entrevista, Teste, Proposta,
        Contratado e Reprovado</strong>. Arraste o cartão para mudar de etapa, ou use o seletor no
        próprio cartão (útil no celular e no teclado). Cada cartão mostra o cargo, a localização, a
        pretensão salarial, a CNH, a disponibilidade, as etiquetas, a entrevista marcada e há quantos
        dias o candidato está na etapa.
      </p>

      <h4>Etapas configuráveis</h4>

      <ManualFigure
        src="/manual/05e-etapas.png"
        alt="Quadro com o painel Etapas aberto, mostrando quais etapas estão ativas"
        caption="O botão Etapas liga e desliga as etapas do processo"
      />

      <p>
        Em <strong>Etapas</strong> você desativa as que não usa, como Teste ou Proposta. Triagem,
        Contratado e Reprovado são fixas, e uma etapa só pode ser desativada quando está vazia. A
        configuração vale para aquele processo.
      </p>

      <ManualCallout title="Lembrete de entrevista">
        <p>
          Quando o horário de uma entrevista se aproxima, uma faixa azul aparece no topo do quadro com
          o nome, a hora e o local. Ela depende de a página estar aberta: a Orm{' '}
          <strong>não envia e-mail nem mensagem sozinha</strong>.
        </p>
      </ManualCallout>

      <h3>O candidato dentro do processo</h3>

      <ManualFigure
        src="/manual/05c-candidato.png"
        alt="Janela do candidato com etapa, anotações, etiquetas e dados da entrevista"
        caption="Clique no cartão para abrir os detalhes do candidato"
      />

      <p>Ao clicar em um cartão você registra e consulta:</p>

      <ul>
        <li>
          <strong>Etapa</strong>, que também pode ser trocada aqui
        </li>
        <li>
          <strong>Motivo da reprovação</strong>, pedido quando o candidato vai para Reprovado
        </li>
        <li>
          <strong>Anotações e etiquetas</strong>, para lembrar o que importa sobre ele
        </li>
        <li>
          <strong>Entrevista</strong>: data e hora, local ou link da reunião e lembrete (15 minutos, 1
          hora ou 1 dia antes)
        </li>
        <li>
          <strong>Consentimento LGPD</strong>: aparece a data do aceite quando ele se candidatou pelo
          link público. Currículo importado pela equipe aparece como &ldquo;sem registro&rdquo;
        </li>
      </ul>

      <h4>Mensagens prontas, linha do tempo e histórico</h4>

      <ManualFigure
        src="/manual/05d-candidato-historico.png"
        alt="Parte de baixo da janela do candidato, com linha do tempo, mensagens prontas e histórico em outras vagas"
        caption="Linha do tempo, mensagens prontas e histórico em outras vagas"
      />

      <ul>
        <li>
          <strong>Mensagens prontas</strong> de convite, aprovação e reprovação. Cada uma tem os botões{' '}
          <strong>WhatsApp</strong>, <strong>E-mail</strong> e <strong>Copiar</strong>. O texto já traz o
          nome, a vaga, a empresa e, no convite, a data e o local da entrevista. A Orm abre o WhatsApp
          ou o seu e-mail com o texto pronto; você revisa e envia
        </li>
        <li>
          <strong>Linha do tempo</strong>: quando o candidato entrou e cada mudança de etapa, com data,
          hora e quem fez
        </li>
        <li>
          <strong>Histórico em outras vagas</strong>: em quais processos a pessoa já participou e como
          terminou (contratado, reprovado, outro candidato escolhido, processo encerrado ou em
          andamento). O histórico segue a pessoa: se ela enviar um currículo novo com o mesmo e-mail, é
          o mesmo candidato
        </li>
      </ul>

      <h3>Concluir e acompanhar depois da contratação</h3>

      <p>
        Ao concluir o processo escolhendo um candidato, ele vai automaticamente para{' '}
        <strong>Contratado</strong> e a conclusão fica registrada.
      </p>

      <ManualFigure
        src="/manual/05f-processo-concluido.png"
        alt="Painel de um processo concluído, com o candidato escolhido e o acompanhamento pós-contratação em 30, 60 e 90 dias"
        caption="Processo concluído: acompanhamento pós-contratação"
      />

      <p>
        Em processos concluídos, o painel mostra o bloco <strong>Acompanhamento pós-contratação</strong>
        . Para cada prazo — <strong>30, 60 e 90 dias</strong> — você marca <em>Ficou</em>,{' '}
        <em>Saiu</em> ou deixa <em>Não informado</em>. A data de cada prazo é calculada a partir da
        conclusão. O resultado alimenta o relatório de permanência.
      </p>

      <ManualCallout tone="warning" title="Ao concluir">
        <p>
          O candidato contratado precisa estar entre os que participam do processo. Se ele não
          estiver, adicione-o antes de concluir.
        </p>
      </ManualCallout>

      <ManualCallout title="Processo encerrado não muda mais">
        <p>
          Em processo concluído, fechado ou cancelado, o quadro abre em modo leitura: dá para consultar
          tudo, inclusive a linha do tempo, mas não mover candidatos nem editar.
        </p>
      </ManualCallout>

      <ManualCallout title="Encerrar processo encerra a vaga">
        <p>
          Se o processo estiver vinculado a uma vaga e não sobrar nenhum outro processo aberto para
          ela, a vaga é encerrada junto — e o link público para de receber candidaturas. É o
          comportamento esperado: vaga preenchida não deve continuar recebendo inscrição.
        </p>
      </ManualCallout>
    </>
  );
}
