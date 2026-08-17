# Public Recovery Baseline

This branch is a public, non-sensitive build baseline prepared for a possible
maintenance pilot. It does not grant maintenance authority or restart the
hosted service.

## Reproducible Toolchain

- Node.js 18.20.8
- Yarn 1.22.22
- Immutable install from the committed Yarn v1 lockfile
- Prisma client generation, Next.js lint, and production build
- Ubuntu 22.04 runner with read-only repository permissions

Run the same checks locally:

```bash
npm install --global yarn@1.22.22
node scripts/verify-public-recovery.mjs
yarn install --frozen-lockfile --non-interactive
yarn lint
yarn build
```

## Credential Boundary

The CI values for the database URL and NextAuth secret are non-production
placeholders used only to satisfy build-time schema validation. The workflow
does not connect to production services, seed a database, publish packages,
deploy, or access repository secrets.

Any credential rotation or historical-secret remediation must stay in a
private owner-reviewed channel and is intentionally excluded from this branch.

## Authority Boundary

This branch may be hosted in a zero-Star fork to obtain CI evidence. A fork
does not inherit upstream Stars and does not imply ownership, collaborator
access, adoption, or endorsement by the original maintainer.
