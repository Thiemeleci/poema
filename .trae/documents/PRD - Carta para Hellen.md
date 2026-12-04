# PRD — Carta Digital para Hellen

## 1. Visão Geral do Produto

Site romântico e interativo, feito com HTML5, CSS3 e JavaScript puro, que funciona como uma **carta de amor digital** protegida por senha, criada como surpresa para Hellen.

- **Objetivo principal:** proporcionar uma experiência íntima e emocionante, na qual Hellen insere uma senha e descobre um poema escrito especialmente para ela.
- **Problema que resolve:** transformar uma mensagem romântica em um momento único e memorável, acessível pelo celular.
- **Público-alvo:** uma única pessoa (Hellen), acessando principalmente pelo smartphone.
- **Proposta de valor:** parecer um site feito exclusivamente para ela, com visual sofisticado, intimista e o poema como verdadeiro protagonista.

## 2. Funcionalidades Principais

### 2.1 Papéis de Usuário

Não há distinção de papéis, cadastro, e-mail ou usuário. O acesso é **exclusivamente por senha**.

| Papel | Método de Acesso | Permissões Principais |
|-------|------------------|-----------------------|
| Hellen (visitante) | Senha única | Desbloquear e ler a carta, controlar a trilha sonora |

### 2.2 Módulos de Funcionalidade

1. **Tela de Acesso (login):** fundo em degradê vinho/bordô, partículas luminosas, coração central animado, frases de acolhimento, campo de senha e botão de desbloqueio.
2. **Tela da Carta:** papel em tom creme, tipografia serifada nos títulos, poema integral com revelação gradual, seção de encerramento e assinatura.
3. **Experiência de leitura:** barra de progresso de leitura, botão flutuante "voltar ao topo", aparição gradual dos parágrafos na rolagem, partículas discretas no fundo.
4. **Trilha sonora (opcional):** botão discreto de play/pause, sem autoplay, com o site funcionando normalmente caso o MP3 não exista.

### 2.3 Detalhamento das Páginas

| Página | Módulo | Descrição da Funcionalidade |
|--------|--------|-----------------------------|
| Acesso | Fundo e partículas | Degradê vinho/bordô/rosa escuro com partículas luminosas e corações discretos flutuando lentamente. |
| Acesso | Coração central | Coração com animação suave de pulsação no centro da tela. |
| Acesso | Textos de acolhimento | Frase principal ("Preparei uma pequena surpresa para você...") e secundária ("Algumas coisas merecem ser descobertas no momento certo."). |
| Acesso | Campo de senha | Campo grande e confortável para toque, com foco visual elegante. |
| Acesso | Botão de desbloqueio | Botão "Desbloquear minha surpresa ❤️" com dimensões adequadas para mobile. |
| Acesso | Validação de senha | Senha correta = `151126`. Validação por JavaScript; mensagem delicada em caso de erro: "Ops... parece que essa não é a chave certa. Tente mais uma vez. ❤️". Sem alertas nativos do navegador. |
| Acesso | Transição | Fade-out suave da tela de login e fade-in gradual do conteúdo principal. |
| Carta | Cabeçalho | "Para você, Hellen ❤️" no topo e título "Até encontrar você, Hellen". |
| Carta | Poema | Exibição **integral** do poema, preservando palavras, pontuações e quebras de parágrafo. |
| Carta | Destaque final | Últimas quatro estrofes com destaque; o trecho "E se a vida me perguntasse..." com revelação gradual; último parágrafo (termina com ❤️) com destaque delicado. |
| Carta | Encerramento | Frase "Às vezes, as melhores surpresas não precisam de muitas palavras. Só precisam ser sentidas. ❤️", assinatura "Com carinho, alguém que está muito feliz por ter encontrado você." e coração com pulsação suave. |
| Carta | Barra de progresso | Indicador discreto de progresso da leitura no topo. |
| Carta | Botão flutuante | Botão discreto para voltar ao início da carta. |
| Carta | Trilha sonora | Botão play/pause discreto no canto inferior; sem autoplay; tolerante à ausência do arquivo de áudio. |

## 3. Fluxo Principal

1. Hellen acessa o endereço pelo celular.
2. A tela de acesso é exibida com fundo em degradê e coração pulsante.
3. Hellen digita a senha `151126` e toca em "Desbloquear minha surpresa ❤️".
4. Se a senha estiver errada, aparece a mensagem delicada e ela pode tentar novamente.
5. Se a senha estiver correta, ocorre a transição suave para a carta.
6. Hellen lê o poema com aparição gradual dos parágrafos conforme rola a página.
7. Ao final, ela encontra a seção de encerramento com assinatura e coração pulsante.
8. Opcionalmente, ela ativa a trilha sonora pelo botão discreto.

```mermaid
graph TD
  A["Hellen abre o site no celular"] --> B["Tela de acesso com coração animado"]
  B --> C["Digita a senha 151126"]
  C --> D{"Senha correta?"}
  D -- "Não" --> E["Mensagem delicada e nova tentativa"]
  E --> C
  D -- "Sim" --> F["Transição suave (fade-out / fade-in)"]
  F --> G["Carta com poema e revelação gradual"]
  G --> H["Encerramento com assinatura e coração pulsante"]
```

## 4. Interface de Design

### 4.1 Estilo Visual

- **Cores primárias:** vinho, bordô e rosa escuro (tela de acesso).
- **Cores secundárias:** creme/off-white, bege muito claro (tela da carta), com detalhes em rosa queimado, vinho e dourado suave.
- **Estilo de botão:** arredondado, elegante, com leve sombra e transições suaves; áreas de toque generosas.
- **Tipografia:** fonte serifada elegante para títulos e uma fonte serifada/sans confortável para o corpo de leitura. (Ex.: "Cormorant Garamond" para títulos e "Lora"/"EB Garamond" para o texto.)
- **Layout:** carta centralizada em coluna única, com margens laterais generosas e bastante respiro entre parágrafos.
- **Ícones/decorativos:** corações e flores delicadas, traços finos e dourados, elementos sutis (sem excesso).

### 4.2 Visão Geral da Interface

| Página | Módulo | Elementos de UI |
|--------|--------|-----------------|
| Acesso | Fundo | Degradê vinho→bordô→rosa escuro; partículas luminosas e corações discretos flutuando lentamente (CSS/Canvas leve). |
| Acesso | Coração central | Coração em SVG/CSS com animação de pulsação suave. |
| Acesso | Formulário | Campo de senha grande, botão arredondado com gradiente sutil e efeito de hover/focus. |
| Carta | Papel | Fundo creme com textura sutil de papel, cantos suaves e sombra delicada, entrada como se fosse revelada lentamente. |
| Carta | Poema | Parágrafos com espaçamento amplo; aparição gradual (fade/slide) conforme entram na viewport. |
| Carta | Destaques | Últimas estrofes com leve ênfase tipográfica e revelação em cascata; último parágrafo destacado. |
| Carta | Encerramento | Frase centralizada, assinatura manuscrita/elegante e coração com pulsação delicada. |

### 4.3 Responsividade

- **Mobile First:** layout pensado primeiro para smartphones.
- Campo de senha e botões com dimensões confortáveis para toque (mín. ~48px de altura).
- Fonte do poema com tamanho confortável (16–19px) e entrelinha ampla (1.7–1.9).
- Margens laterais que impedem o texto de encostar nas bordas.
- Adaptabilidade para tablets e desktops (a carta ganha largura máxima centralizada, mantendo elegância).
- Animações leves para preservar desempenho em dispositivos móveis.
- Compatibilidade com Android, iPhone e navegadores modernos.

### 4.4 Orientação 3D

Não aplicável — o projeto é 2D (HTML/CSS/JS puro).
