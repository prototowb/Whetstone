# Workflows

<!-- proto-gear:capability-index begin -->

## Available Workflows (1)

_Auto-generated from `metadata.yaml`. Hand-edits inside this block are overwritten by `pg sync-indexes`._

### Production Deploy

- **ID**: `workflows/deploy`
- **File**: `deploy/WORKFLOW.md`
- **Version**: 0.1.0
- **Status**: beta
- **Category**: devops
- **Description**: Promote a validated change to production behind a mandatory human approval gate, then verify and record it.
- **Tags**: devops, deploy, release, production, approval, sre
- **Triggers**: "deploy to production", "production deploy", "promote to prod", "ship to prod", "prod approval"
- **Contexts**: When a validated change is ready to promote to production and needs approval
- **Dependencies**: optional: `workflows/release`; suggested: `workflows/incident-response`
- **Agent roles**: DevOps Agent, Release Manager Agent
- **Steps**: 5
- **Estimated duration**: 15-45 minutes

<!-- proto-gear:capability-index end -->
