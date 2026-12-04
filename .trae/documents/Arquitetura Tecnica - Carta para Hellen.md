# Arquitetura Técnica — Carta Digital para Hellen

## 1. Desenho da Arquitetura

Projeto **100% estático (front-end puro)**, sem backend, sem banco de dados e sem dependências externas obrigatórias. Todas as interações (login, transição, animações, áudio) são feitas no navegador com JavaScript puro (Vanilla JS).

```mermaid
graph TD
  A["index.html (estrutura)"] --> B["style.css (estilo, animações, responsividade)"]
  A --> C["script.js (login, transições, animações, áudio)"]
  A --> D["assets/ (fontes, imagens, MP3 opcional)"]
  C --> E["localStorage (opcional: manter desbloqueio na sessão)"]
  C --> F["Audio API (trilha sonora opcional)"]
  C --> G["IntersectionObserver (revelação gradual na rolagem)"]
```

## 2. Descrição das Tecnologias

- **Front-end:** HTML5 + CSS3 + JavaScript puro (ES6+).
- **Nenhum framework/build tool:** sem React, Vue, Tailwind, Vite ou npm — conforme exigência explícita do usuário.
- **Fonte externa (opcional):** Google Fonts (Cormorant Garamond + Lora) via `<link>`, com fallback para fontes serifadas do sistema caso não haja internet.
- **Backend:** Nenhum. A validação da senha é feita por JavaScript no cliente.
- **Banco de dados:** Nenhum.
- **Armazenamento local:** `localStorage`/`sessionStorage` apenas para lembrar o estado desbloqueado durante a visita (opcional e não sensível).

> **Observação de segurança (prevista no requisito 8):** por ser um site estático, a senha fica no código-fonte. Para publicação, o ideal é migrar a validação para o servidor (ex.: função serverless que compara um hash). O código será preparado de forma que a lógica de validação fique isolada numa única função, facilitando essa migração futura.

## 3. Definição de Rotas / Seções

Como é uma Single Page Application estática, não há rotas de URL; há dois "estados" controlados por JS:

| Estado/Seção | Propósito |
|--------------|-----------|
| `#login-screen` | Tela de acesso com senha e coração animado |
| `#letter-screen` | Carta com cabeçalho, poema, encerramento, progresso e áudio |

## 4. Definições de API

Não aplicável (sem backend).

## 5. Diagrama de Arquitetura do Servidor

Não aplicável (sem backend).

## 6. Modelo de Dados

### 6.1 Estrutura de Estado (cliente)

```mermaid
graph TD
  A["AppState"] --> B["unlocked: boolean"]
  A --> C["isPlaying: boolean"]
  A --> D["password: string (constante)"]
```

- **`unlocked`** — indica se a carta foi desbloqueada.
- **`isPlaying`** — controla o estado da trilha sonora.
- **`password`** — constante com o valor `151126` (isolada para futura migração ao servidor).

### 6.2 Conteúdo do Poema

O poema é armazenado diretamente no `index.html` como oito estrofes (`<p>` dentro de `<article>`), preservando integralmente palavras, pontuações e quebras de parágrafo:

1. "Houve um tempo em que eu já não sabia o que procurava..."
2. "A vida me ensinou que nem todo sentimento é abrigo..."
3. "Não sei explicar o que acontece quando olho nos seus olhos..."
4. "Não quero prometer que todos os dias serão perfeitos..."
5. "Porque encontrar alguém especial não é apenas sentir borboletas..."
6. "E se algum dia você perguntar o que mudou em mim..."
7. "E se a vida me perguntasse onde gostaria de estar..." *(destaque especial — revelação gradual)*
8. "Hellen, talvez eu tenha passado tanto tempo procurando algo..." *(trecho final com coração — destaque delicado)*

## 7. Estrutura de Arquivos

```
poema/
├── index.html          # Estrutura HTML5 (tela de acesso + carta)
├── style.css           # Estilo, animações e responsividade (mobile first)
├── script.js           # Login, transições, revelações e áudio
├── assets/
│   ├── fonts/          # (opcional) fontes locais
│   ├── images/         # (opcional) imagens decorativas
│   └── audio/
│       └── trilha.mp3  # (opcional) música instrumental romântica
└── .trae/documents/    # PRD e este documento
```

## 8. Decisões Técnicas Importantes

- **Mobile First:** estilos base escritos para smartphone, com media queries `min-width` para tablet/desktop.
- **Animações leves:** uso de `transform`/`opacity` (aceleradas por GPU) e `IntersectionObserver` para revelar parágrafos, minimizando custo de performance.
- **Sem dependências:** todas as animações e interações em CSS/JS puro para máxima portabilidade e funcionamento offline (exceto fontes opcionais).
- **Tolerância a falhas de áudio:** o botão de música só aparece/ativa se o arquivo existir (`audio.play().catch(...)`), sem gerar erros no console.
- **Acessibilidade básica:** `aria-label` nos botões, `role`/`aria-live` para a mensagem de erro, foco automático no campo de senha.
