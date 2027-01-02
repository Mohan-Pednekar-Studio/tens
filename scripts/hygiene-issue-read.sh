# Shared read fence for the legacy deterministic issue hygiene scripts.
# A GraphQL error is not proof of absence. Only an explicit REST HTTP 404
# from the verified public TENS repository is classified as missing.
issue_state() {
  local num=$1 state repo response status=0
  if state=$(gh issue view "$num" --json state --jq '.state'); then
    case "$state" in OPEN|CLOSED) printf '%s\n' "$state"; return 0 ;; esac
    echo "Issue #$num: invalid issue state — refusing writes." >&2
    return 2
  fi
  # Guarded dry-run and live jobs both verify this repository before treating
  # a fallback 404 as a genuine missing issue. A failed API read is not 404.
  repo=$(gh api --method GET repos/Mohan-Pednekar-Studio/tens) || return 2
  if ! printf '%s' "$repo" | node -e 'const a=JSON.parse(require("fs").readFileSync(0,"utf8")); if(a.id!==342028987||a.full_name!=="Mohan-Pednekar-Studio/tens"||a.private!==false)process.exit(1)'; then
    echo "Issue #$num: repository identity could not be verified." >&2; return 2
  fi
  response=$(gh api --method GET --include "repos/Mohan-Pednekar-Studio/tens/issues/$num" 2>/dev/null) || status=$?
  if [ "$status" -eq 1 ] && printf '%s' "$response" | node -e 'const t=require("fs").readFileSync(0,"utf8"),m=t.match(/\r?\n\r?\n/);if(!m||!/^HTTP\/[0-9.]+ 404(?: |$)/.test(t.split(/\r?\n/)[0]))process.exit(1);const j=JSON.parse(t.slice(m.index+m[0].length));if(j.message!=="Not Found")process.exit(1)'; then
    printf '%s\n' MISSING; return 0
  fi
  echo "Issue #$num: lookup failed without an explicit verified HTTP 404 — refusing writes." >&2
  return 2
}

# Reject read errors before interpreting labels or deciding to add a comment.
issue_labels() {
  local num=$1 labels state
  if labels=$(gh issue view "$num" --json labels --jq '.labels[].name'); then
    printf '%s\n' "$labels"; return 0
  fi
  state=$(issue_state "$num") || return 2
  if [ "$state" = MISSING ]; then return 3; fi
  echo "Issue #$num: label read failed — refusing writes." >&2; return 2
}
