.PHONY: dev backend frontend install clean

# Development
dev:
	@echo "Starting backend and frontend..."
	@make backend & make frontend

backend:
	cd backend && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

frontend:
	cd frontend && npm run dev

# Setup
install:
	cd backend && python -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt
	cd frontend && npm install

# Production
build:
	cd frontend && npm run build

# Docker
up:
	docker compose up --build

down:
	docker compose down

clean:
	rm -rf backend/.venv backend/__pycache__ frontend/node_modules frontend/dist
