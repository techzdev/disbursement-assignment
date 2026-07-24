.PHONY: help dev up down logs build test lint clean

help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev: ## Start development environment
	docker-compose up -d
	@echo "Frontend: http://localhost:3000"
	@echo "Backend API: http://localhost:8000"
	@echo "API Docs: http://localhost:8000/docs"

up: ## Start all services
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## View logs from all services
	docker-compose logs -f

logs-backend: ## View backend logs
	docker-compose logs -f backend

logs-frontend: ## View frontend logs
	docker-compose logs -f frontend

build: ## Build all Docker images
	docker-compose build

build-backend: ## Build backend image
	docker-compose build backend

build-frontend: ## Build frontend image
	docker-compose build frontend

test-backend: ## Run backend tests
	cd backend && pytest -v

test-frontend: ## Run frontend tests
	cd frontend && npm test

test: test-backend test-frontend ## Run all tests

lint-backend: ## Lint backend code
	cd backend && black app tests && ruff check app tests

lint-frontend: ## Lint frontend code
	cd frontend && npm run lint

lint: lint-backend lint-frontend ## Lint all code

clean: ## Remove all containers, volumes, and images
	docker-compose down -v --rmi all
	docker system prune -f

db-shell: ## Open PostgreSQL shell
	docker-compose exec postgres psql -U postgres -d disbursement

redis-cli: ## Open Redis CLI
	docker-compose exec redis redis-cli

backend-shell: ## Open backend shell
	docker-compose exec backend bash

frontend-shell: ## Open frontend shell
	docker-compose exec frontend sh

restart: ## Restart all services
	docker-compose restart

restart-backend: ## Restart backend
	docker-compose restart backend

restart-frontend: ## Restart frontend
	docker-compose restart frontend
