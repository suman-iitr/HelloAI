# Agent Force POC - Salesforce Project

A Salesforce application demonstrating Lightning Web Components (LWC), Apex, and Agent Force capabilities.

## Project Overview

This project contains Lightning Web Components and Apex classes showcasing various Salesforce development patterns and best practices.

## Components

### HelloWorld Tutorial Component

**Location**: `force-app/main/default/lwc/helloWorldTutorial/`

A comprehensive tutorial component demonstrating 15+ LWC capabilities including:
- Property decorators (@api, @wire)
- Reactive properties and computed properties
- Two-way data binding
- Event handling (standard and custom)
- Conditional and list rendering
- Lifecycle hooks
- Apex integration (wire and imperative)
- Navigation patterns
- Lightning base components (datatable, combobox, cards, tabs, etc.)
- Error handling and toast notifications
- SLDS styling

**Usage**: Add to Home Page, App Page, or Record Page via Lightning App Builder.

### Apex Controller

**Location**: `force-app/main/default/classes/HelloWorldController.cls`

Backend controller providing:
- Account data retrieval (cacheable)
- Account creation and updates
- User information access
- Bulk operations
- Comprehensive error handling

## Getting Started

### Prerequisites

- Salesforce CLI installed
- VS Code with Salesforce Extension Pack
- Access to Salesforce org

### Deploy to Org

```bash
# Authorize org
sf org login web --alias agentforcepoc

# Deploy all metadata
sf project deploy start --source-dir force-app --target-org agentforcepoc

# Or deploy specific component
sf project deploy start --source-dir force-app/main/default/lwc/helloWorldTutorial --target-org agentforcepoc
```

### Add Component to Page

1. Open your Salesforce org
2. Navigate to Setup > Lightning App Builder
3. Edit or create a Home Page or App Page
4. Find "helloWorldTutorial" in the custom components section
5. Drag and drop onto the page
6. Save and activate

## Project Structure

```
force-app/
└── main/
    └── default/
        ├── lwc/                    # Lightning Web Components
        │   ├── helloWorld/
        │   └── helloWorldTutorial/
        ├── classes/                # Apex Classes
        │   └── HelloWorldController.cls
        └── [other metadata]
```

## Documentation

Comprehensive documentation is available in the `.agent/` folder:

- **[.agent/README.md](.agent/README.md)** - Documentation index
- **[.agent/System/](.agent/System/)** - Architecture and system docs
- **[.agent/SOP/](.agent/SOP/)** - Best practices and procedures

## How Do You Plan to Deploy Your Changes?

Do you want to deploy a set of changes, or create a self-contained application? Choose a [development model](https://developer.salesforce.com/tools/vscode/en/user-guide/development-models).

## Configure Your Salesforce DX Project

The `sfdx-project.json` file contains useful configuration information for your project. See [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm) in the _Salesforce DX Developer Guide_ for details about this file.

## Read All About It

- [Salesforce Extensions Documentation](https://developer.salesforce.com/tools/vscode/)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)
