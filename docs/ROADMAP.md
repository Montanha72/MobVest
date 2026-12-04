# MobVest — roteiro de execução

Este roteiro parte do estado atual do repositório: a interface é um protótipo funcional, enquanto persistência, API e banco ainda precisam ser definidos e implementados.

## Estado observado

- O dashboard em `frontend/mobvest/src/pages/home` usa valores escritos diretamente no JSX.
- O formulário em `frontend/mobvest/src/components/Modal` monta um objeto e o envia ao `console`; não existe persistência.
- O backend tem a aplicação Spring Boot inicial e um teste vazio de contexto, mas ainda não tem entidades, repositórios, serviços ou endpoints.
- O MySQL Connector está declarado, porém não há URL, usuário, senha ou migrações configurados. O backend depende dessa configuração para iniciar.
- Os diagramas em `docs/requirements` descrevem usuário, renda, gastos, categorias e configuração. A interface também sugere recorrência, cartões e investimentos; confirme se esses itens pertencem ao primeiro MVP.
- O trabalho atual tem arquivos modificados e não rastreados na branch `Frontend`. Preserve esse trabalho antes de qualquer limpeza ampla.

## Passo a passo

### 1. Fechar o escopo do MVP

Escreva uma lista curta do que precisa funcionar na primeira entrega. Uma sugestão é: cadastro/login, registro de receitas e despesas com valor, descrição, categoria e data, consulta do histórico e dashboard com saldo e totais por período. Decida explicitamente se recorrências, cartões e investimentos entram agora ou ficam para depois.

Compare essa lista com o protótipo e os diagramas. Atualize os requisitos para que todos descrevam o mesmo produto; não comece a criar tabelas antes dessa decisão.

### 2. Estabilizar a base do repositório

1. Revise `git status` e salve o trabalho atual em um commit ou branch antes de mudanças estruturais.
2. Defina a versão de Java para desenvolvimento e integração contínua. Hoje o `pom.xml` pede Java 25.
3. Padronize os nomes de diretórios e imports. O Git registra `backgroung` e `container` em minúsculas, enquanto o código usa `Backgroung` e `Container`; sistemas Linux diferenciam maiúsculas de minúsculas. Corrija também o erro de grafia `Backgroung` para `Background` numa alteração explícita que atualize os imports.
4. Confira o `package-lock.json` na raiz: o frontend já tem seu próprio lockfile em `frontend/mobvest`, e o lockfile da raiz está vazio. Remova o arquivo da raiz apenas se confirmar que ele foi criado por engano.

### 3. Definir e preparar o banco

1. Confirme MySQL como banco do projeto, já que o driver está no backend, ou escolha outra opção e ajuste as dependências.
2. Configure host, porta, banco, usuário e senha por variáveis de ambiente; mantenha apenas valores de exemplo sem segredos no repositório.
3. Adicione migrações versionadas (por exemplo, Flyway) para que o esquema seja reproduzível.
4. Modele as entidades a partir dos requisitos aprovados. Inclua o vínculo de cada lançamento ao usuário, se houver contas individuais.

### 4. Implementar uma fatia completa no backend

Implemente primeiro autenticação/autorização e a API de lançamentos necessária ao MVP. Organize o backend em pacotes por responsabilidade, como `domain`, `repository`, `service` e `controller` (ou por funcionalidade, se o domínio crescer). Inclua validação de entrada, respostas de erro consistentes e documentação dos endpoints em `docs/api`.

### 5. Conectar o frontend à API

1. Crie um módulo único de comunicação com a API e configure a URL pelo ambiente.
2. Substitua os valores de exemplo do dashboard por dados carregados do backend.
3. Troque o `console.log` do modal pelo envio real do lançamento e atualize a tela após sucesso.
4. Mostre estados de carregamento, erro e lista vazia; valide valor, data e categoria no formulário.
5. Mantenha o padrão visual atual e consolide em português ou inglês os textos da interface.

### 6. Completar o dashboard

Calcule saldo, totais, gráficos e comparações a partir dos lançamentos persistidos. Defina claramente o período de cada indicador e trate moeda e datas de forma consistente. Só depois acrescente recorrências, cartões ou investimentos que tenham sido adiados no MVP.

### 7. Preparar a entrega

Documente como iniciar frontend, backend e banco; mantenha exemplos de configuração sem credenciais; e valide os fluxos principais de cadastro/login, criação, edição, exclusão e consulta de lançamentos, além dos estados de erro do dashboard.

## Próximo passo recomendado

Faça a etapa 1 agora: escolha o que entra no MVP e alinhe o protótipo e os diagramas a essa lista. Em seguida, registre a decisão num commit separado antes de começar a modelagem do banco.
