# Hotfix and Branch Strategy

This document defines the production hotfix workflow and branch structure to minimize downtime and prevent environment drift.

## Branch Structure

- **main**: Production truth. Deployed directly to PROD. All releases originate here.
- **develop**: Integration branch for staged feature development. Deployed to staging/UAT.
- **feature/*** and **fix/***: Developer branches for feature work and routine fixes. Merged via PR into develop first.

## Production Hotfix Workflow

When an urgent issue requires immediate production fix:

### 1. Create hotfix branch from main

```bash
git checkout main
git pull origin main
git checkout -b hotfix/brief-issue-description
```

### 2. Apply fix and validate locally

```bash
# Make necessary code changes
cd backend
npm run typecheck
npm test
npm run build
cd ..
npm run test:ui:smoke
```

### 3. Commit with clear message

```bash
git commit -m "fix: concise description of the issue and fix

Details about the production impact and root cause.
"
```

### 4. Push and deploy directly to PROD

```bash
git push origin hotfix/brief-issue-description
# Merge to main and deploy via your deployment pipeline
```

### 5. Cherry-pick fix into lower branches (same commit)

**Critical:** Use the exact same commit, not a new one. This prevents merge drift.

```bash
# Cherry-pick into develop
git checkout develop
git pull origin develop
git cherry-pick <commit-hash>
git push origin develop

# If other release branches exist, cherry-pick there too
git checkout release/v1.x
git pull origin release/v1.x
git cherry-pick <commit-hash>
git push origin release/v1.x
```

### 6. Close hotfix branch

```bash
git branch -d hotfix/brief-issue-description
git push origin --delete hotfix/brief-issue-description
```

## Why This Works

- **Single source of truth**: main is always PROD, avoiding "works in prod but not in lower envs" drift
- **Fastest recovery**: no merge commit delays; fix deploys immediately
- **Conflict prevention**: cherry-picked commits preserve lineage and reduce merge conflicts
- **Auditable**: same commit hash across all branches makes debugging and rollback clear

## When NOT to hotfix

- Code requires extensive testing or architectural review → merge into develop first and deploy normally
- Multiple related changes needed → bundle into a feature branch
- Configuration-only changes → use env-based overrides, do not commit

## Rollback procedure

If hotfix causes worse problems:

```bash
git revert <commit-hash>
git push origin main
# Deploy revert immediately
# Then cherry-pick the revert into develop, release branches, etc.
```

## Related Documentation

- [Contributing Guidelines](./CONTRIBUTING.md) — PR approval flow
- [Testing Guide](./TESTING.md) — Required checks before commit
