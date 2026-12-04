# MobVest

Aplicação de finanças pessoais com dashboard visual e elementos inspirados em *Mob Psycho 100*. O objetivo é registrar entradas e gastos e acompanhar o saldo e a evolução financeira.

## Estado atual

- **Frontend:** React, TypeScript, Vite e Recharts. A tela inicial e o formulário de lançamento existem, mas os números do dashboard são exemplos fixos e o formulário ainda não salva os dados.
- **Backend:** Spring Boot com dependências de JPA, validação e MySQL. Ainda não há API de domínio nem configuração de conexão com o banco.
- **MVP definido:** login e resumo com dinheiro total, ganhos, gastos, valor investido e dinheiro disponível (total menos investido).
- **Requisitos:** protótipo, casos de uso e diagramas ficam em [`docs/requirements`](docs/requirements/). Confira o [`plano de execução`](docs/ROADMAP.md) antes de ampliar o escopo.

## Estrutura

```text
backend/MobVest/       API Java/Spring Boot
database/              espaço para recursos e configuração do banco
docs/requirements/     protótipo e diagramas de requisitos
docs/api/              documentação futura dos endpoints
docs/architecture/     decisões e diagramas futuros de arquitetura
frontend/mobvest/      aplicação React/Vite
```

## Executar o frontend

Requer Node.js e npm instalados.

```powershell
cd frontend/mobvest
npm ci
npm run dev
```

Para checagens locais do frontend: `npm run lint` e `npm run build`, no diretório `frontend/mobvest`.

## Executar o backend

O `pom.xml` define Java 25. Antes de iniciar o Spring Boot, configure o MySQL e as propriedades de conexão; hoje elas ainda não estão definidas, então o backend não está pronto para iniciar com banco.

```powershell
cd backend/MobVest
.\mvnw.cmd spring-boot:run
```

Guarde credenciais em variáveis de ambiente ou configuração local ignorada pelo Git. Não registre senhas no `application.properties`.

## Próxima leitura

Siga [`docs/ROADMAP.md`](docs/ROADMAP.md) para definir os indicadores e avançar do protótipo para uma primeira funcionalidade integrada.
