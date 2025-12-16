# Node.js REST API Test Task

Тестове завдання реалізоване на Express.js + Sequelize (SQLite).

## Посилання
- **GitHub Repository:** https://github.com/RomanZastavnyi/movie-app
- **DockerHub Image:** https://hub.docker.com/r/rzyi/movie-app-task

## Інструкція із запуску

Запуск програми відбувається в один рядок. 
Сервер буде доступний локально на порту **8000**, який перенаправляється на внутрішній порт контейнера **8050**.

```bash
docker run --name movies -p 8000:8050 -e APP_PORT=8050 myname/node-test-task:latest