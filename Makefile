.PHONY: dev api web install seed test lint clean

# Run both API and frontend in parallel
dev:
	$(MAKE) -j2 api web

api:
	cd api && uvicorn app.main:app --reload --port 8000

web:
	cd web && npm run dev

install:
	cd api && pip install -r requirements.txt
	cd web && npm install

seed:
	cd api && python -m app.seed

test:
	cd api && pytest -v
	cd web && npm test

lint:
	cd api && ruff check . && ruff format --check .
	cd web && npm run lint

gen-api:
	cd web && npm run gen:api

clean:
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	rm -rf api/*.db
	rm -rf web/.next
