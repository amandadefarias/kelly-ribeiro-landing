# Kelly Ribeiro Bolsas — Landing Page

## Como rodar

```bash
npm i
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

Os arquivos finais ficam em `dist/`, prontos pra subir em qualquer hospedagem
(Vercel, Netlify, Hostinger, etc.).

## Estrutura

- `src/App.jsx` — a landing page inteira (um componente só).
- `src/index.css` — diretivas do Tailwind.
- `public/images/` — todas as fotos dos produtos + a logo. O `App.jsx`
  referencia elas por caminho (ex: `/images/hero-shot.jpg`), então pra trocar
  uma foto basta substituir o arquivo dentro dessa pasta (mantendo o mesmo
  nome) ou ajustar o caminho no `IMG` no topo do `App.jsx`.

## Antes de publicar de verdade

- Confirme se o link do WhatsApp (`https://wa.link/fku3yd`, no topo do
  `App.jsx`) ainda é o correto.
- O e-mail de contato do rodapé é `kelly.bolsasempresa@gmail.com`.
- O link do Instagram no rodapé está como placeholder (`href="#"`) — troque
  pelo link real do perfil.
