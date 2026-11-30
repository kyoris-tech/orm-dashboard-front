import { ManualFigure } from '../ManualFigure';
import { ManualSteps, ManualStep } from '../ManualSteps';
import { ManualTable } from '../ManualTable';
import { ManualCallout } from '../ManualCallout';

export function AdminSection() {
  return (
    <>
      <p>
        Área visível apenas para <strong>administradores</strong>, acessível pelo botão de página ou
        pelo menu com o seu nome. Tem cinco abas, que aparecem no topo, ao lado do botão azul.
      </p>

      <ManualFigure
        src="/manual/08-admin.png"
        alt="Área de Administração, na aba Empresas"
        caption="Área de Administração"
      />

      <ManualTable
        headers={['Aba', 'Para quê']}
        rows={[
          ['Empresas', 'Cadastrar e editar empresas, trocar o plano, bloquear e gerar nova chave de acesso'],
          ['Usuários', 'Criar usuários, definir o perfil, redefinir senha, bloquear e excluir'],
          ['Métricas', 'Números consolidados da plataforma'],
          ['Auditoria', 'Histórico de tudo o que foi feito, com autor e data'],
          ['Planos', 'Criar e editar planos, com limites e recursos'],
        ]}
      />

      <h3>Criar um usuário</h3>

      <ManualSteps>
        <ManualStep>
          Vá em <strong>Administração → Usuários</strong>.
        </ManualStep>
        <ManualStep>
          Clique em <strong>Adicionar Usuário</strong>.
        </ManualStep>
        <ManualStep>Informe nome, e-mail, empresa, perfil e uma senha inicial.</ManualStep>
        <ManualStep>Salve e entregue a senha à pessoa, pedindo que troque no primeiro acesso.</ManualStep>
      </ManualSteps>

      <h3>Bloquear em vez de excluir</h3>

      <p>
        <strong>Bloquear</strong> tira o acesso mas mantém o histórico da pessoa.{' '}
        <strong>Excluir</strong> também preserva o histórico — nada é apagado de verdade, para que a
        auditoria continue completa.
      </p>

      <ManualCallout tone="warning" title="Atenção">
        <p>
          Você não consegue excluir o seu próprio usuário, nem excluir uma empresa que ainda tenha
          usuários ativos. São travas propositais.
        </p>
      </ManualCallout>

      <h3>Exportar</h3>

      <p>
        Em <strong>Usuários</strong>, os botões <strong>Exportar CSV</strong> e{' '}
        <strong>Exportar PDF</strong> baixam a lista de usuários. Em <strong>Métricas</strong>, o botão{' '}
        <strong>Exportar relatório</strong> baixa os números do período escolhido (última semana, 15
        dias ou último mês).
      </p>

      <h3>Auditoria</h3>

      <p>
        Registra alterações de status e senha, mudanças em empresas, o ciclo de vida de vagas e
        processos, e as ações sobre currículos — inclusive quem baixou qual PDF. Também entram as
        mudanças de etapa de candidatos (com o motivo da reprovação), alterações de anotações e
        etiquetas (sem copiar o texto), agendamento de entrevistas, mudança das etapas do processo, o
        resultado pós-contratação e o código de acesso de vagas (só que foi definido, trocado ou
        removido — nunca o código). É o que responde “quem fez isso e quando”.
      </p>
    </>
  );
}
