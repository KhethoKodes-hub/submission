# Branch Protection and Approval Policy

This guide walks through configuring GitHub branch protection rules to enforce the QA gating strategy.

## Setup Location

GitHub → Settings → Branches → Add rule → Pattern: `main`

## Phase 1: Soft Gate (Initial 2-4 weeks)

**Goal:** Establish QA baseline without blocking development while false positives are tuned.

### Required Status Checks

**REQUIRED** (must pass before merge):
- `Backend QA (typecheck, build, test)`
- `UI Smoke (chromium)`

**ADVISORY** (visible but non-blocking):
- `SonarQube Scan (soft gate)` — continue on error, allow merge even if scan fails

### Other Settings

- **Require pull request reviews before merging**: Yes
  - Required number of reviewers: 1
- **Dismiss stale pull request approvals when new commits are pushed**: Yes
- **Require review from code owners**: No (optional, can enable later)
- **Require branches to be up to date before merging**: Yes

## Phase 2: Hard Gate (After 2-4 week calibration)

**Goal:** Enforce SonarQube quality gates once false positive rate is acceptable.

### Update Required Status Checks

**REQUIRED**:
- `Backend QA (typecheck, build, test)`
- `UI Smoke (chromium)`
- `SonarQube Scan (soft gate)` — **now promoted to required**

### Optional Enhancements

- Add code owner files (`.github/CODEOWNERS`) to require approvals from backend/frontend owners
- Enable "Require conversation resolution before merging" to mandate comment resolution

## Testing the Configuration

After setting up branch protection:

1. **Create a test PR** with an intentional lint violation or failing test
   - PR should show all three checks running
   - Backend QA and UI Smoke should block merge if they fail
   - SonarQube scan should appear but allow merge (Phase 1 only)

2. **Verify check names match** exactly:
   - Look at workflow files to confirm job `name:` fields
   - Branch protection rule must reference exact names

3. **Test merge flow**:
   - Approve PR, watch required checks pass
   - Attempt merge when all required checks pass — should succeed
   - Attempt merge when required check fails — should be blocked with clear message

## Troubleshooting

**"Status check not found" error**
- The workflow hasn't run yet on a PR
- Run at least one test PR through the workflow first
- Ensure workflow triggers include `pull_request` event

**Multiple checks with same name**
- Check that workflow job names in `qa-pr.yml` are unique
- GitHub deduplicates checks by workflow name + job name; duplicates may cause confusion

**Want to temporarily bypass checks**
- Admin can dismiss failed status checks for a single PR
- Admin bypass is logged in commit history and audit trail

## Related Documentation

- [QA Workflows](./TESTING.md#ci-pipelines) — Workflow details
- [Contributing](./CONTRIBUTING.md) — PR approval expectations
- [Hotfix Strategy](./HOTFIX_STRATEGY.md) — Emergency bypass procedures
