# Template de projeto

Template web genérico com páginas de apresentação, cadastro/login, questionários de exemplo e painel de resultados.

## Executar

1. Configure as variáveis de ambiente em `.env.dev` ou `.env`.
2. Instale as dependências com `npm install`.
3. Inicie com `npm run dev` ou `npm start`.

## Personalizar

- `public/index.html`: apresentação pública.
- `public/paginadeEntrada.html`: área inicial do usuário.
- `public/geralquiz.html`: lista dos questionários.
- `public/quiz.html`: perguntas e opções de exemplo.
- `public/dashboard.html`: painel e resultados salvos.
- `public/style.css` e `public/stylequizindividual.css`: aparência das páginas.
- `src/`: API, autenticação, banco e gravação de resultados.

Troque os textos e as perguntas de exemplo pelo tema do seu projeto. A estrutura de cadastro, execução de quiz e registro de nota foi mantida.
