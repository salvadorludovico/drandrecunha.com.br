# Site

Página em Astro, gerada como HTML estático. O único JavaScript é o do mapa (carregado só perto dele) e o da escolha de idioma; os movimentos (paralaxe, linha que se desenha, credenciais em pilha, selo que gira) são CSS e param quando o sistema pede movimento reduzido. Texto e direção visual vêm de `../02-estrategia/`; o site antigo não serviu de base.

## Rodar

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/, que é o que vai para a hospedagem
```

## Idiomas e mapa

- Duas páginas: `/` em português e `/en/` em inglês, com o mesmo componente (`src/components/Pagina.astro`). Todo texto visível está em `src/i18n/textos.ts`; mudou um texto, mude nas duas línguas.
- Idioma automático pelo idioma do navegador, não pelo IP (não depende de serviço externo nem envia o IP do visitante a ninguém). Só a página em português redireciona, e só quem nunca escolheu: a escolha no interruptor PT | EN fica salva no navegador.
- Mapa (`src/components/Mapa.astro`): MapLibre com o estilo escuro do OpenFreeMap, sem chave, carregado só quando a seção se aproxima da tela. Com a permissão de localização, mostra o tempo de carro e de bicicleta pelos servidores de rota do OpenStreetMap (`routing.openstreetmap.de`, uso justo, sem contrato) e desenha o trajeto. A mais de 150 km, sugere a consulta online. Maps e Uber são links diretos.

- Tema claro e escuro automáticos, pelo tema do aparelho (`prefers-color-scheme`), sem botão e sem JavaScript. As cores por papel (`--fundo`, `--superficie`, `--titulo`…) ficam em `src/styles/global.css`; use essas variáveis, não as cores fixas, em seção clara nova.

## Onde mexer

- `src/data/consultorio.ts`: todos os dados e textos repetidos (contato, queixas, método, formação, sociedades, perguntas). Campo `null` é dado ainda não confirmado.
- `src/pages/index.astro`: as seções e o estilo de cada uma.
- `src/styles/global.css`: paleta, tipografia e botões.
- `src/components/Desenho.astro`: ilustrações de linha única dos temas, provisórias, no traço do logotipo atual (`public/marca/selo.png`). Um ilustrador deve redesenhá-las.
- Fotos reais em `public/fotos/` (recortadas das originais em `../01-briefing/imagens/fotos-reais/`), apontadas em `fotos` em `src/data/consultorio.ts`: `andre-jaleco-oculos.jpg` na primeira tela, `andre-jaleco-estudio.jpg` e `andre-congresso.jpg` na seção Sobre.
- Versões em teste: a aba lateral à direita (`src/components/TrocaVersao.astro`) tem um ícone por versão (a foto para `/`, o divã para `/teste/consultorio/`, os dois painéis para `/teste/portal/`, a primeira tela que começa fechada e se abre ao rolar, em `src/components/HeroPortal.astro`; a onda para `/teste/emocoes/`, uma travessia pelas emoções ao rolar, com ilustrações em SVG animado e um convite final à psicanálise, em `src/components/HeroEmocoes.astro`, com referências em `../02-estrategia/3-referencias.md`); clicar leva direto à versão, e a atual fica com anel laranja. No celular (até 40rem) a aba não aparece, porque cobria o texto. Versão nova: item em `versoes.itens` (`src/i18n/textos.ts`) e ícone no componente. Para tirá-la quando uma versão for escolhida: `mostrarSeletorVersoes = false` em `src/data/consultorio.ts`.
- Direção visual (versão 3): `../02-estrategia/4-direcao-visual.md`.

## Antes de publicar

- Todo dado a confirmar aparece na página como uma etiqueta amarela tracejada (`<Pendente>`). Publicar só quando o comando abaixo devolver 0:

  ```sh
  npm run build && grep -c 'class="pendente"' dist/index.html
  ```

- Trocar o quadro azul da seção "Sobre" por uma foto profissional real. Nunca foto gerada nem de banco de imagens.
- Conferir a copy contra a Resolução CFM nº 2.336/2023 (ver `../02-estrategia/1-fundacao-da-marca.md`).

## Domínio

`drandrecunha.com.br`, registrado no Registro.br em nome do Dr. André, com o DNS automático do Registro.br. O arquivo `public/CNAME` diz ao GitHub Pages qual é o domínio. Registros a criar no painel do Registro.br, em "DNS", quando o site for publicado:

| Tipo | Nome | Valor |
|---|---|---|
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | `<usuario-ou-organizacao>.github.io` |

Depois, em Settings → Pages do repositório: domínio `drandrecunha.com.br` e "Enforce HTTPS".

Feito em 27/11/2026: registros criados no Registro.br (modo avançado da zona DNS), domínio configurado no GitHub Pages, certificado aprovado para `drandrecunha.com.br` e `www` (renovação automática) e HTTPS obrigatório ligado.
