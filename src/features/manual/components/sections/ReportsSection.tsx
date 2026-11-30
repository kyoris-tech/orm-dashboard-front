import { ManualFigure } from '../ManualFigure';
import { ManualTable } from '../ManualTable';
import { ManualCallout } from '../ManualCallout';

export function ReportsSection() {
  return (
    <>
      <p>
        Em <strong>Relatórios</strong> (pelo botão azul do topo ou pelo menu com o seu nome), você acompanha o volume e a qualidade do que passou
        pela Orm.
      </p>

      <ManualFigure
        src="/manual/07-relatorios.png"
        alt="Tela de Relatórios, com indicadores e gráficos"
        caption="Tela de Relatórios"
      />

      <ManualTable
        headers={['Indicador', 'O que significa']}
        rows={[
          ['Currículos importados', 'Quantos currículos entraram na base'],
          [
            'Confiança média da extração',
            'Qualidade média de leitura dos arquivos. Caiu muito? Provavelmente estão chegando arquivos escaneados',
          ],
          ['Tempo médio de processamento', 'Quanto a Orm leva por currículo'],
          ['Importações nos últimos 14 dias', 'O ritmo de entrada de currículos'],
          [
            'Habilidades mais frequentes',
            'O que mais aparece na sua base — útil para calibrar exigências de vaga',
          ],
          ['Escolaridade dos candidatos', 'Distribuição por formação'],
          [
            'Taxa de conversão',
            'Percentual de processos seletivos concluídos com um candidato escolhido, sobre o total de processos',
          ],
          [
            'Tempo médio até a contratação',
            'Dias entre a criação do processo e a conclusão com o candidato escolhido, só nos processos concluídos',
          ],
          ['Taxa de cancelamento', 'Percentual de processos cancelados sobre o total'],
          ['Últimas contratações', 'Os cinco processos concluídos mais recentes, com candidato e vaga'],
        ]}
      />

      <h3>Resultado das contratações</h3>

      <p>
        Abaixo dos indicadores de processos há o bloco <strong>Resultado das contratações</strong>:
      </p>

      <ManualTable
        headers={['Indicador', 'O que significa']}
        rows={[
          ['Funil por vaga', 'Quantos candidatos estão em cada etapa (Triagem até Reprovado), vaga a vaga'],
          ['Tempo até contratar', 'Média de dias entre abrir o processo e concluir com um contratado, por vaga e por recrutador'],
          ['Origem dos candidatos', 'Importação pela equipe, link público da vaga ou WhatsApp'],
          ['Uso do plano', 'Usuários e currículos do mês em relação ao limite do plano'],
        ]}
      />

      <p>
        Em cada linha do funil, o botão <strong>PDF</strong> baixa um relatório da vaga, pronto para
        enviar ao cliente: resumo, funil, origem e a lista de candidatos com etapa e aderência. As
        anotações e os motivos de reprovação não entram no PDF.
      </p>

      <ManualCallout title="Sobre a origem dos candidatos">
        <p>
          A origem passou a ser registrada agora. Os currículos anteriores contam como importação, e
          ainda não há captação automática por WhatsApp.
        </p>
      </ManualCallout>

      <ManualCallout title="Como ler na prática">
        <p>
          Se as habilidades mais frequentes não têm nada a ver com as vagas que você abre, o problema
          costuma estar na divulgação, não nos candidatos.
        </p>
      </ManualCallout>
    </>
  );
}
