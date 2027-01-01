.DEFAULT_GOAL := help

PNPM ?= pnpm
COMPOSER ?= composer
PHP ?= php

WEB_DIR := apps/web
API_DIR := apps/api

WEB := $(PNPM) --filter ./$(WEB_DIR)
API := $(COMPOSER) --working-dir=$(API_DIR)

.PHONY: help install install-web install-api
.PHONY: dev dev-web dev-api
.PHONY: build lint format format-check check
.PHONY: test test-web test-api test-unit test-integration

help:
	@echo "Miniature Inventory - Development Commands"
	@echo ""
	@echo "  make install           Install all dependencies"
	@echo "  make dev               Start both applications"
	@echo "  make dev-web           Start the frontend"
	@echo "  make dev-api           Start the PHP API"
	@echo "  make build             Build the frontend"
	@echo "  make lint              Lint the frontend"
	@echo "  make format            Format frontend code"
	@echo "  make format-check      Check frontend formatting"
	@echo "  make test              Run all tests"
	@echo "  make test-web          Run frontend tests"
	@echo "  make test-api          Run API tests"
	@echo "  make test-unit         Run API unit tests"
	@echo "  make test-integration  Run API integration tests"
	@echo "  make check             Run all quality checks"

# Dependencies

install: install-web install-api

install-web:
	$(PNPM) install

install-api:
	$(API) install

# Development

dev:
	$(MAKE) -j2 dev-web dev-api

dev-web:
	$(WEB) run dev

dev-api:
	cd $(API_DIR) && $(PHP) -S 127.0.0.1:8080 \
		-t public public/index.php

# Build

build:
	$(WEB) run build

# Code quality

lint:
	$(WEB) run lint

format:
	$(WEB) run format

format-check:
	$(WEB) run format:check

check: lint format-check test build

# Tests

test: test-web test-api

test-web:
	$(WEB) run test

test-api:
	$(API) test

test-unit:
	$(API) test:unit

test-integration:
	$(API) test:integration