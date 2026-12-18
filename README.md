# Dados IBGE – Estados Brasileiros (React)

Aplicação front-end em React (com Vite) que consome a API de Localidades do IBGE e exibe a lista de estados brasileiros quando o usuário clica em um botão.

Este projeto é a versão React de uma aplicação feita originalmente com HTML, CSS e JavaScript puro. O visual e o comportamento são os mesmos; mudou a forma de construir a tela: em vez de manipular o DOM manualmente, o React redesenha a lista automaticamente quando o estado muda.

## Deploy

A aplicação está publicada na Vercel e pode ser acessada aqui:

**🔗 [api-ibge-react-henna.vercel.app](https://api-ibge-react-henna.vercel.app/)**

[![Deploy com Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://api-ibge-react-henna.vercel.app/)

---

## Visão geral

- Ao abrir a página, o usuário vê um título e um botão.
- Ao clicar no botão, o componente faz uma requisição à API do IBGE.
- Os estados retornados (já ordenados por nome) são guardados em um state e exibidos em uma lista.

## Tecnologias

- React (componentes funcionais e hook `useState`)
- Vite (servidor de desenvolvimento e build)
- JavaScript (ES6+), com `async/await` e `fetch`
- CSS puro
- ESLint (análise de código, opcional)
- API de Localidades do IBGE (pública, sem necessidade de chave)

## Pré-requisitos

- Node.js (versão LTS recente) e npm. Para conferir, rode `node -v` e `npm -v` no terminal.

## Como executar

1. Abra o terminal dentro da pasta do projeto (`dados-ibge`), a que contém o `package.json`.
2. Instale as dependências (só na primeira vez):

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço exibido no terminal, normalmente `http://localhost:5173`.
5. Clique em **Veja os estados brasileiros**.

Para parar o servidor, use `Ctrl + C` no terminal. É necessário ter conexão com a internet, pois os dados vêm da API do IBGE.

> Não é possível abrir o `index.html` com duplo clique, como no projeto antigo. O navegador não entende JSX, então o Vite precisa estar rodando para transformar o código.

## Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática |
| `npm run build` | Gera a versão final otimizada na pasta `dist/` |
| `npm run preview` | Serve localmente a versão gerada pelo build, para testá-la |
| `npm run lint` | Executa o ESLint para apontar erros e más práticas |

## Estrutura de arquivos

```
dados-ibge/
├── node_modules/       → dependências instaladas (não editar)
├── src/
│   ├── App.jsx         → componente principal: botão, fetch e lista
│   ├── index.css       → estilos da aplicação
│   └── main.jsx        → ponto de entrada: liga o React ao HTML
├── .gitignore          → arquivos ignorados pelo Git
├── eslint.config.js    → configuração do ESLint
├── index.html          → página base com o <div id="root">
├── package.json        → dependências e scripts
├── package-lock.json   → versões exatas das dependências
├── README.md           → documentação
└── vite.config.js      → configuração do Vite
```

## Como funciona

Fluxo da aplicação:

1. O navegador carrega o `index.html`, que contém um `<div id="root">` vazio e o script `main.jsx`.
2. O `main.jsx` renderiza o componente `App` dentro do `#root` e importa o CSS.
3. O `App` começa com a lista de estados vazia (`useState([])`).
4. O usuário clica no botão, o que chama a função `getDadosEstados()`.
5. A função faz um `fetch` ao endpoint do IBGE e converte a resposta para JSON.
6. `setEstados(dados)` guarda os estados no state.
7. O React detecta a mudança e redesenha a `<ul>` com um `<li>` para cada estado.

Conceitos usados:

- **`useState([])`** cria o state `estados`, que começa vazio, e a função `setEstados`, que o atualiza.
- **`setEstados(dados)`** substitui a lista inteira. Por isso não há risco de estados duplicados a cada clique.
- **`onClick={getDadosEstados}`** passa a função como referência, sem parênteses. Com parênteses, ela rodaria durante a renderização, e não no clique.
- **`estados.map(...)`** transforma cada estado do array em um `<li>`.

### src/index.css

O CSS define um visual simples e centralizado:

- `*`: reseta margens e paddings e usa `box-sizing: border-box`.
- `body`: fundo cinza claro e conteúdo centralizado com flexbox.
- `h1` e `button`: cor azul-escura, botão com cantos arredondados e efeito `:hover`.
- `#ul-estados`: remove os marcadores da lista e limita a largura a 400px.
- `#ul-estados li`: cada estado aparece como um "cartão" branco com sombra leve.

O CSS é o mesmo da versão em HTML puro, porque o JSX mantém as mesmas tags e o mesmo `id="ul-estados"`. O conteúdo padrão que o Vite coloca no `index.css` deve ser substituído por esses estilos.

## API utilizada

**Endpoint:**

```
GET https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome
```

O parâmetro `orderBy=nome` devolve os estados em ordem alfabética.

**Exemplo de item da resposta:**

```json
{
  "id": 12,
  "sigla": "AC",
  "nome": "Acre",
  "regiao": { "id": 1, "sigla": "N", "nome": "Norte" }
}
```


<!-- ## Comparação com a versão em JavaScript puro

| Aspecto | HTML + JS puro | React |
|---|---|---|
| Estrutura da tela | `index.html` com tags fixas | JSX dentro do `App.jsx` |
| Criar itens da lista | `createElement` + `appendChild` | `estados.map(...)` no JSX |
| Evitar duplicação | `lista.innerHTML = ""` | Desnecessário, o state é substituído |
| Ligar o clique | `addEventListener` | `onClick` no próprio botão |
| Como rodar | Abrir o `index.html` | `npm run dev` | -->

<!-- ## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `Could not read package.json` | O terminal está na pasta errada | Entrar na pasta que contém o `package.json` (`cd dados-ibge`) |
| `npm: command not found` | Node.js não instalado | Instalar o Node.js e reabrir o terminal |
| Tela em branco | Erro de import ou de sintaxe | Abrir o Console (F12) e conferir os imports do `main.jsx` |
| Página sem estilo | `import "./index.css"` ausente ou CSS padrão do Vite ainda no arquivo | Conferir o import no `main.jsx` e o conteúdo do `index.css` |
| Lista aparece sozinha ao abrir a página | `onClick={getDadosEstados()}` com parênteses | Usar `onClick={getDadosEstados}` |
| Aviso de `key` no Console | Falta o `key` nos itens do `map` | Manter `key={estado.id}` no `<li>` |
| Erro de rede no Console | Sem internet ou API fora do ar | Verificar a conexão e tentar novamente |
| Porta 5173 ocupada | Outro processo usando a porta | O Vite escolhe outra porta sozinho; use a que aparecer no terminal | -->


<!-- ## Melhorias futuras

- **Tratamento de erros**: envolver o `fetch` em `try/catch` e guardar uma mensagem de erro em um state para exibir ao usuário.
- **Estado de carregamento**: criar um state `carregando` e exibir "Carregando..." enquanto a requisição não termina.
- **Mais informações**: mostrar sigla e região junto ao nome (`estado.sigla`, `estado.regiao.nome`).
- **Componentização**: extrair a lista para um componente `ListaEstados` que recebe `estados` por props.
- **Carregamento automático**: usar `useEffect` para buscar os estados ao abrir a página, sem precisar do botão.
- **Municípios**: ao clicar em um estado, buscar as cidades em `/localidades/estados/{UF}/municipios`.
- **Busca**: adicionar um campo para filtrar os estados por nome. -->

*Projeto desenvolvido para fins educacionais.*