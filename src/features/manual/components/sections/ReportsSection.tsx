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
        caption="Tela de Relatórios: volume, qualidade da leitura e processos seletivos"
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
        Abaixo dos indicadores de processos há o bloco <strong>Resultado das contratações</strong>, com
        o consumo do plano no topo:
      </p>

      <ManualFigure
        src="/manual/07b-resultado-contratacoes.png"
        alt="Bloco Resultado das contratações, com uso do plano, indicadores, funil por vaga com botão PDF, tempo por recrutador e origem dos candidatos"
        caption="Resultado das contratações"
      />

      <ManualTable
        headers={['Indicador', 'O que significa']}
        rows={[
          ['Funil por vaga', 'Quantos candidatos estão em cada etapa (Triagem até Reprovado), vaga a vaga'],
          ['Tempo até contratar', 'Média de dias entre abrir o processo e concluir com um contratado, por vaga e por recrutador'],
          ['Origem dos candidatos', 'Importação pela equipe, link público da vaga ou WhatsApp'],
          ['Contratados que ficaram 90 dias', 'Entre as contratações em que você informou o resultado no painel do processo, quantas continuaram na empresa'],
          ['Uso do plano', 'Usuários e currículos do mês em relação ao limite do plano'],
        ]}
      />

      <p>
        Em cada linha do funil, o botão <strong>PDF</strong> baixa um relatório da vaga, pronto para
        enviar ao cliente: o nome da vaga, o resumo (candidatos, contratações e tempo até contratar), o
        funil em barras, a origem dos candidatos e a lista com etapa e aderência. As anotações, as
        etiquetas e os motivos de reprovação não entram no PDF. O candidato que pediu a exclusão dos
        dados aparece apenas como “Candidato”.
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
