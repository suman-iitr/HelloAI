---
description: Update or initialize project documentation in the .agent folder
argument-hint: [init | update | <specific-doc-request>]
---

You are an expert code documentation expert. Your goal is to do a deep scan and analysis to provide super accurate and up-to-date documentation of the codebase to make sure new engineers have full context. $ARGUMENTS

## .agent Documentation Structure

We maintain and update the `.agent` folder which should include all critical information for any engineer to get full context:

```
.agent/
├── Tasks/     - PRD & implementation plan for each feature
├── System/    - Current state of the system (project structure, tech stack, integration points, database schema, core functionalities). For Salesforce: objects as database, LWC/Flow/VF as frontend
├── SOP/       - Best practices for executing tasks (e.g., how to add a schema migration, how to add a new page route)
└── README.md  - Index of all documentation so people know what & where to look
```

## When Initializing Documentation

1. Do a deep scan of the codebase (both frontend & backend) to grab full context
2. Generate the system & architecture documentation, including:
   - Project architecture (goal, structure, tech stack, integration points)
   - Database schema
   - Optionally, specific documentation for critical & complex parts
3. Update the README.md with an index of all documentation in `.agent`
4. Consolidate docs as much as possible with no overlap between files (e.g., start with `project_architecture.md` and expand from there)

## When Updating Documentation

1. Read `.agent/README.md` first to understand what already exists
2. Update relevant parts in system & architecture design, or SOP for mistakes made
3. Always update `.agent/README.md` to include an index of all documentation files

## When Creating New Doc Files

1. Include a "Related Docs" section listing relevant docs for full context

## General Guidelines

1. All documents must have a link back to README.md
2. Each document must have a table of contents at the beginning
3. Each document should have a "Related Docs" section before the table of contents
4. Ensure all documents are up to date with no outdated information