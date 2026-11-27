# Site

Página única em Astro, gerada como HTML estático, sem JavaScript no navegador: os movimentos (paralaxe, linha que se desenha, credenciais em pilha, selo que gira) são CSS e param quando o sistema pede movimento reduzido. Texto e direção visual vêm de `../02-estrategia/`; o site antigo não serviu de base.

## Rodar

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/, que é o que vai para a hospedagem
```

## Onde mexer

- `src/data/consultorio.ts`: todos os dados e textos repetidos (contato, queixas, método, formação, sociedades, perguntas). Campo `null` é dado ainda não confirmado.
- `src/pages/index.astro`: as seções e o estilo de cada uma.
- `src/styles/global.css`: paleta, tipografia e botões.
- `src/components/Desenho.astro`: ilustrações de linha única dos temas, provisórias, no traço do logotipo atual (`public/marca/selo.png`). Um ilustrador deve redesenhá-las.
- Fotos: `fotos` em `src/data/consultorio.ts`. Enquanto for `null`, a página mostra o espaço marcado como pendente.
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
