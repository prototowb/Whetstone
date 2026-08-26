# Workflows

<!-- proto-gear:capability-index begin -->

## Available Workflows (1)

_Auto-generated from `metadata.yaml`. Hand-edits inside this block are overwritten by `pg sync-indexes`._

### Security Review Sign-off

- **ID**: `workflows/security-review`
- **File**: `security-review/WORKFLOW.md`
- **Version**: 0.1.0
- **Status**: beta
- **Category**: security
- **Description**: Review a release candidate's security findings and record the mandatory human security sign-off before it ships.
- **Tags**: security, appsec, review, release, sign-off, approval
- **Triggers**: "security sign-off", "security review", "appsec approval", "vulnerability sign-off", "clear security for release"
- **Contexts**: When a release candidate is built and open security findings must be cleared before it ships
- **Dependencies**: optional: `workflows/release`; suggested: `skills/security`
- **Agent roles**: Security Agent, Release Manager Agent
- **Steps**: 4
- **Estimated duration**: 20-40 minutes

<!-- proto-gear:capability-index end -->
