# Football Stats API — Desenvolvimento Web I (Momento 2)

*Universidade da Maia (UMAIA)* — Licenciatura em Informática (1.º Semestre, 2026/2027)  
*Organização GitHub:* ⁠ inf26dw1g05V2 ⁠  
*Repositório GitHub:* [https://github.com/inf26dw1g05V2/football-stats](https://github.com/inf26dw1g05V2/football-stats)  
*Docker Hub:* [⁠ inf26dw1g05/football-api ⁠](https://hub.docker.com/r/inf26dw1g05/football-api) | [⁠ inf26dw1g05/football-db ⁠](https://hub.docker.com/r/inf26dw1g05/football-db)

### Elementos do Grupo (⁠ inf26dw1g05 ⁠)
•⁠  ⁠*Fábio Santos* — A049326
•⁠  ⁠*Tiago Loureiro* — A050198
•⁠  ⁠*Iury Gomes* — A050087

---

## 1. Descrição do Projeto e Arquitetura

O *Football Stats API* é um serviço Web RESTful desenvolvido segundo a abordagem Design-first (especificado inicialmente em *OpenAPI 3.0*), dedicado à gestão e consulta de estatísticas de futebol europeu.

A solução encontra-se totalmente contentorizada através do *Docker Engine* e orquestrada via *Docker Compose* numa arquitetura multi-container isolada:
•⁠  ⁠*⁠ football_mysql ⁠ (⁠ inf26dw1g05/football-db ⁠):* Servidor de base de dados *MySQL 8.0*, pré-configurado com scripts SQL ordenados (⁠ 01-estrutura.sql ⁠ a ⁠ 05-estatistica.sql ⁠) que criam o schema ⁠ football_stats ⁠ e carregam automaticamente mais de 30 registos por tabela no arranque inicial.
•⁠  ⁠*⁠ football_node_api ⁠ (⁠ inf26dw1g05/football-api ⁠):* Servidor aplicacional em *Node.js (Express)* gerado a partir do contrato OpenAPI 3.0, responsável pela validação de pedidos, execução de queries SQL e disponibilização das respostas em formato *JSON* e da interface interativa *Swagger UI*.

---

## 2. Modelo de Dados e Recursos Disponibilizados

A base de dados relacional ⁠ football_stats ⁠ é composta por *4 recursos principais, cumprindo as cardinalidades **1:n* e *m:n*:

| Recurso | Endpoint Base | Descrição | Relações |
| :--- | :--- | :--- | :--- |
| *Clubs* | ⁠ /clubs ⁠ | Gestão de clubes europeus (94 registos iniciais). | Relação *1:n* com ⁠ players ⁠ e ⁠ matches ⁠. |
| *Players* | ⁠ /players ⁠ | Gestão de jogadores inscritos nos clubes (94 registos iniciais). | Pertence a um clube (⁠ club_id ⁠); relação *m:n* com ⁠ matches ⁠ via ⁠ player_stats ⁠. |
| *Matches* | ⁠ /matches ⁠ | Registo de partidas disputadas entre clube visitado e visitante (30 registos iniciais). | Referencia ⁠ home_club_id ⁠ e ⁠ away_club_id ⁠ (⁠ clubs ⁠). |
| *Player Stats* | ⁠ /playerstats ⁠ | Estatísticas individuais de desempenho de cada jogador por jogo (36 registos iniciais). | Tabela associativa (*m:n*) entre ⁠ players ⁠ e ⁠ matches ⁠. |

### Operações CRUD e Códigos de Estado HTTP
Todos os recursos suportam os métodos principais do protocolo HTTP (*GET, **POST, **PUT, **DELETE), devolvendo representações em **JSON* e códigos semânticos adequados (⁠ 200 OK ⁠, ⁠ 201 Created ⁠, ⁠ 400 Bad Request ⁠, ⁠ 404 Not Found ⁠, ⁠ 500 Internal Server Error ⁠).

---

## 3. Instalação e Execução (Docker)

### Pré-requisitos
•⁠  ⁠*Docker Desktop* (ou Docker Engine + Docker Compose) instalado e em execução.
•⁠  ⁠*Aplicação Postman Desktop* instalada (necessária para importar a coleção e testar diretamente os endpoints em ⁠ localhost ⁠).

### Passos para arrancar a aplicação
1.⁠ ⁠Clonar ou descarregar este repositório e abrir um terminal na pasta raiz do projeto (⁠ football-stats/ ⁠).
2.⁠ ⁠Executar o comando de orquestração dos containers:
   ```bash
   docker compose up -d
