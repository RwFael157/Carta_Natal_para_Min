# Nosso Diario

Diario digital romântico feito em HTML, CSS e JavaScript.

## Visualizar localmente

Na pasta `nosso-diario`, execute:

```powershell
python -m http.server 8080
```

Depois abra `http://localhost:8080`.

## Personalização

O site já está preenchido com os textos fornecidos e com todas as fotografias que estavam em `assets/photos`. Os arquivos `.txt` organizados em `conteudo-diario/` são cópias de consulta; `js/content.js` é a fonte usada pelo site.

- `welcomeMessage`: mensagem de boas-vindas
- `relationshipFeeling`: sentimento quando o namoro começou
- `timeline`: acontecimentos com datas e descrições
- `photos`: todas as imagens locais, sem legendas
- `letters`: cartas completas, sem datas não informadas
- `littleThings`: pequenas coisas que você ama nela
- `secretMessage`: mensagem surpresa
- `finalLetter`: carta final completa
- `relationshipStart`: início oficial do namoro, no formato ISO

## Navegação e cartas

O menu superior continua disponível, e os botões fixos na parte inferior avançam ou voltam entre as seções. A barra indica a posição no diário. Na biblioteca, cada envelope abre uma carta por vez; os controles dentro da leitura passam para a carta anterior ou seguinte sem alterar o texto original.

As seções têm atmosferas de cor próprias, textura sutil de papel, polaroids em camadas e brilhos decorativos. A galeria anima a abertura das fotos, e toques em áreas livres criam pequenos brilhos sem exibir mensagens.

## Estrutura das fotografias

As fotos atuais são carregadas sem legenda ou categoria. Para adicionar uma foto futuramente, coloque o arquivo em `assets/photos` e inclua seu caminho no array `photos` de `js/content.js`:

```js
{ src: "assets/photos/nome-do-arquivo.jpg" }
```
