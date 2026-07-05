# CLAUDE.md — Template Landing Pages para Clínicas

## O que é este projeto

Repositório Next.js (App Pages Router + Tailwind CSS) para landing pages de clínica. Cada URL é uma página independente com seu próprio design, copy e objetivo de conversão.

---

## Arquitetura em camadas

```
src/
  pages/          ← camada de rota (URL)
  templates/      ← camada de orquestração (monta a página)
  sections/       ← camada de seções (blocos visuais individuais)
    _shared/      ← seções reutilizadas por duas ou mais páginas
  components/     ← componentes UI pequenos e reutilizáveis (modais, progress bar)
  layout/         ← Meta (SEO), Section wrapper
  utils/          ← configurações e utilitários
  styles/         ← CSS global e classes utilitárias
```

### Regra das camadas

| Camada | Responsabilidade | Tamanho esperado |
|---|---|---|
| `pages/` | Apenas declara a rota e importa o template | 3–5 linhas |
| `templates/` | Gerencia estado (modal aberto/fechado) e lista as seções na ordem | 30–60 linhas |
| `sections/` | Renderiza um bloco visual isolado (hero, features, author, etc.) | 80–250 linhas |
| `components/` | Componente genérico sem vínculo com página específica | qualquer |

---

## Convenção de nomes

**`pages/`** usa o código operacional de campanha — é o que vai na URL:
```
codigo-da-campanha.tsx   ← ex: wo01-capt-fb-v1.tsx
```

**Tudo o mais** (`templates/`, `sections/`) usa nome descritivo em português ou inglês claro, **sem abreviações**:
```
templates/WorkshopCaptura.tsx   ✓
templates/WpLanding.tsx         ✗  (WP não é óbvio)
```

Convenção para pastas de seções: `kebab-case` com `produto-tipodepagina`:
```
wo01-workshop-captura/    ← edição wo01 do workshop
avaliacao-gratuita/       ← página única (sem código de edição)
```

**Campanhas cíclicas** (que se repetem): inclua o código da edição na pasta de seções para preservar histórico:
```
sections/wo01-workshop-captura/
sections/wo02-workshop-captura/
```

---

## Como criar uma nova página

### 1. Rota (`pages/`)
```tsx
// src/pages/codigo-da-campanha.tsx
import { NomeDaPagina } from '../templates/NomeDaPagina';

const CodigoDaCampanha = () => <NomeDaPagina />;
export default CodigoDaCampanha;
```

### 2. Seções (`sections/nome-da-pagina/`)
Crie **um arquivo por bloco visual**. Nomes comuns:
- `Hero.tsx` — bloco principal acima da dobra
- `Features.tsx` — benefícios ou o que o aluno aprende
- `Author.tsx` — apresentação do profissional
- `Testimonials.tsx` — depoimentos
- `Pricing.tsx` — oferta e preço
- `FAQ.tsx` — perguntas frequentes
- `Footer.tsx` — rodapé

### 3. Template (`templates/`)
```tsx
// src/templates/NomeDaPagina.tsx
import { useState } from 'react';
import { Meta } from '../layout/Meta';
import { Hero } from '../sections/nome-da-pagina/Hero';
import { Features } from '../sections/nome-da-pagina/Features';
import { Footer } from '../sections/nome-da-pagina/Footer';

const NomeDaPagina = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Meta title="..." description="..." />
      <Hero onCta={() => setModalOpen(true)} />
      <Features />
      <Footer />
    </>
  );
};

export { NomeDaPagina };
```

---

## Reaproveitamento de seções

Se uma seção for **visualmente idêntica** em duas ou mais páginas → mova para `_shared/`.

Se for **parecida mas com ajuste** → crie variação na pasta da própria página.

Só mova para `_shared/` quando **duas páginas diferentes importarem o mesmo arquivo**.

---

## Configuração inicial do projeto

1. Copie `.env.example` para `.env.local` e preencha o `NEXT_PUBLIC_GTM_ID`
2. Atualize `src/utils/AppConfig.ts` com os dados da clínica
3. Atualize as cores em `tailwind.config.js` (tokens `brand.*`)
4. Configure as fontes em `src/pages/_app.tsx`
5. Adicione favicon em `public/assets/images/favicon.png`
6. Substitua `src/pages/index.tsx` pela primeira landing page real

---

## Configuração do Git por projeto (múltiplas contas GitHub)

Cada projeto pode estar vinculado a uma conta GitHub diferente no mesmo computador. Para evitar conflitos de autenticação, rode estes comandos **dentro da pasta do projeto** logo após clonar ou iniciar o repositório:

```bash
# Identidade do commit (aparece no histórico do GitHub)
git config --local user.name "Seu Nome"
git config --local user.email "email@dacliente.com"

# Faz o Windows armazenar credencial separada por conta GitHub
git config --local credential.useHttpPath true

# Adicione o remote apontando para a conta correta
git remote add origin https://github.com/conta-da-clinica/nome-do-repo.git
```

Na primeira vez que der `git push`, o Windows vai pedir login — informe o usuário e o **Personal Access Token (PAT)** da conta correta. A credencial fica salva por repositório sem afetar os outros projetos.

> **Por que `credential.useHttpPath true`?** Por padrão o Windows armazena uma única credencial por host (`github.com`). Com essa flag ele armazena por URL completa, permitindo contas diferentes em projetos diferentes no mesmo computador.

---

## Checklist antes de considerar uma página pronta

- [ ] `pages/` tem no máximo 5 linhas
- [ ] `templates/` não tem JSX de seção (só importa e monta)
- [ ] Cada seção está em seu próprio arquivo em `sections/`
- [ ] Nenhuma seção duplicada — verificar se existe em `_shared/`
- [ ] Meta (título + description) definida no template
- [ ] Nomes descritivos, sem abreviações
- [ ] GTM configurado em `.env.local`
