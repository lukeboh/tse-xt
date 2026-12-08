# TSE XT — Extensão de Usabilidade & Modernização Visual para o Meu Espaço do TSE

**Versão estável: 1.3.0 — 19/11/2026.** [Novidades](CHANGELOG.md) · [Materiais de liberação](docs/release-1.3.0.md)

Uma extensão Manifest V3 para navegadores Chromium (Google Chrome, Microsoft Edge, Brave) projetada para transformar e modernizar a interface e usabilidade do portal **Meu Espaço** (`meuespaco.tse.jus.br/portalservidor2`), do **SPT — Consulta de Frequência** (`spt-consultafrequencia.tse.jus.br/spt-consultafrequencia`) e das páginas de autenticação do **SSO TSE / Odin** (`sso.tse.jus.br/realms/*`), do **Tribunal Superior Eleitoral (TSE)**.

> ⚠️ **Aplicação experimental.** O TSE XT tem o único objetivo de melhorar a experiência do usuário nos portais Meu Espaço e SPT — Gestão de Frequência (controle de ponto, Reembolso Farmacêutico, Gestão de Serviço Extraordinário, fiscalização contratual de frequência e demais serviços). Pode conter erros e **não representa nenhuma garantia** de aquisição de bancos de horas, pecúnias ou outros direitos relativos ao cumprimento da jornada de trabalho. Um aviso com esse teor é exibido no primeiro uso e a cada atualização de versão.

---

## 🧭 Escopo — arquitetura em duas camadas

1. **Camada genérica** (automática, sem código dedicado por tela): topbar, drawer de serviços, título de página, tabelas, formulários, botões e ícones de ação de **todas as ~30 telas do menu clássico** do Meu Espaço herdam o mesmo Design System (glassmorfismo, tabelas com cabeçalho e zebrado padronizados, botões reconhecidos por texto/semântica, campos com rótulo e contador de caracteres) sem precisar de um perfil de página específico.
2. **Camada dedicada** (perfis de página com lógica de negócio própria) para as telas onde a extensão vai além de estilo:
   - **Espelho de Ponto** (`EspelhoPontoMesAction`/`EspelhoPontoDiaAction`): cálculo de saldo, dashboard de KPIs, Auditoria de Horas Perdidas, Reconhecimento Posterior da equipe, Auditoria de Pagamento de Pecúnias e ajuste de ponto inline.
   - **Reembolso Farmacêutico** (`ReembolsoFarmaceuticoAction`): formulário de novo pedido reconstruído, busca de medicamento, calculadora de desconto, badges de status.
   - **Gestão de Serviço Extraordinário** (`HoraExtraGestao`): painel de KPI por servidor com o mesmo indicador de excedente/pecúnia do Espelho de Ponto.
   - **SPT — Gestão de Frequência de Prestadores** (`spt-consultafrequencia`): tela de logon e gestão modernizadas, combobox pesquisável de Unidades, 5 KPIs CLT no acompanhamento individual e Relatório Consolidado de Horas por Unidade (modos `TSE XT / Digi` e `SPT Puro`, com Anexo de Interpretação, exportação CSV e impressão A4 paisagem). Os dados de prestadores (nome, CPF, contrato, batidas e horas) são processados exclusivamente no navegador, com expiração automática do relatório salvo em `chrome.storage.local` após 7 dias e botão "Apagar relatório salvo".
   - **SSO TSE — Login (Keycloak / Odin)** (`sso.tse.jus.br/realms/*` e ambientes internos): correção de layout responsivo para manter o formulário de usuário e senha sempre centralizado em qualquer largura de janela, aplicação do Glow azul tradicional do TSE XT em `div.box-form` e interruptor `ON / OFF` independente com transição FLIP animada em tempo real (sem recarregar a página e sem pulos).

---

## ✨ Principais Recursos

### Design System, Boot Splash e arquitetura genérica
- **Boot Splash Instantâneo (80ms)**: tela de carregamento elegante em azul profundo institucional (`#0a2540`) com glow radial expansivo e o logo oficial em alta resolução (`icons/base.png`). Elimina o clarão branco (anti-FOUC) e cobre com fluidez a transição nos dois métodos de logon (Matrícula/Senha e "Acesso Extranet" via Keycloak/RH-SSO), dissolvendo-se suavemente ao revelar a página montada.
- **Glassmorfismo Tátil**: acrílico fosco translúcido (`backdrop-filter: blur(20px)`), relevo tátil e halo de foco luminoso azul institucional (*TSE Blue*), em layout widescreen fluido.
- **Modernização automática das ~30 telas do menu clássico**: título de página com breadcrumb contextual, tabelas com zebrado e alinhamento numérico à direita, reconhecimento semântico de botão de ação por texto (CONSULTAR/PESQUISAR/SALVAR/CONFIRMAR/GRAVAR/ENVIAR/NOVO), ícones nativos trocados pelo traço do design system.
- **Navegação em Drawer Lateral (Alt + M)**: menu retrátil com busca rápida e dezenas de serviços organizados em categorias com ícones visuais e badges de permissão.
- **Command Palette Global (Ctrl + K)**: pesquisa instantânea por atalhos, módulos e páginas internas.
- **Interruptor ON / OFF Independente**: botão flutuante persistente para alternar a qualquer momento entre o visual moderno XT e o layout clássico original, para conferência.
- **Modais e diálogos**: detalhamento de linha de tabela e diálogos nativos (calculadora, autorização de hora extra, mensagens do sistema) migrados para o mesmo padrão de modal do TSE XT, no lugar de popups nativos sem estilo.

### Espelho de Ponto
- **Dashboard com 5 KPIs**: Saída de Hoje, Saldo do Mês, Banco de Horas, Hora Extra em Pecúnia (Semana/Sábado +50% e Domingo/Feriado +100%, com fração feito/autorizado lida direto do SAEX e indicador do excedente que poderia virar pecúnia com mais autorização) e Meta do Mês.
- **Destaque Visual de Horas Extras em Pecúnia**: badges coloridos nas células do espelho identificando horas pagáveis em folha (+50% em dias úteis/sábados e +100% em domingos/feriados), com totalizador mensal dedicado na linha de totais da tabela.
- **Colunas analíticas na tabela**: `SALDO ACUM.` (saldo excedente dia a dia) e `HORAS EXCED.` (meses fechados), com coloração verde/vermelho/neutro e badges de teto legal (`> 2h`/`> 10h`, art. 4º).
- **Auditoria de Horas Perdidas**: varre o Espelho desde 2009 e quantifica, em cinco categorias, as horas que não viraram pecúnia, banco nem cobertura de dias curtos. O fim de semana não pago cobre a falta restante com ×1,5/×2 antes da perda.
- **Relatório de Reconhecimento Posterior** (chefia): selecione um, vários ou todos os servidores da equipe. Compara as horas feitas além da jornada com as pagas e discrimina as horas sem destino. Pecúnia (50% / 100%) e crédito de banco são simulações para instruir o pedido, sujeitas às normas e autorizações, com ressalvas específicas da jornada reduzida. Tem CSV e impressão A4 retrato.
- **Auditoria de Pagamento de Pecúnias**: confere se as horas de pecúnia do espelho de cada mês aparecem nos seus contracheques, por faixa (dia útil, sábado, domingo/feriado). Aponta mês pago a menor, não localizado ou pago a maior, para você conferir e, se for o caso, pedir a revisão. Tem CSV e versão para impressão.
- **Ajuste de Ponto Inline** (incluindo **visão de chefia para servidores subordinados**) e **modal de Autorização de Hora Extra**: incluir/excluir marcações diretamente pela tabela e ver o detalhe de autorização do dia sem sair da tela, via actions oficiais do Struts.
- **Auto-Consulta Instantânea** e **exportação** completa para Excel/CSV.

### Reembolso Farmacêutico
- **Formulário de Novo Pedido reconstruído** em cartão com grid de campos responsivo e instruções em acordeão recolhível.
- **Busca inteligente e mais esperta de medicamentos**: auto-busca automática enquanto digita (debounced em 800ms, sem exigir clique na lupa), com arquitetura híbrida que envia a 1ª palavra ao backend Struts e refina localmente e instantaneamente em memória termos compostos por dosagem, apresentação e laudo (ex.: pesquisar *"Exodus 15 mg"* traz a dosagem exata sem retornar vazio).
- **Digitação contínua**: preserva o texto digitado, cursor e foco mesmo após a recarga da lista de apresentações pelo Struts, além de permitir seleção da apresentação com 1 clique em qualquer parte da linha.
- **Calculadora de desconto** (antes um popup nativo sem estilo) e modal de detalhamento de pedido no padrão do TSE XT.
- **Resumo do Pedido em sidebar sticky** que se adapta à largura do formulário; badges de status coloridos na listagem (inclusive fallback para status futuros ainda não catalogados).

### Gestão de Serviço Extraordinário
- Painel de KPI por servidor autorizado no período, com barras de progresso Sábado/Domingo (autorizado × realizado), desambiguação inteligente de homônimos e o mesmo indicador "horas que poderiam virar pecúnia" do Espelho de Ponto, apurado em segundo plano respeitando os limites normativos (Res. 22.901/2008).

---

## Novidades da versão 1.3

- **SPT — Gestão de Frequência de Prestadores (`spt-consultafrequencia`)**: tela de logon modernizada, combobox pesquisável de Unidades, 5 KPIs CLT no espelho individual e **Relatório Consolidado de Horas por Unidade** nos modos **TSE XT / Digi** (fiscalização CLT) e **SPT Puro** (dados brutos).
- **Perfis de jornada por contrato e regras configuráveis**: `8h Seg–Sex (40h)`, `6h Seg–Sex (30h)`, `8h48 Seg–Sex (44h)`, `44h com sábado (8h+4h)` e `12x36`, opção de tolerância de 5 min por marcação (CLT art. 58 §1º), Home Office presumido desligado por padrão, desconto configurável de 1h em Sáb/Dom/Fer (>6h) e feriados civis/DF editáveis (com Sexta-feira Santa e 30/11).
- **Alertas normativos informativos (sem alterar totais)**: trabalho em domingo / >6 dias consecutivos (CLT art. 67; OJ 410 TST), intervalo de 15 min (art. 71 §1º), descanso interjornada < 11h (art. 66) e adicional noturno 22h–5h com hora reduzida 52m30s (art. 73).
- **Exportação e impressão aprimoradas**: CSV completo, Anexo de Interpretação listando todas as opções ativas e PDF A4 paisagem agrupado por prestador.
- **Popup multi-portal e isolamento CSS/JS**: interruptores independentes para Meu Espaço e SPT, proteção contra reload durante geração de relatórios e casca compartilhada (`xt-shell.css` + `xtToggle.js`) sem interferir nos estilos nativos do Bootstrap do SPT.

## Novidades da versão 1.2

- Reconhecimento Posterior da equipe: CSV e impressão A4 retrato, por servidor ou por mês, com visual institucional discreto, resumo das horas, tabelas leves e páginas numeradas.
- Os relatórios do botão “+” lembram os últimos parâmetros por usuário neste navegador: período, servidores e agrupamento no Reconhecimento Posterior; período e filtro na Auditoria de Pagamento; ordenação por servidor na Auditoria de Horas Perdidas. Não é necessário gerar o relatório para salvar as escolhas.
- Auditoria de Pagamento de Pecúnias: espelho × contracheques e folhas suplementares.
- Cobertura de dias curtos pelo fim de semana não pago com ×1,5/×2, inclusive acima de 10h, antes da perda.
- Cinco categorias de perda, motivos por dia, Destino do mês e controle separado do crédito oficial no banco.
- No desenvolvimento 1.2.7-Snapshot, Destino do mês acompanha as colunas do espelho, indica a origem das compensações e referencia os totais de pago/perdido sem duplicá-los.
- Relatórios com período livre e previsão de término, ajuste de ponto de subordinados, destaque de pecúnia e cabeçalho fixo.

## 🚀 Como Instalar no Google Chrome

1. Abra o Chrome e acesse `chrome://extensions/`.
2. Ative o **Modo do desenvolvedor** no canto superior direito.
3. Clique em **Carregar sem compactação** (*Load unpacked*).
4. Selecione a pasta deste projeto (`tse-xt`).
5. Acesse o [Meu Espaço](https://meuespaco.tse.jus.br/portalservidor2/) e aproveite — a modernização se aplica a qualquer tela do portal, não só ao Espelho de Ponto.

---

## 📸 Capturas de Tela — versão 1.2.0

Cinco capturas atuais da aplicação real, com nomes e matrículas anonimizados e valores individuais em reais ocultados. São as imagens selecionadas para a loja.

| Espelho de Ponto | Auditoria de Horas Perdidas |
| :---: | :---: |
| ![Espelho e cinco KPIs](docs/tela-exemplo.png) | ![Cinco categorias de perda](docs/tela-auditoria-horas-perdidas.png) |

| Reconhecimento Posterior | Auditoria de Pagamento |
| :---: | :---: |
| ![Reconhecimento da equipe](docs/tela-reconhecimento-posterior.png) | ![Espelho e contracheques](docs/tela-auditoria-pagamento.png) |

![Gestão de Serviço Extraordinário](docs/tela-gestao-he.png)

### Blocos Promocionais da Loja

- **Bloco Promocional de Letreiro (1400x560)**:
  ![Letreiro Promocional](docs/promo-letreiro-1400x560.png)
- **Bloco Promocional Pequeno (440x280)**:
  <img src="docs/promo-pequeno-440x280.png" width="440" height="280" alt="Bloco Promocional Pequeno">

---

## 🗺️ Roadmap

Todo o planejamento de evolução do TSE XT está unificado e detalhado em **[docs/roadmap.md](docs/roadmap.md)**, estruturado em 4 trilhas principais:
- **Trilha C (Conformidade)**: Ajustes de cálculo, três estados de banco de horas, tetos legais e desconsideração de horas não homologadas.
- **Trilha U (Usabilidade & UX)**: Persistência (*sticky*) de KPIs/cabeçalhos na rolagem, modo conferência lado a lado e melhorias de exportação/impressão.
- **Trilha M (Novos Módulos)**: Extrato inteligente com gestão de validade de BH e assistente de férias/afastamentos.
- **Trilha T (Técnica & Testes)**: Refatoração do core matemático e expansão dos testes unitários com meses históricos.

O histórico detalhado das versões anteriores e das fases visuais já concluídas (F1 a F7) pode ser consultado no changelog da extensão e no arquivo [roadmap-arquitetura-visual.md](docs/roadmap-arquitetura-visual.md).

---

## 🔒 Privacidade, Segurança e Especificações

- **[Política de Privacidade](PRIVACY.md)**: Declaração de não coleta de dados, processamento 100% local (*client-side*) e conformidade com o Manifest V3.
- **[Especificação de Negócio & Regras de Cálculo](docs/especificacao-negocio.md)**: Detalhamento completo das fórmulas matemáticas do Espelho de Ponto, desconsideração de pecúnia, regime híbrido e regras de jornada (7h/8h).
- **[Roteiro de Liberação](docs/roteiro-liberacao.md)**: passo a passo para publicar uma versão na Chrome Web Store (versão, testes, capturas anonimizadas, blocos promocionais, integração preservando histórico, tag e envio).
- **[Automação da Chrome Web Store](docs/automacao-chrome-web-store.md)**: workflow manual por tag estável, OIDC sem chave permanente e operações separadas de status, upload e submissão para revisão.
- **[Licença](LICENSE)**: MIT.
