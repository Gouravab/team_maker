# Auto Team Generator

A real-time team generator with Spring Boot backend, React frontend, Redis presence, PostgreSQL persistence, and Docker-based deployment.

## Structure

- `backend/` - Spring Boot core application
- `frontend/` - React + Vite UI
- `infra/` - Docker deployment files
- `docs/` - optional docs and architecture notes

## Run locally

### Backend
```bash
cd backend
mvn clean package
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Docker
```bash
cd infra/scripts
sh start.sh
```
