# Project Structure

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [LWC Architecture](./lwc_architecture.md) - Frontend component architecture
- [Apex Controllers](./apex_controllers.md) - Backend controller patterns
- [Database Schema](./database_schema.md) - Salesforce objects and fields
- [Creating LWC Components](../SOP/creating_lwc_components.md) - Component creation guide

---

## Table of Contents
1. [Overview](#overview)
2. [Directory Structure](#directory-structure)
3. [Key Directories](#key-directories)
4. [Salesforce DX Configuration](#salesforce-dx-configuration)
5. [Naming Conventions](#naming-conventions)
6. [Deployment](#deployment)
7. [Version Control](#version-control)

---

## Overview

This document describes the structure and organization of the Agent Force POC Salesforce project.

## Directory Structure

```
agentforcepoc/
├── .agent/                          # Documentation folder
│   ├── Tasks/                       # Task and implementation plans
│   ├── System/                      # System architecture docs
│   ├── SOP/                         # Standard operating procedures
│   ├── README.md                    # Documentation index
│   └── Prompts.md                   # User prompt log
├── .claude/                         # Claude CLI configuration
│   └── commands/                    # Custom CLI commands
├── force-app/                       # Main Salesforce source directory
│   └── main/
│       └── default/
│           ├── lwc/                 # Lightning Web Components
│           │   ├── helloWorld/
│           │   └── helloWorldTutorial/
│           ├── classes/             # Apex classes
│           │   └── HelloWorldController.cls
│           ├── triggers/            # Apex triggers
│           ├── objects/             # Custom objects
│           ├── tabs/                # Custom tabs
│           ├── flexipages/          # Lightning pages
│           ├── applications/        # Lightning applications
│           ├── permissionsets/      # Permission sets
│           └── staticresources/     # Static resources
├── config/                          # Org configuration
├── scripts/                         # Utility scripts
├── manifest/                        # Package manifests
├── .sfdx/                           # Salesforce DX metadata
├── sfdx-project.json                # SFDX project configuration
├── package.json                     # Node.js dependencies
└── README.md                        # Main project README
```

## Key Directories

### `/force-app/main/default/`

This is the main source directory for all Salesforce metadata following the Salesforce DX project structure.

#### `/force-app/main/default/lwc/`
Contains all Lightning Web Components:
- **helloWorld**: Basic component (existing)
- **helloWorldTutorial**: Advanced tutorial component demonstrating LWC capabilities

#### `/force-app/main/default/classes/`
Contains all Apex classes:
- **HelloWorldController**: Backend controller for LWC components

### `/.agent/`

Internal documentation folder containing:
- **Tasks/**: Implementation plans and PRDs
- **System/**: Architecture and system documentation
- **SOP/**: Best practices and procedures
- **Prompts.md**: Log of user requests

### `/.claude/`

Claude CLI configuration:
- **commands/**: Custom skill configurations for workflow automation

## Salesforce DX Configuration

### sfdx-project.json

```json
{
  "packageDirectories": [
    {
      "path": "force-app",
      "default": true
    }
  ],
  "name": "agentforcepoc",
  "namespace": "",
  "sfdcLoginUrl": "https://login.salesforce.com",
  "sourceApiVersion": "65.0"
}
```

**Note**: While the project uses API version 65.0, all new components are created with API version 64.0 as per team conventions.

## Naming Conventions

### Lightning Web Components
- Folder name: camelCase (e.g., `helloWorldTutorial`)
- Component files: match folder name
  - `componentName.html` - Template
  - `componentName.js` - JavaScript controller
  - `componentName.css` - Styles (optional)
  - `componentName.js-meta.xml` - Metadata configuration

### Apex Classes
- Class name: PascalCase (e.g., `HelloWorldController`)
- Files:
  - `ClassName.cls` - Apex code
  - `ClassName.cls-meta.xml` - Metadata configuration

## Deployment

### Connected Orgs
- **agentforcepoc**: Main development org
- **apexcode**: DevHub org

### Deployment Commands

```bash
# Deploy specific component
sf project deploy start --source-dir force-app/main/default/lwc/componentName --target-org agentforcepoc

# Deploy Apex class
sf project deploy start --source-dir force-app/main/default/classes --target-org agentforcepoc

# Deploy multiple metadata types
sf project deploy start --source-dir force-app/main/default/lwc --source-dir force-app/main/default/classes --target-org agentforcepoc
```

## Version Control

The project uses Git for version control with the following key files:

- `.gitignore`: Excludes build artifacts, logs, and local config
- `.forceignore`: Excludes metadata from Salesforce deployments

---

[← Back to Documentation Index](../README.md)
