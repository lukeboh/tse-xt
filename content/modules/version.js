/**
 * TSE XT - Módulo Central de Versões e Changelog
 */

window.JEPessoasVersion = (function () {
  'use strict';

  const CURRENT_VERSION = '1.3.2-Snapshot';

  const CHANGELOG = [
    {
      version: '1.3.2-Snapshot',
      date: '2026-12-08',
      title: 'SSO / Odin de Homologação, Glow que respira e título acima do card sempre legível',
      features: [
        'Mesma modernização do SSO TSE aplicada ao SSO / Odin de Homologação (sso-interno-hmg e sso-hmg), com chave própria no painel do popup (xtEnabledSsoHmg), independente da produção.',
        'Glow do card de login passa a respirar com amplitude visível, igual aos cards de KPI: todo o brilho azul/ciano vive no halo animado e o card guarda só a sombra de profundidade.',
        'Texto acima do card (ex.: "Extranet do TSE", "ODIN", "Justiça Eleitoral") colocado em camada frontal ao Glow, em branco com sombra escura de recorte, para leitura nítida mesmo no pico do brilho.'
      ]
    },
    {
      version: '1.3.1-Snapshot',
      date: '2026-12-08',
      title: 'Novo portal suportado: SSO TSE — Login (Odin / Keycloak) centralizado, com Glow e alternância animada sem pulos',
      features: [
        'Inclusão do SSO TSE (sso.tse.jus.br e ambientes /realms/*) como portal suportado no painel do popup e no ciclo de vida da extensão, com chave habilitadora independente (xtEnabledSso) e interruptor flutuante na tela.',
        'Correção definitiva do corte lateral do formulário de login em janelas estreitas ou divididas: centralização simétrica contínua em qualquer largura de tela, remoção do min-width fixo de 1100px e responsividade por max-width real.',
        'Aplicação do Glow azul tradicional do TSE XT com respiração luminosa em div.content > div.box-form e transição FLIP suave em tempo real (ON ↔ OFF sem recarregar a aba e sem pulos).'
      ]
    },
    {
      version: '1.3.0',
      date: '2026-11-19',
      title: 'TSE XT 1.3.0 — Expansão ao SPT (Gestão de Frequência), Popup Multi-Portal e Regras CLT/Digisystem',
      features: [
        'Suporte completo ao portal SPT — Gestão de Frequência (tela de logon, gestão por unidade, combobox pesquisável de Unidades, 5 KPIs CLT no espelho individual e isolamento de CSS/JS via xt-shell.css + xtToggle.js).',
        'Popup multi-portal com interruptores independentes para Meu Espaço e SPT.',
        'Relatório Consolidado de Horas por Unidade (modos TSE XT / Digi e SPT Puro): perfis de jornada configuráveis por contrato (8h, 6h, 8h48, 44h c/ sábado e 12x36), tolerância de 5 min por marcação, Home Office presumido desligado por padrão, feriados editáveis com Sexta-feira Santa e 30/11 (DF), alertas normativos (CLT arts. 66, 67/OJ 410, 71 §1º e 73), CSV e PDF agrupado por prestador com Anexo de Interpretação.'
      ]
    },
    {
      version: '1.2.23-Snapshot',
      date: '2026-11-19',
      title: 'SPT (Bloco G): isolamento de CSS/JS, preservação da validação nativa e agrupamento no PDF',
      features: [
        'Extraídos xtToggle.js e xt-shell.css compartilhados entre SPT e Meu Espaço, removendo content.css e domModernizer.js do SPT.',
        'Preservado o onclick nativo do botão Pesquisar no SPT (fase de captura) e exibido aviso discreto "data sugerida pelo TSE XT" quando preenchida automaticamente.',
        'Tabela mensal do PDF impresso agrupada por prestador (cabeçalho de grupo + linhas compactas por mês + subtotal).'
      ]
    },
    {
      version: '1.2.22-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco F): perfis de jornada por contrato, alertas normativos (arts. 66, 71 §1º e 73) e tolerância por marcação',
      features: [
        'Seletor de perfil de jornada por contrato ("8h Seg–Sex (40h)" padrão, "6h Seg–Sex (30h)", "8h48 Seg–Sex (44h)", "44h com sábado (8h Seg–Sex + 4h Sáb)" e "12x36" com Súmula 444 do TST em feriados), salvo nas preferências por contrato e exibido no cabeçalho, anexo, PDF e CSV.',
        'Novos alertas normativos que não alteram totais: art. 71 §1º (jornada > 4h e ≤ 6h sem intervalo de 15 min), art. 66 (menos de 11h entre a última saída de um dia e a primeira entrada do dia seguinte, inclusive na virada do mês) e art. 73 (coluna "Noturno (h)" com minutos entre 22h e 5h e hora reduzida de 52m30s calculada à parte).',
        'Opção "Aplicar também limite de 5 min por marcação" (art. 58 §1º): desligada por padrão (mantendo os ±10 min/dia) e indisponível com explicação quando o perfil não define horários fixos de referência.'
      ]
    },
    {
      version: '1.2.21-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco E): tratamento de erros na lista de prestadores, proteção de atualização e validação de sender',
      features: [
        'Lista de prestadores do SPT diferencia consulta vazia ("Nenhum prestador encontrado"), erro HTTP/rede com botão "Tentar novamente", sessão expirada e lista parcial entre meses.',
        'onInstalled (background.js) não recarrega abas do SPT em atualizações (exibe aviso discreto na aba) e nunca recarrega aba com relatório em geração.',
        'Handler reloadActiveTab valida sender.id === chrome.runtime.id e exige que a aba do remetente pertença a um portal suportado.'
      ]
    },
    {
      version: '1.2.20-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco D): separação de content_scripts por portal, acessibilidade/performance da combobox e validação inline',
      features: [
        'Separados os content_scripts no manifest.json por portal (Meu Espaço vs. SPT) para carregar no SPT apenas o CSS (content.css e spt-gestao.css) e os módulos JS necessários.',
        'Combobox de Unidades (sptUnitCombobox.js) com id único nas opções, aria-activedescendant no input, associação da <label> nativa, select nativo com tabindex="-1"/aria-hidden="true" e atualização in-place na navegação por setas sem recriar as 347 opções do DOM.',
        'Substituídos os chamadas a alert() no modal de relatório do SPT por banner de validação inline (#je-spt-rep-validation, role="alert").'
      ]
    },
    {
      version: '1.2.19-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco C): privacidade, botão Apagar relatório salvo, expiração em 7 dias e proteção de recarregamento',
      features: [
        'Atualizados PRIVACY.md, README.md e docs/descricao-loja.md documentando o processamento local de dados de prestadores do SPT (nome, CPF, contrato, batidas e horas) e sua retenção máxima.',
        'Adicionado botão "Apagar relatório salvo" no modal do SPT e expiração automática após 7 dias em chrome.storage.local.',
        'Restrito o recarregamento automático no onInstalled (background.js) apenas às URLs dos portais suportados (Meu Espaço e SPT) e bloqueado o handler reloadExtension em versões de produção.',
        'Proteção contra perda de progresso: alternar a chave do portal (na topbar ou no popup) adia o reload da aba enquanto um relatório estiver sendo gerado.'
      ]
    },
    {
      version: '1.2.18-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco B): extração de lPeriodos do HTML, consulta multi-mês, cache de CSRF e tratamento de erros parciais',
      features: [
        'Extraído window.lPeriodos diretamente do HTML (script inline e options de cbPeriodos) no mundo isolado do content script (sptCltCalc, sptUnitCombobox, sptReportModal e sptModernizer).',
        'Consulta de prestadores por período multi-mês em cada fatia mensal do intervalo selecionado (unindo por código e removendo datas fixas e mistura com mês anterior fora do intervalo).',
        'Cache de ensureMetadataLoaded() durante a geração do relatório com renovação automática do token CSRF apenas quando expirado (HTTP 401/403), e preservação de data-cod-tse (com fallback para data-cpf) no campo codTSE.',
        'Verificação de resp.ok, sessão expirada e presença da tabela de frequência: qualquer mês com falha é listado em report.failures e exibido como relatório parcial (partial = true) na tela, no PDF e no CSV.'
      ]
    },
    {
      version: '1.2.17-Snapshot',
      date: '2026-11-18',
      title: 'SPT (Bloco A): Home Office desligado por padrão, alerta de DSR/>6d, feriados CLT/DF editáveis e intervalo de FDS configurável',
      features: [
        'Home Office presumido (8h) desligado por padrão para fiscalização (com migração única de preferências antigas) e nova coluna visível "Dias úteis sem registro" (sem gerar débito automático). Quando ligado, aplica-se a qualquer dia útil sem batida e sem justificativa, com destaque visual no espelho.',
        'Substituída a heurística de Reposição de DSR pelo alerta "Trabalho em domingo / >6 dias consecutivos sem folga identificada (CLT art. 67; OJ 410 TST)" que considera a virada entre meses consecutivos e não altera nenhum total.',
        'Mantidas "Saldo BH (Úteis)" e "HE 100% (FDS)" como colunas independentes e renomeada a coluna combinada para "Visão TSE XT: Saldo BH + HE 100% (não é regra da empresa)".',
        'Feriados padrão ajustados para CLT/DF (excluídos feriados forenses 11/08, 01/11 e 08/12; incluídos Sexta-feira Santa pela Páscoa e 30/11 DF), com campo editável de feriados (+/-), controle de desconto de 1h em Sáb/Dom/Feriado (>6h), data local America/Sao_Paulo e Anexo listando todas as opções ativas.'
      ]
    },
    {
      version: '1.2.16-Snapshot',
      date: '2026-11-18',
      title: 'SPT: coluna HE Líquida (após Débitos), tooltips em todos os campos e Anexo de Interpretação',
      features: [
        'Renomeada a coluna final da consolidação mensal de "Saldo Total" para "HE Líquida (após Débitos)", deixando explícito o desconto automático do Débito BH dos dias úteis sobre as Horas Extras (1ª etapa: HE 50% − Débito BH = Saldo BH Úteis; 2ª etapa: Saldo BH Úteis + HE 100% = HE Líquida).',
        'Adicionados tooltips detalhados (title) em todos os filtros, botões, cards de KPI, cabeçalhos de tabela e células de dados (modos TSE XT / Digi e SPT Puro, visões Mensal e Diária).',
        'Incluído ao final do relatório (em tela e na impressão/PDF) o "Anexo — Guia de Interpretação, Fórmulas e Regras de Apuração (TSE XT / Digi)" com dicionário de colunas, passo a passo do abatimento de débitos nas Horas Extras e resumo das regras CLT/contratuais.'
      ]
    },
    {
      version: '1.2.15-Snapshot',
      date: '2026-11-17',
      title: 'SPT: quebra de linha na coluna Dias do consolidado impresso',
      features: [
        'Formatada a célula da coluna Dias no consolidado mensal (ex.: 303d com subtítulo 55u + 184ho + 64f + 30dsr em segunda linha) para evitar sobreposição com a coluna Total SPT no PDF.'
      ]
    },
    {
      version: '1.2.14-Snapshot',
      date: '2026-11-17',
      title: 'SPT: tela de logon modernizada no padrão do Meu Espaço',
      features: [
        'Tela de logon do SPT (/spt-consultafrequencia/login) estilizada com o mesmo Design System da tela de logon do Meu Espaço: cabeçalho institucional com logo e selo de versão, cartão Glassmorfismo com glow azul animado, botões empilhados (Login em degradê azul e Recuperar senha secundário), interruptor flutuante do tema e Boot Splash na transição.'
      ]
    },
    {
      version: '1.2.13-Snapshot',
      date: '2026-11-17',
      title: 'SPT: presunção de Home Office (8h) sem batida fictícia e Reposição automática de DSR',
      features: [
        'Novo controle no relatório do SPT: "Presumir Home Office (8h) em dias úteis sem batida + Reposição de DSR (> 6d seguidos)", habilitado por padrão no modo TSE XT / Digi.',
        'Em dias úteis sem marcação na catraca (para colaboradores ativos no mês), contabiliza a jornada ordinária de 08:00 concluída em Home Office sem gerar batidas fictícias, reservando automaticamente a folga de "Reposição de DSR" (CLT art. 67 / OJ 410 TST) quando o colaborador trabalhou no domingo ou superou 6 dias consecutivos.'
      ]
    },
    {
      version: '1.2.12-Snapshot',
      date: '2026-11-17',
      title: 'SPT: cálculo alinhado ao Cartão Ponto (TSE XT / Digi) e modo SPT Puro',
      features: [
        'Novo seletor de Modo no Relatório Consolidado do SPT: "TSE XT / Digi" (padrão, com regras CLT/Digisystem) e "SPT Puro (Bruto)" (apenas batidas e Total SPT sem recálculo).',
        'No modo TSE XT / Digi: jornada ordinária 00:00 em Sábados, Domingos e Feriados (100% em HE 100%, sem gerar Horas a Menos), tolerância CLT de ±10 min/dia nos dias úteis (art. 58 §1º) e separação entre Saldo BH de dias úteis (HE 50% − Débito BH) e HE 100%.'
      ]
    },
    {
      version: '1.2.11-Snapshot',
      date: '2026-11-17',
      title: 'Refinamento visual no SPT: posição do interruptor desligado e combo de Unidade',
      features: [
        'Interruptor flutuante "TSE XT Desligado" reposicionado para o canto inferior direito no SPT, evitando sobrepor os botões "Alterar Senha" e "Sair" do cabeçalho nativo.',
        'Combobox pesquisável de Unidade no SPT ajustada para não herdar borda/sombra duplicada do input global, alinhando altura, raio de borda e opção "Buscar unidades abaixo" aos demais campos.'
      ]
    },
    {
      version: '1.2.10-Snapshot',
      date: '2026-11-17',
      title: 'Popup com chaves habilitadoras independentes e links para cada portal',
      features: [
        'Menu do ícone da extensão (popup) evoluído com a seção "Portais suportados", trazendo chaves habilitadoras independentes para o Meu Espaço TSE e para o SPT — Frequência.',
        'Links diretos no popup para acessar cada portal processado em nova aba, com sincronização imediata do estado Ativo/Desligado entre o popup e o interruptor da página.'
      ]
    },
    {
      version: '1.2.9-Snapshot',
      date: '2026-11-17',
      title: 'Expansão para o SPT — Gestão de Frequência de Prestadores e Relatório Consolidado CLT',
      features: [
        'Suporte ao SPT (https://spt-consultafrequencia.tse.jus.br/spt-consultafrequencia/gestao) com o mesmo Design System Glassmorfismo Tátil do Meu Espaço: topbar, banner de título, interruptor de tema, cartões, tabelas e 5 KPIs CLT no acompanhamento individual.',
        'Seleção de Unidade por digitação/pesquisa instantânea (combobox pesquisável por nome, caminho hierárquico ou código) na tela principal e no relatório.',
        'Botão flutuante (+) com o Relatório Consolidado de Horas por Unidade (SPT · CLT): filtro obrigatório por Unidade e Período (pré-preenchido com o mês anterior ao atual), Contrato opcional, seleção dinâmica de Prestadores e alternância entre Detalhe Mensal (regras CLT: jornada de 8h diárias, mínimo de 1h de almoço, horas excedentes, horas a menos e compensação dentro do mês) e Detalhe Diário (espelho de ponto completo), com exportação CSV e impressão A4.'
      ]
    },
    {
      version: '1.2.8-Snapshot',
      date: '2026-11-13',
      title: 'Nomes consistentes para a compensação de dias curtos',
      features: [
        'Indicadores padronizados como “Compensou dias curtos” e “Compensou dias curtos (FDS)” no espelho e no Reconhecimento Posterior, incluindo CSV e impressão.',
        'Mantidas as explicações de tempo trabalhado e fatores ×1,5/×2, sem alteração dos cálculos.'
      ]
    },
    {
      version: '1.2.7-Snapshot',
      date: '2026-11-13',
      title: 'Alinhamento dos totais e destinos do mês',
      features: [
        'Corrigida a célula vazia nativa que sobrava nos totais após a inclusão das colunas do XT, mantendo a grade do cabeçalho.',
        'Destino do mês distribuído pelas colunas relacionadas, com referências aos totais de Pago e Perdido acima, sem repetir valores.',
        'Origem dos destinos esclarecida: reconstrução por TOTAL/jornada e banco por homologadas do rodapé; HORAS AJUST. e Compl. Jorn. Mínima não são usadas como somas equivalentes.'
      ]
    },
    {
      "version": "1.2.6",
      "date": "2026-11-13",
      "title": "Relatórios personalizados, PDF institucional e preferências persistentes",
      "features": [
        "Reconhecimento Posterior com seleção de um, vários ou todos os servidores, ações de selecionar todos e limpar seleção.",
        "Últimos parâmetros dos relatórios guardados por usuário neste navegador: período, seleção e agrupamento no Reconhecimento; período e filtro no Pagamento; ordenação por servidor nas Horas Perdidas.",
        "PDF do Reconhecimento com visual institucional discreto, resumo compacto, tabelas leves e páginas numeradas, mantendo A4 retrato.",
        "Excedentes da jornada reduzida discriminados; crédito de banco identificado como simulação sujeita ao ato e à autorização aplicáveis. Referências normativas de julho corrigidas.",
        "Botão de ações rápidas com azul institucional sólido e sombra suave, sem relevo metálico nem brilho intenso.",
        "Exportação bloqueada quando os parâmetros escolhidos não correspondem ao resultado salvo ou ainda não há relatório gerado.",
        "Persistência local sem novas permissões, com restauração após navegação e migração do período dos resultados anteriores."
      ]
    },
    {
      "version": "1.2.0",
      "date": "2026-11-12",
      "title": "Relatórios, conciliação de horas e fechamento da série 1.1",
      "features": [
        "Novo Relatório de Reconhecimento Posterior para a equipe: destinos das horas, alternativas de pecúnia ou banco, agrupamentos por servidor ou por mês, CSV e impressão A4 retrato.",
        "Nova Auditoria de Pagamento de Pecúnias: compara o espelho com rubricas e referências dos próprios contracheques, incluindo folhas suplementares e adicional noturno; CSV e impressão.",
        "Auditoria de Horas Perdidas com cinco categorias, motivos por dia e avisos para conferência; mês aberto e regime híbrido tratados separadamente.",
        "Horas não pagas de sábado cobrem dias curtos com ×1,5; domingo e feriado, com ×2, inclusive acima de 10h, antes de contar a sobra como perda.",
        "SALDO ACUM. de controle dia a dia, linha Destino do mês e avisos de divergência; o crédito oficial continua restrito às horas homologadas.",
        "Relatórios sem limite fixo de período, com progresso e previsão de término; resultados anteriores à regra de cobertura pedem recálculo.",
        "Ajuste de ponto de integrantes da equipe pela chefia, com identidade e data preenchidas no modal e validação de permissão.",
        "Destaque e totais de pecúnia e adicional noturno, renderização idempotente e cabeçalho do Espelho fixo durante a rolagem.",
        "Jornada de 7h em turno único, 8h com intervalo e tratamento atual de recesso preservados; dúvidas de fechamento continuam documentadas.",
        "Dados e resultados permanecem no navegador; leituras autenticadas somente nos próprios sistemas do TSE e exportações por ação do usuário."
      ]
    },
    {
      version: '1.0.0',
      date: '2026-09-23',
      title: 'Marco 1.0 — Série 0.7.x consolidada: todo o Meu Espaço modernizado, Boot Splash no login e primeira versão pública na Chrome Web Store',
      features: [
        'Marco 1.0: o TSE XT cobre todo o portal Meu Espaço — as ~30 telas do menu clássico herdam automaticamente o design system (glassmorfismo, tabelas com zebrado e alinhamento numérico, botões semânticos, formulários responsivos), com camadas dedicadas para Espelho de Ponto, Reembolso Farmacêutico e Gestão de Serviço Extraordinário.',
        'Boot Splash no login: tela azul institucional (#0a2540) com glow e o logo oficial cobre a transição nos dois métodos de logon (Matrícula/Senha e Acesso Extranet/SSO) e se dissolve ao revelar a página montada. Só aparece no logon inicial, é ativado no beforeunload (nunca cobre um hCaptcha ainda em verificação), é pré-criado no document_start (o ícone já está carregado quando precisa aparecer) e mantém a mesma legenda entre a página de login e a seguinte (sem "pulo" nem duas splashes). O título aparecia como "XTTSE" por herdar a regra global `span { float: left }` do portal — corrigido.',
        'Correção crítica: a tela de login/captcha podia travar a aba por minutos a 100% de CPU — o observador que remonta a extensão (`checkStaleAndRetry`) reexecutava toda a montagem a cada mutação de DOM do hCaptcha, porque a tela de login nunca tem topbar. A tela de login agora sai cedo, como a TSE XT desligada.',
        'Espelho de Ponto: colunas desalinhadas ao logar pelo "Entrar" (botão de hora extra caindo sobre a coluna Ocorrência) e KPI de Hora Extra zerado — ambos por `.innerText` vazio com a aba em segundo plano. Leituras trocadas por `textContent` em domModernizer, authorizationScan e kpiExtractor.',
        'Command Palette (Ctrl+K): a consulta ao Espelho de Ponto por mês voltou a funcionar.',
        'Reembolso Farmacêutico: busca de medicamento mais esperta — envia a 1ª palavra ao backend e refina localmente por dosagem/apresentação (ex.: "Exodus 15 mg"), preservando texto, foco e cursor após o recarregamento da lista.',
        'Licença MIT; README, Política de Privacidade e descrição da loja revisados para todo o Meu Espaço; aviso de aplicação experimental atualizado.',
        'Chrome Web Store: capturas e blocos promocionais regerados a partir da aplicação real (anonimizados), com ferramentas em tools/loja/ e roteiro de liberação em docs/roteiro-liberacao.md.'
      ]
    },
    {
      version: '0.7.0',
      date: '2026-09-17',
      title: 'Série 0.6.x consolidada — Reembolso Farmacêutico refeito, KPI de Gestão de Serviço Extraordinário e ajustes finos de conformidade',
      features: [
        'Reembolso Farmacêutico (Novo Pedido) reconstruído: formulário em cartão com grid de campos responsivo em vez de tabela de 1 coluna; busca de medicamento com auto-busca (debounced), filtro local por palavras extras e seleção pela linha inteira; bloco de instruções vira acordeão fechado por padrão; Observações em textarea que cresce até o fim do card; ícones (lupa, ajuda, calculadora) ao lado do campo em vez de embaixo; calculadora, antes um popup nativo cru, vira modal no padrão do TSE XT (lógica portada 1:1 pro mundo isolado, sem depender de script externo bloqueado pela CSP); botão "Calcular Desconto" e o ícone da calculadora unificados numa única ação. Resumo do Pedido vira sidebar sticky, mais largo, com layout que se adapta ao espaço que sobra do formulário (sem faixa em branco desperdiçada). Beneficiário reorganizado com rótulo sempre em cima do campo (radios e select), select de Nome do Beneficiário sempre visível (habilitado/desabilitado em vez de some/aparece) e ocupando a linha toda. Quantidade e Valor Total Pago lado a lado, alinhados. Diversas correções de vazamento de regras genéricas de outras telas (hover e zebrado de linha em tabelas "rótulo:valor", padding de célula solta, anel de foco em radios, cabeçalho de tabela) que causavam desalinhamentos, fundos azuis indevidos e textos em caixa alta onde não deveriam.',
        'Reembolso Farmacêutico (listagem e modal de detalhamento): modal mais largo (900px, cabe nomes e timestamps sem quebrar linha), rótulo/valor alinhados como no portal original, fecha corretamente (inclusive navegando "Retornar" quando o detalhe é página própria), mais status ganham selo colorido (aprovado, reprovado, em análise, pago, aguardando homologação/documentação etc.) e uma rede de segurança classifica como "em andamento" qualquer status futuro desconhecido na coluna Situação/Status.',
        'Gestão de Serviço Extraordinário: painel de KPI por servidor (barras de progresso Sábado/Domingo, autorizado vs. realizado, primeiro nome com desambiguação de homônimos), incluindo o mesmo indicador "(+HH:MM) horas que poderiam virar pecúnia" do Espelho de Ponto — buscado em segundo plano a partir do Espelho de cada servidor da unidade. Botão ATUALIZAR de verdade dentro do card de filtro, ícones nativos (inserir/cancelar/excluir/alterar) no traço do design system, título duplicado e filetes/fundos indevidos corrigidos.',
        'Espelho de Ponto / KPI Hora Extra Pecúnia: indicador "(+HH:MM)" de excedente que só aparece ao atingir 100% do autorizado (evita alarme falso), respeitando o teto legal diário de horas pagáveis em pecúnia (2h dia útil / 10h fim de semana e feriado — Res. 22.901/2008 art. 4º); corrige contagem duplicada de autorização quando o SAEX atribui números distintos ao mesmo período; modal de Autorização de Hora Extra (antes popup nativo) reconstruído no padrão do TSE XT.',
        'Robustez e consistência: telas de login/sessão-encerrada sem formatação corrigidas (Login_encerrarSessaoMsgPersonalizada e redirecionamentos com URL de Espelho de Ponto na query string); corrigida lupa duplicada ao lado do ícone de relógio de Hora Extra; cores semânticas e raio de pílula (antes hex/px soltos em vários pontos) passam a referenciar os tokens já existentes do design system; script de depuração do Chrome não corrompe mais o perfil de extensões.'
      ]
    },
    {
      version: '0.6.0',
      date: '2026-09-11',
      title: 'Série 0.6.x consolidada — arquitetura CSS genérica chega a todas as telas do Meu Espaço',
      features: [
        'Rollout do design system para além do Espelho de Ponto: as ~30 telas do menu clássico do Meu Espaço passaram a herdar automaticamente topbar, menu de serviços, título de página, tabelas, formulários e botões modernizados — sem precisar de um perfil dedicado por tela (Fases 1 a 7 do roadmap de arquitetura visual, concluído). Cobre título de página genérico, modernizador genérico de tabela (com colunas de nome alinhadas à esquerda), reconhecimento de botão de ação por texto (CONSULTAR/PESQUISAR/SALVAR/CONFIRMAR/GRAVAR/ENVIAR/NOVO) e agrupamento de campo + rótulo + contador de caracteres.',
        'Espelho de Ponto: cabeçalho da tabela no mesmo padrão das demais telas (com tinta condicional pra não se fundir com a 1ª linha), "Totais:" alinhado à direita, espaçadores do resumo mais finos, fim do "buraco" branco nas últimas linhas; colunas SALDO ACUM. e HORAS EXCED. centralizadas e com tons de verde/vermelho translúcidos que preservam o zebrado e o realce de fim de semana/feriado por baixo (hover aprofunda a cor em vez de apagá-la); filtro de pesquisa alinhado à largura da tabela e botão CONSULTAR alinhado com os demais campos.',
        'Menu de Serviços (drawer): ícones de categoria trocados de emoji para o mesmo estilo de traço (SVG) do design system, lupa do campo de busca sem sobrepor o placeholder, autorrolagem suave até revelar a categoria aberta por inteiro, e nova preferência no popup da extensão pra escolher entre abrir só com o mouse em cima ou por clique.',
        'Varredura do subsistema SAEX (Devolução, Gestão de Serviço Extraordinário, Realizar Horas, Homologar, Trabalho Híbrido, Liberação Médica): botões de ação, combos e rótulos de filtro formatados e alinhados, tabelas que formatam mesmo vazias, ícones nativos (rostinho, +/-) trocados pelos do design system, calendários órfãos e botão duplicado corrigidos, checkboxes de periodicidade organizados dentro do card.',
        'Modais e diálogos: detalhamento de linha de tabela passou a abrir num modal central com desfoque de fundo (sem "piscar" o formato nativo antes de mover); diálogo nativo de mensagem (#mensagem) mais compacto, fecha corretamente ao clicar em FECHAR e não aparece mais vazio em toda página autenticada; botão CONFIRMAR fantasma do diálogo de sessão encerrada removido.',
        'Tela de login modernizada (glassmorfismo, glow, logos harmonizadas), com garantia explícita de que nenhuma tela muda visualmente com o TSE XT desligado.',
        'Robustez: correção de crash silencioso em telas com campo de formulário chamado "id", ajustes de breadcrumb por sobreposição de palavras, e recuperação total do código-fonte após perda do disco de trabalho em 10/09 — JavaScript extraído byte-a-byte da memória do Chrome ao vivo (CDP) e CSS reconstruído a partir do histórico de desenvolvimento, com os 50 testes automatizados voltando a passar.'
      ]
    },
    {
      version: '0.5.0',
      date: '2026-09-04',
      title: 'Série 0.4.x e 0.5.x consolidada — Auditoria de Horas Perdidas e novo painel de KPIs',
      features: [
        'Auditoria de Horas Perdidas: novo modal que varre o Espelho de Ponto desde 2009 e quantifica as horas adicionais que não viraram pecúnia nem banco de horas, em quatro categorias (Não Homologadas, excedente de dia útil absorvido, descarte de fim de semana/feriado e crédito aquém da fórmula) — cada categoria explicada em linguagem clara, com link para a norma, marca "valor exato" vs "estimativa", gráfico de barras cronológico (nas cores institucionais do TSE XT), ordenação por coluna e clique na linha para abrir o mês. Meses de regime híbrido/teletrabalho não contam como perda (a norma suprime o serviço extraordinário nesse regime). Resultado persistido por matrícula, com atualização incremental (Full Update refaz tudo).',
        'Painel de KPIs reorganizado para planejamento do mês, em 5 fases: Saída de Hoje (funde a previsão diária com "sair X mais cedo/compensar +X" pra zerar o mês), Saldo do Mês (número único devedor/credor, líquido de pecúnia, com mini-planejador "planejar ›" — quanto fazer por dia útil para zerar), Banco de Horas (saldo atual + o que o mês tende a adicionar ou consumir), Hora Extra em Pecúnia (Semana/Sábado +50% e Domingo/Feriado +100%, com fração feito/autorizado e barra) e Meta do Mês (jornada ordinária). A hora extra autorizada é lida direto do SAEX (backend do ícone de relógio de cada dia, deduplicado e classificado por bloco) — sem digitação manual.',
        'Conformidade normativa (R3–R6): jornada diária automática 7h (turno único) / 8h (com 2ª entrada) / 5h (recesso de janeiro e julho de ano não eleitoral); reconhecimento do mês com hora extra autorizada (Portaria 380/2026 art. 13 — consumo do banco vedado, aquisição preservada); selos de teto legal ("> 2h" dia útil / "> 10h" fim de semana, art. 4º) na tabela; e no dia corrente (antes de a coluna oficial "HORAS EXCED." rodar à noite) o saldo é projetado a partir do TOTAL, com selo "TSE XT" na cor institucional.',
        'Identidade visual: paleta de alerta em amarelo e erro em rosa (substituindo âmbar/vermelho) propagada por toda a interface; preferências de aparência (preenchimento Clássico/Gradiente, destaque Suave/Glow azul) movidas para a janela da extensão; glow azul animado nos KPIs em destaque e em qualquer componente com foco/seleção (respeitando prefers-reduced-motion); carregamento sem flash do layout nativo (página só é revelada após a modernização completa).',
        'Robustez: corrigidas corridas de carregamento em aba de segundo plano (leituras via innerText retornavam em branco e contaminavam o cache) que deixavam a tabela pela metade, o saldo acumulado zerado ou o autorizado do SAEX sem aparecer — todas as leituras críticas passaram a textContent, com revalidação ao voltar o foco/visibilidade da aba.',
        'Revisões de produto: o selo diário "sem autorização" foi removido (o excedente sem SAEX vinculado ainda pode virar banco por homologação ativa da chefia — não é perda garantida; quem responde isso com precisão é a Auditoria); e o editor manual de hora extra autorizada foi removido em favor da leitura exclusiva do SAEX, já que não existe opção do servidor definir a própria meta.'
      ]
    },
    {
      version: '0.3.0',
      date: '2026-09-01',
      title: 'Série 0.3.x consolidada',
      features: [
        'Cálculo de saldo unificado: multiplicadores de fim de semana e feriado (+50% sábado, +100% domingo/feriado) e módulo balanceCalc.js como fonte única compartilhada entre a coluna SALDO ACUM. e o card de KPI.',
        'Suporte a meses fechados/homologados: a coluna nativa h10 passa de HORAS EXCED. para HORAS AJUST.; o saldo do dia útil passa a ser TOTAL menos a jornada esperada (7h/8h), com guarda de dispensa (licença, férias, viagem, abono integral).',
        'Coluna auxiliar HORAS EXCED. injetada em meses fechados, com a mesma formatação de cor da coluna SALDO ACUM. (verde/vermelho/neutro).',
        'Card Horas Extras soma a pecúnia (horas a pagar) por tipo de dia; o card Saída Expediente só exibe o tempo restante quando o mês visualizado contém o dia atual.',
        'Ajuste de ponto inline via modal, integrado às actions Struts para inclusão e exclusão de marcações, disponível apenas quando se visualiza o ponto de outra pessoa (visão de chefia).',
        'Suporte à tela Alteração de Ponto (EspelhoPontoDiaAction), menu drawer com expansão por hover, calendário glassmorphic e modernização dos ícones de hora extra autorizada.',
        'Robustez de carregamento: execução em document_start, montagem atômica do topo em um único requestAnimationFrame, supressão do FOUC e blindagem de endpoints Struts.',
        'Refinamento visual: data atual glassmorphic, chips de ocorrência, desfoque suave de modais, pílula de referência, espaçamentos verticais padronizados em 16px e correção da lupa do campo de busca.',
        'Aviso de aplicação experimental exibido no primeiro carregamento e a cada atualização de versão.'
      ]
    }
  ];

  function openChangelogModal() {
    let overlay = document.getElementById('je-version-modal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'je-version-modal';
      overlay.className = 'je-modal-overlay';

      const changelogHtml = CHANGELOG.map((item) => `
        <div style="margin-bottom: 20px; border-bottom: 1px solid rgba(226, 232, 240, 0.7); padding-bottom: 16px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="background: linear-gradient(135deg, #0056b3, #0077ff); color: #fff; font-weight: 800; font-size: 12px; padding: 3px 9px; border-radius: var(--je-radius-full, 999px);">v${item.version}</span>
              <strong style="font-size: 14px; color: #0a2540;">${item.title}</strong>
            </div>
            <span style="font-size: 11.5px; color: #64748b;">${item.date}</span>
          </div>
          <ul style="margin: 6px 0 0 18px; padding: 0; color: #334155; font-size: 13px; line-height: 1.6;">
            ${item.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      `).join('');

      overlay.innerHTML = `
        <div class="je-modal-content" style="max-width: 540px; padding: 0;">
          <div style="padding: 16px 20px; border-bottom: 1px solid rgba(226, 232, 240, 0.8); display: flex; justify-content: space-between; align-items: center; background: rgba(248, 250, 252, 0.8);">
            <div style="display: flex; align-items: center; gap: 8px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0077ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <h3 style="margin:0; font-size: 15px; font-weight: 700; color: #0a2540;">Histórico de Versões - TSE XT</h3>
            </div>
            <button id="je-version-modal-close" style="background: transparent !important; border: none !important; color: #64748b !important; font-size: 18px; cursor: pointer; padding: 4px 8px; box-shadow: none !important; height: auto !important;">✕</button>
          </div>
          <div style="padding: 20px; max-height: 420px; overflow-y: auto;">
            ${changelogHtml}
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
      });

      overlay.querySelector('#je-version-modal-close').addEventListener('click', () => {
        overlay.classList.remove('active');
      });
    }

    overlay.classList.add('active');
  }

  // ---------------------------------------------------------------------------
  // Aviso de aplicação experimental — exibido no 1º carregamento e a cada
  // atualização de versão (guarda a última versão reconhecida em chrome.storage).
  // ---------------------------------------------------------------------------
  const DISCLAIMER_ACK_KEY = 'je_xt_disclaimer_ack_version';
  let disclaimerChecked = false;

  function showDisclaimerModal() {
    let overlay = document.getElementById('je-disclaimer-modal');
    if (overlay) {
      overlay.classList.add('active');
      return;
    }

    overlay = document.createElement('div');
    overlay.id = 'je-disclaimer-modal';
    overlay.className = 'je-modal-overlay';
    overlay.innerHTML = `
      <div class="je-modal-content" style="max-width: 460px; padding: 0;">
        <div style="padding: 16px 20px; border-bottom: 1px solid rgba(226, 232, 240, 0.8); display: flex; align-items: center; gap: 8px; background: rgba(248, 250, 252, 0.85);">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <h3 style="margin: 0; font-size: 15px; font-weight: 700; color: #0a2540;">TSE XT — Aplicação Experimental</h3>
        </div>
        <div style="padding: 20px; font-size: 13.5px; line-height: 1.65; color: #334155;">
          <p style="margin: 0 0 12px;">O <strong>TSE XT</strong> é uma aplicação <strong>experimental</strong>, com o único objetivo de melhorar a experiência do usuário no portal <strong>Meu Espaço</strong> (controle de ponto, Reembolso Farmacêutico, Gestão de Serviço Extraordinário e demais serviços).</p>
          <p style="margin: 0 0 12px;">Pode conter erros.</p>
          <p style="margin: 0;"><strong>Não representa nenhuma garantia</strong> de aquisição de bancos de horas, pecúnias ou outros direitos relativos ao cumprimento da jornada de trabalho.</p>
        </div>
        <div style="padding: 14px 20px 18px; display: flex; justify-content: flex-end;">
          <button id="je-disclaimer-ok" style="background: linear-gradient(135deg, #0056b3, #0077ff) !important; color: #fff !important; border: none !important; font-weight: 700; font-size: 13px; padding: 8px 20px; border-radius: 8px; cursor: pointer; box-shadow: none !important; height: auto !important;">Entendi</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const acknowledge = () => {
      overlay.classList.remove('active');
      try {
        chrome.storage?.local?.set({ [DISCLAIMER_ACK_KEY]: CURRENT_VERSION });
      } catch (e) {}
    };

    overlay.querySelector('#je-disclaimer-ok').addEventListener('click', acknowledge);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) acknowledge();
    });

    requestAnimationFrame(() => overlay.classList.add('active'));
  }

  function maybeShowDisclaimer() {
    if (disclaimerChecked || !document.body) return;
    disclaimerChecked = true;
    try {
      chrome.storage.local.get({ [DISCLAIMER_ACK_KEY]: null }, (items) => {
        if (!items || items[DISCLAIMER_ACK_KEY] !== CURRENT_VERSION) {
          showDisclaimerModal();
        }
      });
    } catch (e) {
      showDisclaimerModal();
    }
  }

  return {
    getVersion: () => CURRENT_VERSION,
    getChangelog: () => CHANGELOG,
    openChangelogModal,
    maybeShowDisclaimer
  };
})();
