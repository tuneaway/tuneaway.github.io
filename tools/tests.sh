#!/usr/bin/env bash
# Tous les tests, en trois morceaux lancés ensemble. Usage : bash tools/tests.sh
cd "$(dirname "$0")/.."; T=$(mktemp -d); P=()
for i in 1 2 3; do npx vitest run --shard=$i/3 --maxWorkers=3 > "$T/$i.log" 2>&1 & P+=($!); done
K=0; for p in "${P[@]}"; do wait $p || K=1; done
grep -hE "^ +(×|FAIL)|AssertionError|Error: |Tests  |❯ tests/.*:[0-9]+" "$T"/*.log | grep -v "AbortError" | awk '!s[$0]++' | head -${1:-60}; rm -rf "$T"; exit $K
