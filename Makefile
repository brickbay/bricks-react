.PHONY: install typecheck build build-test test check

install:
	npm install

typecheck:
	npm run typecheck

build:
	npm run build

build-test:
	npm run build:test

test:
	npm test

check: typecheck test build
