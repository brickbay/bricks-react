.PHONY: install typecheck build build-test test check clean site site-build site-serve site-test

PORT ?= 8080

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

clean:
	rm -rf dist .test-build _site

site-build:
	node scripts/build-site.mjs

site-serve: site-build
	python3 -m http.server $(PORT) --directory _site

site: site-serve

site-test: build-test
	node --test .test-build/tests/site.test.js
