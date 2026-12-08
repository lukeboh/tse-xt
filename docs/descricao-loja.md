# Chrome Web Store — TSE XT

> Fonte de verdade de tudo que é preenchido no Developer Dashboard. Atualizar aqui a cada liberação (ver [roteiro-liberacao.md](roteiro-liberacao.md)) e copiar para a loja.
> Versão de referência: **1.3.0** (19/11/2026)

---

## 1. Descrição (aba "Página na loja" → Descrição)

Copiar o bloco abaixo inteiro. O campo da loja é texto puro (sem Markdown) e aceita até 16.000 caracteres.

```text
✨ TSE XT — Usabilidade Moderna para o Meu Espaço e o SPT do TSE (Versão 1.3.0)

O TSE XT é uma extensão de produtividade desenvolvida para modernizar a interface visual e a usabilidade dos portais Meu Espaço e SPT — Consulta de Frequência do Tribunal Superior Eleitoral (TSE) — desde as telas de frequência (Espelho de Ponto Mensal e Alteração de Ponto), dezenas de telas do menu clássico, Reembolso Farmacêutico e Gestão de Serviço Extraordinário até o módulo dedicado de fiscalização de frequência de prestadores no SPT.

Com design em Glassmorfismo Tátil, o TSE XT elimina telas em branco, calcula previsões de jornada em tempo real, audita saldos dia a dia e automatiza formulários complexos com total privacidade (100% no seu navegador).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌟 PRINCIPAIS FUNCIONALIDADES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 1. BOOT SPLASH INSTANTÂNEO & TRANSIÇÃO SUAVE DE LOGIN
• Carregamento cinematográfico em azul institucional (#0a2540) com glow radiante e o logo oficial em alta definição.
• Transição sem clarão: assim que o login realmente começa (credenciais enviadas ou "Acesso Extranet" via Keycloak/RH-SSO), o splash cobre a troca de páginas, eliminando o clarão branco e as telas intermediárias sem estilo — e nunca cobre uma verificação de captcha ainda em andamento.
• Dissolução suave (reveal): ao concluir a montagem dos componentes, o splash se dissolve suavemente (desfoque de 14px e leve zoom), revelando a página pronta para o trabalho.

🏢 2. MODERNIZAÇÃO AUTOMÁTICA DE TODO O MEU ESPAÇO
• Dezenas de telas do menu clássico (Assentamentos Funcionais, Carteira Funcional, Banco de Horas, Contracheque, Férias e muitas outras) ganham automaticamente o mesmo visual moderno: título dinâmico com breadcrumb temático, tabelas com zebrado inteligente, colunas numéricas alinhadas à direita e botões de ação semânticos (CONSULTAR, PESQUISAR, SALVAR, ENVIAR, NOVO).
• Ícones nativos pixelados são substituídos pelo mesmo traço elegante de linha do design system em qualquer tela onde aparecem.

📊 3. PAINEL DE 5 KPIS PARA PLANEJAR O MÊS (ESPELHO DE PONTO)
Tenha clareza instantânea sobre sua jornada de trabalho, sem precisar fazer contas manuais:
• ⏱️ Saída de Hoje: Previsão exata do horário de término da jornada diária (7h em turno único, 8h com intervalo de almoço, 5h no recesso), com o horário para zerar o saldo do mês saindo hoje.
• 💰 Saldo do Mês: Um número único, devedor ou credor, líquido de pecúnia e já com a projeção de hoje — com mini-planejador "planejar ›": quanto fazer por dia útil para zerar o mês, ou o fechamento projetado para um esforço diário informado.
• 🏦 Banco de Horas: Saldo homologado institucional, mais o que o mês tende a adicionar (horas homologáveis) ou consumir do banco — com aviso automático nos regimes de trabalho híbrido, hora extra autorizada (consumo vedado, art. 13 da Portaria 380/2026) e recesso.
• ⚡ Hora Extra (Pecúnia): Executado × Autorizado direto do SAEX, sem digitar nada, separado em "Semana/Sábado (+50%)" e "Domingo/Feriado (+100%)", com barra de progresso, teto legal de 60h/mês e indicador do excedente que poderia virar pecúnia caso a autorização fosse maior.
• 🎯 Meta do Mês: Acompanhamento em tempo real da jornada ordinária do mês com barra de progresso visual (gradiente esmeralda ao superar 100%).

🔎 4. AUDITORIA DE HORAS PERDIDAS (ESPELHO DE PONTO)
• Varre o Espelho de Ponto desde 2009 e quantifica, mês a mês, as horas trabalhadas que nunca viraram pecúnia nem banco de horas — que também não compensaram dias curtos — separadas em cinco categorias explicadas em linguagem clara, cada uma com a origem do número e o artigo da norma que a fundamenta.
• Gráfico cronológico das perdas por ano, tabela ordenável por qualquer coluna e clique na linha para abrir o mês correspondente.
• Resultado persistido por matrícula: reabre com a última varredura e atualiza só o que mudou (ou refaça tudo com Full Update).
• Meses de trabalho híbrido/teletrabalho não entram como perda — a norma suprime o serviço extraordinário nesse regime, então o excedente é estrutural, não um direito perdido.

• Antes de contar a perda, horas não pagas de sábado cobrem faltas úteis com ×1,5; domingos e feriados, com ×2, inclusive acima de 10h. Só a sobra entra como perda.
• Progresso com previsão de término. Resultados anteriores à regra de cobertura pedem Full Update.

📈 5. COLUNAS ANALÍTICAS NA TABELA DE FREQUÊNCIA (ESPELHO DE PONTO)
• SALDO ACUM.: acompanhe a evolução dia a dia do seu saldo diretamente na tabela, com badges de acréscimo +50% (sábado) e +100% (domingo/feriado) e coloração imediata (verde para crédito, rosa para débito, neutro para zero).
• HORAS EXCED. (meses fechados): quando o mês é homologado e a coluna nativa passa a se chamar "HORAS AJUST.", o TSE XT injeta uma coluna própria com o saldo líquido real de cada dia (total trabalhado − jornada esperada), mantendo a leitura consistente com os meses abertos.
• Destino do mês: excedente, compensação entre dias úteis, cobertura pelo fim de semana, pago, banco, perdido e débito oficial; divergências ficam sinalizadas para conferência. O controle diário não é um novo crédito no banco.
• Cabeçalho fixo durante a rolagem para facilitar a leitura dos meses extensos.
• Dia corrente: antes de a coluna oficial "HORAS EXCED." ser processada à noite, o TSE XT já projeta o saldo do dia a partir do total trabalhado, com selo próprio.
• Destaque visual de horas extras em pecúnia: células com valores a serem pagos em folha ganham badges destacados (+50% em dias úteis/sábados e +100% em domingos/feriados), com totalizador mensal exclusivo na linha de totais.
• Cálculo rigoroso que desconsidera valores já pagos em Pecúnia, garantindo que horas indenizadas não distorçam o saldo a compensar.
• Detecção automática de regime e de jornada (7h/8h/5h no recesso), com selos de teto legal de hora extra por dia (art. 4º) diretamente na tabela.

📝 6. AJUSTE DE PONTO DE SUBORDINADOS PARA CHEFIAS (ESPELHO DE PONTO)
• Botões rápidos ⚡ Ajustar Ponto nas linhas da tabela do espelho ao consultar integrantes da equipe (visão de chefia), abrindo o formulário modal integrado já preenchido com a matrícula do subordinado e a data selecionada.
• Detalhe de cada autorização de hora extra do dia num modal integrado com cartões organizados por autorização.

💊 7. REEMBOLSO FARMACÊUTICO RECONSTRUÍDO
• Formulário de Novo Pedido reconstruído em cartão com grid de campos responsivo e instruções em acordeão recolhível.
• Busca inteligente e mais esperta de medicamentos: auto-busca enquanto digita (debounced em 800ms), sem precisar clicar na lupa.
• Arquitetura híbrida com refino esperto: envia a 1ª palavra para o backend Struts e refina localmente e instantaneamente em memória termos compostos por dosagem, apresentação e exigência de laudo — pesquisar "Exodus 15 mg" localiza direto o item exato em vez de retornar vazio no sistema clássico.
• Digitação contínua e sem interrupções: preserva o texto digitado via sessionStorage e restaura o foco e o cursor após o carregamento da lista de apresentações, proporcionando a experiência fluida de uma SPA moderna.
• Seleção de apresentação por clique em qualquer parte da linha (sem precisar mirar no radio button minúsculo) e contêiner com rolagem própria para listas extensas de apresentações.
• Calculadora de desconto e detalhamento de pedido em modais nativos do design system do TSE XT, eliminando popups soltos e requisições bloqueadas por CSP.
• Sidebar de Resumo do Pedido dinâmica e sticky, que acompanha a rolagem e se adapta à largura disponível.
• Badges de status coloridos na listagem de pedidos, com rede de segurança para novos status futuros.

📋 8. GESTÃO DE SERVIÇO EXTRAORDINÁRIO (VISÃO DE CHEFIA)
• Painel de KPIs por servidor autorizado no período, com barras de progresso comparando Sábado (+50%) e Domingo (+100%) entre o autorizado e o realizado.
• Desambiguação inteligente de nomes de servidores (primeiro nome com inicial/sobrenome automático em homônimos).
• Indicador em segundo plano de horas que poderiam virar pecúnia (+HH:MM), lido automaticamente do espelho de cada servidor da unidade respeitando os tetos legais diários (Res. 22.901/2008).

⚡ 9. NAVEGAÇÃO RÁPIDA & COMMAND PALETTE (Ctrl + K)
• Pressione Ctrl + K (ou Cmd + K) para abrir uma busca global instantânea por atalhos, opções do menu, filtros de meses e ações do sistema.
• Navegação ágil com teclado e execução imediata de rotinas.

📁 10. DRAWER LATERAL DE SERVIÇOS (Alt + M)
• Menu moderno retrátil em acrílico translúcido com dezenas de serviços organizados por categorias temáticas com ícones visuais e badges (Chefia / Restrito).
• Elimina sobreposições e cortes de tela no layout legado.

🔄 11. AUTO-CONSULTA INSTANTÂNEA
• Ao alterar qualquer seletor no formulário de pesquisa (Unidade, Servidor, Ano ou Mês), a consulta é disparada automaticamente, dispensando cliques repetitivos no botão "Consultar".

📑 12. AÇÕES RÁPIDAS & EXPORTAÇÃO EXCEL
• Botão flutuante (FAB) em azul institucional sólido, com sombra discreta e atalhos de alta produtividade.
• Os relatórios lembram os últimos parâmetros por usuário: períodos, servidores e agrupamento no Reconhecimento; período e filtro no Pagamento; ordenação nas Horas Perdidas. As escolhas são salvas mesmo sem gerar o relatório.
• Exportação completa do espelho de ponto para planilha CSV/Excel com codificação UTF-8 (acentuação perfeita) e proteção integrada contra injeção de fórmulas.
• Atalho rápido para rolar a página diretamente para a linha do dia atual com destaque luminoso.

🎨 13. APARÊNCIA PERSONALIZÁVEL, CARREGAMENTO SEM FLASH E INTERRUPTOR ON/OFF
• Preferências de aparência na janela da extensão: preenchimento dos cards (Clássico ou Gradiente) e destaque (Suave ou Glow azul animado), aplicadas na hora em todas as telas.
• Página só é revelada depois que o TSE XT termina de montar a interface — sem flash do layout nativo original.
• Interruptor visual persistente: alterna instantaneamente entre o visual moderno XT e o layout clássico original do portal para fins de conferência, a qualquer momento, com um clique.

📄 14. RECONHECIMENTO POSTERIOR DA EQUIPE
• Selecione um, vários ou todos os servidores, com ações de selecionar todos e limpar seleção.
• Por servidor ou por mês: horas excedentes, pagas, homologadas, compensadas e que ficaram sem destino, com as alternativas de pecúnia ou banco.
• A cobertura de dias curtos pelo fim de semana fica fora da solicitação. Meses abertos e híbridos ficam fora dos totais.
• Período livre, previsão de término, CSV e PDF em A4 retrato, com cabeçalho institucional discreto, resumo das horas, tabelas leves e páginas numeradas.
• Crédito em banco apresentado como simulação sujeita ao ato e à autorização aplicáveis, com ressalvas da jornada reduzida. Exportação protegida quando os parâmetros escolhidos divergem do resultado salvo.

🧾 15. AUDITORIA DE PAGAMENTO DE PECÚNIAS
• Confere suas horas de pecúnia do espelho com as rubricas e referências dos seus próprios contracheques, incluindo folhas suplementares e adicional noturno.
• Aponta diferenças de horas, de faixas de acréscimo e pagamentos sem correspondência; permite conferir os lançamentos, exportar CSV e imprimir.
• Sem limite fixo de meses; progresso e previsão de término durante as consultas.

🏢 16. SPT — GESTÃO DE FREQUÊNCIA DE PRESTADORES & RELATÓRIO CONSOLIDADO (CLT)
• Suporte dedicado ao portal SPT — Consulta de Frequência (spt-consultafrequencia.tse.jus.br), com tela de logon modernizada e interruptor independente no popup da extensão.
• Combobox pesquisável de Unidades (busca instantânea por nome, sigla ou código), 5 KPIs CLT no espelho individual e Relatório Consolidado de Horas por Unidade (modos TSE XT / Digi e SPT Puro).
• Perfis de jornada configuráveis por contrato (8h Seg–Sex, 6h Seg–Sex, 8h48 Seg–Sex, 44h com sábado e 12x36), opção de tolerância de 5 min por marcação (CLT art. 58 §1º), Home Office presumido desligado por padrão, coluna Dias úteis sem registro, alertas normativos informativos (CLT arts. 66, 67/OJ 410, 71 §1º e 73 com hora noturna reduzida 52m30s), feriados CLT/DF editáveis, Anexo de Interpretação, CSV e PDF A4 paisagem agrupado por prestador.
• Tratamento explícito de falhas de consulta/sessão expirada com botão "Tentar novamente" e proteção contra recarregamento automático enquanto um relatório está sendo gerado.
• Os dados de prestadores (nome, CPF, contrato, marcações de catraca e horas) são processados exclusivamente no navegador local, com expiração automática do relatório salvo em 7 dias e botão "Apagar relatório salvo".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔒 PRIVACIDADE & SEGURANÇA POR DESIGN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• 100% Local (Client-side): Nenhum dado funcional, horário, matrícula, CPF, nome de prestador/servidor ou informação pessoal é coletado ou transmitido para fora do seu navegador. O que a extensão guarda (preferências, últimos parâmetros dos relatórios por usuário — períodos, servidores/prestadores selecionados, agrupamento, filtro e ordenação —, resultado da Auditoria de Horas Perdidas, último Relatório de Reconhecimento Posterior, última Auditoria de Pagamento de Pecúnias, último Relatório Consolidado do SPT — que expira automaticamente em 7 dias e possui botão de exclusão imediata — e cache de autorizações de hora extra) fica apenas no armazenamento local do próprio Chrome.
• Zero Requisições Externas: A extensão não se conecta a nenhum servidor de terceiros; a comunicação ocorre apenas com os próprios sistemas do TSE, no seu contexto de sessão.
• Manifest V3 Conforme: Construída seguindo os mais altos padrões de segurança do Google Chrome (sem scripts inline inseguros e com sanitização rigorosa de DOM contra XSS).
• Permissões Mínimas: apenas armazenamento local (preferências e resultados calculados), acesso à aba ativa para recarregá-la ao aplicar preferências e acesso restrito aos domínios oficiais do TSE.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⌨️ ATALHOS DE TECLADO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Ctrl + K (ou Cmd + K): Abrir o Command Palette de busca rápida.
• Alt + M: Abrir ou fechar o Drawer de Serviços.
• ESC: Fechar janelas modais e menus suspensos.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💡 NOTA DE ISENÇÃO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
O TSE XT é uma ferramenta experimental de produtividade e aprimoramento de interface, com o único objetivo de facilitar a rotina de trabalho. Pode conter erros e não representa nenhuma garantia de aquisição de bancos de horas, pecúnias ou outros direitos relativos ao cumprimento da jornada de trabalho — um aviso nesse sentido é exibido no primeiro uso e a cada atualização. Os dados oficiais de frequência e homologação pertencem e são geridos exclusivamente pelos sistemas institucionais do Tribunal Superior Eleitoral.
```

## 2. Resumo (vem do manifest.json)

O campo "Resumo" da loja é o `description` do manifest.json (máximo 132 caracteres). Hoje:

> Interface moderna com Glassmorfismo, 5 KPIs e usabilidade aprimorada para sistemas do Tribunal Superior Eleitoral (TSE).

## 3. Imagens (aba "Página na loja" → Recursos gráficos)

Todas regeradas a partir da aplicação real, com dados pessoais anonimizados (ver [roteiro-liberacao.md](roteiro-liberacao.md), passo 4). Formato exigido: PNG RGB 24 bits sem alfa. Conferir com `node tools/loja/verificar-assets.mjs`.

| Campo da loja | Arquivo | Conteúdo |
|---|---|---|
| Ícone da loja (128x128) | `icons/icon-128.png` | Ícone oficial |
| Captura 1 (1280x800) | `docs/tela-exemplo.png` | Espelho de Ponto: 5 KPIs e regime do mês |
| Captura 2 (1280x800) | `docs/tela-auditoria-horas-perdidas.png` | Auditoria de Horas Perdidas: total, cinco categorias e gráfico por ano |
| Captura 3 (1280x800) | `docs/tela-reconhecimento-posterior.png` | Reconhecimento Posterior da equipe, destinos, alternativas e exportações |
| Captura 4 (1280x800) | `docs/tela-auditoria-pagamento.png` | Auditoria de Pagamento de Pecúnias; valores em reais ocultados |
| Captura 5 (1280x800) | `docs/tela-gestao-he.png` | Gestão de Serviço Extraordinário: barras por servidor; valores em reais ocultados |
| Bloco promocional pequeno (440x280) | `docs/promo-pequeno-440x280.png` | Logo, nome, versão e três destaques |
| Bloco promocional de letreiro (1400x560) | `docs/promo-letreiro-1400x560.png` | Logo, proposta de valor e recortes do Espelho e do Reconhecimento Posterior |

Os blocos promocionais são gerados de `tools/loja/promo.html` por `node tools/loja/gerar-promos.mjs` — não editar os PNGs à mão. As capturas antigas de Reembolso e do modo desligado ficam como histórico no repositório e não integram a seleção de cinco imagens da versão 1.2.6.

## 4. Aba "Privacidade"

**Finalidade única:**

> Melhorar a interface e a usabilidade do portal Meu Espaço do Tribunal Superior Eleitoral (TSE), com cálculos auxiliares de frequência feitos localmente no navegador.

**Justificativas de permissão:**

| Permissão | Justificativa |
|---|---|
| `storage` | Guardar localmente preferências de aparência e os últimos parâmetros dos relatórios por usuário (períodos, matrículas/prestadores selecionados/unidade, agrupamento, filtro e ordenação), a confirmação do aviso de aplicação experimental, o resultado da Auditoria de Horas Perdidas, o último Relatório de Reconhecimento Posterior gerado pela chefia, a última Auditoria de Pagamento de Pecúnias (só as linhas de serviço extraordinário e de adicional noturno dos seus contracheques), o último Relatório Consolidado do SPT (nome, CPF, contrato e horas dos prestadores da unidade consultada, com expiração automática após 7 dias e botão de exclusão manual) e um cache das autorizações de hora extra lidas do próprio portal. Nada sai do navegador. |
| `activeTab` | Recarregar a aba ativa quando o usuário pede, na janela da extensão, para aplicar as preferências escolhidas. |
| Permissão de host (`*://meuespaco.tse.jus.br/*`, `*://spt-consultafrequencia.tse.jus.br/*`, `*://sso.tse.jus.br/*`, `*://*.tse.jus.br/*`) | Injetar o visual e as funcionalidades nas páginas dos portais Meu Espaço, SPT — Consulta de Frequência e SSO TSE (`/realms/*`, apenas layout responsivo e centralização visual, sem acesso a credenciais) e ler, com a sessão do próprio usuário, as páginas usadas nos cálculos (Espelho de Ponto próprio e da equipe, autorizações de hora extra, contracheques próprios e folhas de frequência de prestadores no SPT). Nenhum outro domínio é acessado. |
| Código remoto | Não usa. Todo o JavaScript está no pacote. |

**Uso de dados:** marcar que a extensão **não coleta** nenhuma das categorias listadas (dados pessoais, de saúde, financeiros, autenticação, comunicações, localização, histórico da web, atividade do usuário, conteúdo do site). O processamento é todo local e nada é transmitido ao desenvolvedor nem a terceiros. Marcar as três declarações de conformidade (não vende dados, não usa para fins alheios à finalidade única, não usa para crédito).

**URL da Política de Privacidade:** `https://github.com/lukeboh/tse-xt/blob/main/PRIVACY.md`

## 5. Aba "Distribuição"

- Visibilidade: preservar a configuração atual do item; a última referência documentada é **Não listado**. Mudar para Público só por decisão explícita.
- Regiões: todas.


## 6. Novidades para o envio da versão 1.2.6

- Seleção de um, vários ou todos os servidores no Reconhecimento Posterior.
- Parâmetros dos três relatórios lembrados por usuário, mesmo sem gerar outro relatório.
- PDF em A4 retrato com visual institucional discreto, tabelas leves e páginas numeradas.
- Ressalvas da jornada reduzida e crédito apresentado como simulação sujeita à autorização; fontes de julho corrigidas.
- Botão de ações rápidas sem relevo metálico, com azul sólido e sombra suave.
- Proteção de exportação quando os parâmetros divergem do resultado salvo.

Liberação e implantação solicitadas em 13/11/2026. Preservar visibilidade não listada. Enviar pacote, descrição, imagens e privacidade antes de submeter para publicação automática após revisão. Ver [release-1.2.6.md](release-1.2.6.md) e [automação oficial](automacao-chrome-web-store.md).
