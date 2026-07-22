# Clínica Freitas & Wolf — Site

Site estático (HTML, CSS e JavaScript puro). **Não precisa de programas, contas ou instalação.** Você edita tudo no **Bloco de Notas** e publica arrastando a pasta para a Hostinger.

---

## ✅ ANTES DE PUBLICAR — CHECKLIST OBRIGATÓRIA

Estes itens são exigência do **CFO (Código de Ética Odontológica)** ou são dados que ainda faltam. **Não publique sem resolver os pontos marcados como OBRIGATÓRIO.**

- [ ] **OBRIGATÓRIO — Nomes completos e CRO dos dentistas.** Hoje o site mostra "Dr. Freitas" e "Dr. Wolf" com "CRO/SP a confirmar". Substitua pelos **nomes completos**, a designação **"Cirurgião-dentista"** e o **número do CRO/SP de cada um**.
- [ ] **OBRIGATÓRIO — Responsável técnico da clínica.** Informe o nome do cirurgião-dentista responsável técnico + CRO/SP. Aparece na seção dos dentistas (rodapé) e é exigido para a clínica (pessoa jurídica).
- [ ] **Fotos reais da clínica** — troque as imagens ilustrativas pelas fotos verdadeiras do consultório (é o grande diferencial de vocês). Veja "Trocar as fotos" abaixo.
- [ ] **Depoimentos reais** — cole depoimentos verdadeiros de pacientes (somente sobre a **experiência**: acolhimento, ausência de dor, explicação clara, ambiente agradável).
- [ ] **NÃO inserir preços nem promoções** — proibido valores, descontos, parcelamento, "combo" ou datas promocionais. O site não fala de dinheiro.
- [ ] **NÃO usar promessa de resultado** — nada de "transforme seu sorriso para sempre", "resultado garantido", "o melhor implante". Use sempre linguagem de avaliação e cuidado.
- [ ] **Imagens de paciente (se um dia usar)** — mantenha o **TCLE (termo de consentimento) assinado**. Antes/depois de paciente **não** é usado neste site por decisão conservadora.

> Dica: procure no arquivo `lib/manifest.js` por **"a confirmar"** — todo lugar com esse texto precisa ser preenchido.

---

## 📂 O que tem na pasta

```
freitas-wolf/
├─ index.html          ← a página (todo o conteúdo principal está aqui)
├─ css/styles.css      ← aparência (cores, fontes, espaçamentos)
├─ js/main.js          ← animações (não precisa mexer)
├─ lib/
│  ├─ manifest.js      ← TEXTOS E FOTOS EDITÁVEIS (mexa aqui)
│  ├─ gsap.min.js          ← biblioteca de animação (não mexer)
│  └─ ScrollTrigger.min.js ← biblioteca de animação (não mexer)
├─ assets/img/
│  ├─ hero/            ← foto grande de topo
│  ├─ clinica/         ← galeria do consultório
│  ├─ tratamentos/     ← imagens dos tratamentos
│  └─ team/            ← retratos dos dentistas
├─ .htaccess           ← configuração do servidor (não mexer)
└─ README.md           ← este arquivo
```

---

## 👀 Ver o site no seu computador

Dê **dois cliques** no arquivo `index.html`. Ele abre no navegador. É exatamente assim que vai aparecer no ar.

---

## 🚀 Publicar na Hostinger

1. Entre no **hPanel** da Hostinger.
2. Abra o **Gerenciador de Arquivos**.
3. Entre na pasta **`public_html`**.
4. **Apague** os arquivos de exemplo que estiverem lá (se houver `default.php` ou `index.html` de teste).
5. **Selecione tudo o que está dentro da pasta `freitas-wolf`** (não a pasta em si — o conteúdo dela) e **arraste para dentro de `public_html`**.
   - Precisa aparecer o `index.html` **direto** dentro de `public_html`.
6. Pronto. Acesse seu domínio no navegador.

> Se preferir, comprima a pasta em `.zip`, faça upload e use "Extrair" no Gerenciador de Arquivos.

---

## ✏️ Editar os textos

Abra **`lib/manifest.js`** no Bloco de Notas. Cada texto fica **entre aspas**. Troque só o que está entre aspas, salve, e atualize a página com **Ctrl + F5**.

Exemplo:
```js
tagline: "Odontologia com técnica e acolhimento.",
```

⚠️ **Não apague** vírgulas, aspas nem as chaves `{ }`. Se o site "sumir" depois de editar, provavelmente uma aspa ou vírgula foi apagada — desfaça a última alteração.

> Alguns textos principais (tratamentos, depoimentos) também estão escritos **direto no `index.html`** para funcionarem mesmo sem internet. Se você editar o `manifest.js`, edite também o `index.html` para manter tudo igual. Se ficar em dúvida, edite os dois no mesmo lugar.

---

## 🖼️ Trocar as fotos

1. Tire ou escolha as fotos reais (de preferência **horizontais** para a galeria; **verticais** para os retratos dos dentistas).
2. Renomeie cada foto **com o mesmo nome** do arquivo que está na pasta (ex.: `clinica-1`, `implante`, `dr-freitas`).
3. Coloque na pasta correspondente dentro de `assets/img/` **substituindo** o arquivo existente.
   - As atuais são `.svg` (ilustrações). Se sua foto for `.jpg` ou `.webp`, troque também a extensão dentro do `index.html` e do `manifest.js` (ex.: trocar `dr-freitas.svg` por `dr-freitas.jpg`).
4. Dê **Ctrl + F5** para ver.

> Para o site carregar rápido, use fotos otimizadas (largura de ~1200px para galeria e ~1600px para o topo). Formato **WebP** é o mais leve.

---

## 📱 Trocar o número de WhatsApp

O número aparece em **dois lugares**:

1. `lib/manifest.js` → campos `whatsappNumber` e `whatsappDisplay`.
2. `index.html` → procure por **`5516981181140`** (aparece em vários botões) e substitua pelo novo número no formato internacional (55 + DDD + número, só dígitos).

Use **Ctrl + H** (Substituir) no Bloco de Notas para trocar todos de uma vez.

---

## 💬 Colar depoimentos reais

No `manifest.js`, na parte `depoimentos`, troque os textos entre aspas. E no `index.html`, na seção **"05 · Depoimentos"**, troque também os textos dentro de cada `class="testi-quote"`.

Regra do CFO: depoimento só pode falar da **experiência** (atendimento, acolhimento, ausência de dor, ambiente). **Nunca** pode exaltar o resultado de um tratamento específico.

---

## 🔄 Se você editar e não ver a mudança

O navegador guarda uma cópia antiga. Faça um destes:
- Aperte **Ctrl + F5** (recarrega ignorando o cache), ou
- No `index.html`, troque `?v=20260721` por outra data (ex.: `?v=20260801`) em todos os `<link>` e `<script>`.

---

## 🎨 Cores e fontes (opcional, avançado)

No `css/styles.css`, no início, ficam as cores (marfim, verde-petróleo, dourado champanhe). Troque só os códigos de cor (`#F7F4EF`, etc.) se quiser ajustar a identidade.

---

## ⚠️ Observações técnicas

- As animações usam **GSAP 3.15.0** (arquivos reais em `lib/`). Não substitua por versões "vazias".
- O site funciona **sem internet** (abrindo o `index.html`), exceto as **fontes do Google** e o **mapa do Google** — que só aparecem online. Isso é normal.
- **Não** há cursor personalizado, por decisão de projeto.
- Todo o conteúdo importante continua visível mesmo se o JavaScript falhar.
