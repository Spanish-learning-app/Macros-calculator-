#!/bin/bash
# All browser tests on a frozen copy of the last commit, four screen types at the same time.
# It serves the copy itself and compares every served file with the commit, so a server left over
# from earlier can never be tested by mistake (MISTAKES M-23).
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1
PORT="${PORT:-4186}"
OUT="${OUT:-$(mktemp -d)}"
CONFIG="pw-release.config.js"
mkdir -p "$OUT/copy"
git archive HEAD app | tar -x -C "$OUT/copy"
http-server "$OUT/copy/app" -p "$PORT" -a 127.0.0.1 -c-1 -s &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null; rm -f "$CONFIG"' EXIT
sleep 2
kill -0 "$SERVER" 2>/dev/null || { echo "Port $PORT is taken: nothing was tested."; exit 1; }
while read -r file; do
  want=$(git show "HEAD:$file" | sha256sum)
  got=$(curl -s "http://127.0.0.1:$PORT/${file#app/}" | sha256sum)
  [ "$want" = "$got" ] || { echo "WRONG BUILD on port $PORT: $file is not the commit's. Nothing was tested."; exit 1; }
done < <(git ls-tree -r --name-only HEAD app)
echo "Testing commit $(git log -1 --format=%h). Logs: $OUT"
sed "s#4173#$PORT#g" playwright.config.js > "$CONFIG"
JOBS=()
for screen in phone phone-dark small desktop; do
  npx playwright test --config "$CONFIG" --project "$screen" --trace off --workers 1 \
    --output "$OUT/results-$screen" > "$OUT/$screen.log" 2>&1 &
  JOBS+=("$!")
done
FAILED=0
for job in "${JOBS[@]}"; do wait "$job" || FAILED=1; done
for screen in phone phone-dark small desktop; do
  echo "== $screen"
  grep -E "^\s+[0-9]+ (passed|failed|skipped|flaky)|✘" "$OUT/$screen.log"
  if ! grep -qE "^\s+[0-9]+ passed" "$OUT/$screen.log"; then
    echo "NOTHING RAN on $screen:"; head -3 "$OUT/$screen.log"; FAILED=1
  fi
done
[ "$FAILED" = 0 ] && echo "ALL SCREENS PASSED" || echo "NOT PASSED"
exit "$FAILED"
