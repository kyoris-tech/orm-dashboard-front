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
        alt="Aba Processos Seletivos, com a lista de processos e seus status"
        caption="Aba Processos Seletivos"
      />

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

      <h3>Conduzir um processo</h3>

      <p>Clique no processo para abrir o painel lateral. De lá você pode:</p>

      <ul>
        <li>
          <strong>Adicionar candidatos</strong> que entraram depois
        </li>
        <li>
          <strong>Vincular uma vaga</strong> publicada ao processo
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

      <h3>Quadro do processo</h3>

      <p>
        Em <strong>Abrir quadro do processo</strong>, os candidatos aparecem em colunas por etapa:{' '}
        Triagem, Entrevista, Teste, Proposta, Contratado e Reprovado. Arraste o cartão para mudar de
        etapa (ou use o seletor do próprio cartão). Em <strong>Etapas</strong> você desativa as que
        não usa; Triagem, Contratado e Reprovado são fixas, e uma etapa só pode ser desativada sem
        candidatos nela.
      </p>

      <p>Ao clicar em um candidato você registra:</p>

      <ul>
        <li>
          <strong>Anotações e etiquetas</strong>, para lembrar o que importa sobre ele
        </li>
        <li>
          <strong>Motivo da reprovação</strong>, pedido ao mover para Reprovado
        </li>
        <li>
          <strong>Entrevista</strong>, com data, local ou link e lembrete. O lembrete aparece no
          topo do quadro quando o horário se aproxima; a Orm não envia aviso por conta própria
        </li>
        <li>
          <strong>Mensagens prontas</strong> de convite, aprovação e reprovação. Elas abrem o
          WhatsApp ou o seu e-mail com o texto pronto; você revisa e envia
        </li>
        <li>
          <strong>Histórico</strong> em outras vagas: onde o candidato já participou e como terminou
        </li>
      </ul>

      <p>Ao concluir o processo, o candidato escolhido vai automaticamente para Contratado.</p>

      <ManualCallout tone="warning" title="Ao concluir">
        <p>
          O candidato contratado precisa estar entre os que participam do processo. Se ele não
          estiver, adicione-o antes de concluir.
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
