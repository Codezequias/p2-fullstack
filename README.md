# VassCommerce Web

Painel de produtos em React, construído conforme o tutorial de Laboratório de Programação FullStack. Consome a API REST VassCommerce em Spring Boot e H2 em memória.

## Pré-requisitos

- Node.js 22.12 ou mais recente da linha 22, ou Node.js 24 LTS.
- JDK 17 ou superior.
- VS Code e navegador.

## Como executar

Extraia o ZIP completo. Abra a pasta que contém `vasscommerce-api` e `vasscommerce-web` no VS Code. Use dois terminais separados, inicialmente na pasta que contém os dois projetos.

Terminal 1 (API):

```powershell
cd vasscommerce-api
java -jar target/vasscommerce-api.jar
```

Espere a mensagem `Started VassCommerceApiApplication`. Mantenha o terminal aberto. A API está na porta 8080. Confira `http://localhost:8080/api/categorias` e `http://localhost:8080/swagger-ui.html`.

Terminal 2 (front-end):

```powershell
cd vasscommerce-web
npm install
npm run dev
```

Abra `http://localhost:5173` ou a URL informada pelo Vite. Se estiver usando apenas o ZIP do front-end, mantenha a API original em execução na porta 8080 em outro terminal.

## Telas e funções

- **Vitrine:** cartões de produtos, preços em reais, preço original riscado em promoções, aviso Esgotado, filtro por categoria consultando a API, busca local por nome e mensagens de carregamento, erro e lista vazia.
- **Formulário:** cadastro (POST), edição (GET por ID e PUT), validação mínima de campos obrigatórios no navegador e mensagens 400 e 422 retornadas pelo servidor.
- **Exclusão:** confirmação, DELETE e remoção local do cartão após resposta 204, sem recarregar a lista.

## Organização

```text
src/
  App.jsx                  Navegação e avisos entre telas
  main.jsx                 Entrada do React
  index.css                Estilos globais
  shared/
    api/http.js            Fetch, ApiError e respostas HTTP
    components/            Aviso, Cabecalho, Campo e barril index.js
    utils/formatarMoeda.js Formatação em reais
  features/catalogo/
    index.js               Exportação das páginas
    components/            Cartões, filtros, lista e formulário
    hooks/                 Busca de produtos e categorias com useEffect
    pages/                 Catálogo e página do formulário
    services/              Endpoints da API
    utils/                 Validação e conversões formulário/DTO
```

O alias `@` aponta para `src`. O proxy do Vite encaminha `/api` para `http://localhost:8080` tanto no servidor de desenvolvimento quanto no preview. A navegação usa estado, como no tutorial, sem biblioteca de rotas.

## Testes e build

No terminal do front-end (pare o Vite com Ctrl+C se necessário):

```powershell
npm test
npm run lint
npm run build
npm run preview
```

O preview é servido normalmente em `http://localhost:4173`. Mantenha a API em execução.

## Roteiro de conferência e prints da entrega

1. Abra a vitrine com a API recém-iniciada: devem aparecer 10 produtos, promoções e Mousepad Grande esgotado. Tire o primeiro print.
2. Selecione Monitores: devem aparecer dois produtos. Em Acessórios, a lista deve ficar vazia. Em Todas, busque mouse: a busca não faz nova requisição.
3. Clique em Novo produto e em Salvar com tudo vazio: erros locais, sem POST.
4. Preencha Nome `X`, Preço `-5`, Estoque `3`, Categoria `Periféricos`. Salve. O POST deve responder 400, com mensagens abaixo de Nome e Preço. Tire o segundo print.
5. Corrija o nome para `Hub USB-C`, preço `100`, promoção `150`, estoque `3` e categoria Periféricos. Salve. O POST deve responder 422, com a mensagem de regra de negócio no topo. Tire o terceiro print.
6. Corrija a promoção para `80` e coloque seu nome no nome do produto, por exemplo `Hub USB-C de [seu nome]`. Salve. O POST deve responder 201. A vitrine deve mostrar o cartão e o aviso verde. Tire o quarto print.
7. Edite o produto criado: o formulário deve vir preenchido. Zere o estoque e salve (PUT 200): o cartão deve mostrar Esgotado.
8. Exclua o produto criado: confirme a exclusão. O DELETE deve responder 204 e o cartão desaparecer.
9. Pare a API e recarregue o front: deve aparecer um aviso de erro. Reinicie a API para continuar.

Use F12 > Network para conferir os métodos e status HTTP. Os dados são armazenados em memória e retornam aos exemplos a cada reinício da API.

## Validação realizada e pendências

O JAR original foi executado e o cliente HTTP e conversão de DTO foram exercitados contra a API real: listagem, categorias, filtros, cadastro, edição, exclusão e erros 400, 404 e 422. Os testes automatizados do cliente HTTP e do formulário passaram, assim como a verificação estática de sintaxe e dos imports locais. O ambiente não conseguiu acessar o registro npm; por isso `npm install`, o lint, o build e a conferência visual no navegador precisam ser realizados localmente. Não há prints de execução simulados. Foi utilizada configuração manual React 19 + Vite 7 + Oxlint, em vez de gerar o template com `npm create vite@9`, mantendo a estrutura e as funções do roteiro.
