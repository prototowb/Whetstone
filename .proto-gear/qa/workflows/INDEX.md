# Workflows

<!-- proto-gear:capability-index begin -->

## Available Workflows (1)

_Auto-generated from `metadata.yaml`. Hand-edits inside this block are overwritten by `pg sync-indexes`._

### QA Release Sign-off

- **ID**: `workflows/release-signoff`
- **File**: `release-signoff/WORKFLOW.md`
- **Version**: 0.1.0
- **Status**: beta
- **Category**: qa
- **Description**: Verify a release candidate against the QA queue and record the human QA sign-off before it ships.
- **Tags**: qa, testing, release, sign-off, approval
- **Triggers**: "qa sign-off", "release sign-off", "sign off release", "qa approval"
- **Contexts**: When a release candidate is built and QA must verify it before it ships
- **Dependencies**: optional: `workflows/release`; suggested: `skills/testing`
- **Agent roles**: QA Agent, Release Manager Agent
- **Steps**: 4
- **Estimated duration**: 20-40 minutes

<!-- proto-gear:capability-index end -->
