# API Controle de Caixa Bomboniere

API REST para conferência e controle de caixa, incluindo autenticação JWT, contagem, sangria e fechamento.

## Funcionalidades
- Cadastro e login de usuários (senha criptografada)
- Autenticação via JWT (middleware)
- Contagem de caixa por denominações de notas/moedas
- Revisão e edição da contagem
- Sangria (retirada) com revisão
- Fechamento do caixa e cálculo de saldo
- Banco de dados em memória
- Documentação Swagger disponível em `/api/docs`

## Estrutura do Projeto
- `src/routes`: Rotas da API
- `src/controllers`: Lógica dos endpoints
- `src/services`: Regras de negócio e autenticação
- `src/models`: Modelos e banco de dados em memória
- `src/middleware`: Middleware de autenticação JWT
- `resources`: Documentação Swagger

## Endpoints Principais
- **Usuários**
  - `POST /api/users/register` — Cadastro de usuário
  - `POST /api/users/login` — Login e obtenção de token JWT
- **Contagem de Caixa**
  - `POST /api/caixa/iniciar` — Iniciar contagem
  - `PUT /api/caixa/{id}/denominacoes` — Atualizar denominações
  - `POST /api/caixa/{id}/finalizar` — Finalizar contagem
  - `GET /api/caixa/{id}/revisar` — Revisar contagem
  - `GET /api/caixa/{id}/total` — Calcular total
- **Sangria**
  - `POST /api/sangria/iniciar` — Iniciar sangria
  - `PUT /api/sangria/{id}/denominacoes` — Atualizar denominações
  - `POST /api/sangria/{id}/finalizar` — Finalizar sangria
  - `GET /api/sangria/{id}/revisar` — Revisar sangria
  - `GET /api/sangria/{id}/total` — Calcular total
- **Fechamento**
  - `POST /api/fechamento/finalizar` — Finalizar fechamento
  - `GET /api/fechamento/resultado` — Resultado final

## Como rodar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor:
   ```bash
   npm start
   ```
3. Acesse a documentação Swagger em [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## Autenticação
- Após login, inclua o token JWT no header `Authorization`:
  ```
  Authorization: Bearer <token>
  ```

## Observações
- Todos os dados são armazenados em memória (não persistem após reiniciar o servidor).
- Para produção, configure o segredo JWT via variável de ambiente.
- Para mais detalhes dos endpoints e modelos, consulte o arquivo `resources/swagger.json` ou a interface Swagger.
