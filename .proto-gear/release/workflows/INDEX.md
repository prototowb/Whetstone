# Workflows

<!-- proto-gear:capability-index begin -->

## Available Workflows (1)

_Auto-generated from `metadata.yaml`. Hand-edits inside this block are overwritten by `pg sync-indexes`._

### Release Go/No-Go

- **ID**: `workflows/go-no-go`
- **File**: `go-no-go/WORKFLOW.md`
- **Version**: 0.1.0
- **Status**: beta
- **Category**: release-management
- **Description**: Verify a release candidate's cross-discipline readiness (pg release) and record the human go decision before it ships.
- **Tags**: release, pm, go-no-go, readiness, sign-off, approval
- **Triggers**: "go no go", "go/no-go", "release decision", "ship it", "release readiness decision"
- **Contexts**: When a release candidate's scope is frozen and a human must decide whether it ships
- **Dependencies**: optional: `workflows/release`; suggested: `commands/generate-changelog`
- **Agent roles**: Release Manager Agent, Release Coordinator Agent
- **Steps**: 4
- **Estimated duration**: 15-30 minutes

<!-- proto-gear:capability-index end -->
