# Agent Force POC - Documentation Index

**Project**: Agent Force POC
**Last Updated**: 2025-12-31
**Maintained by**: JZ

## Overview

This repository contains a Salesforce application built using Apex, Lightning Web Components (LWC), and other Salesforce technologies. This documentation provides comprehensive information about the system architecture, best practices, and task tracking.

## Documentation Structure

All documentation is organized into three main categories:

### 📋 Tasks (`./Tasks/`)
Contains Product Requirements Documents (PRDs) and implementation plans for each feature or task.

- **[todo_1.md](./Tasks/todo_1.md)** - Advanced HelloWorld LWC Tutorial Component

### 🏗️ System (`./System/`)
Documents the current state of the system including project structure, tech stack, integration points, and core functionalities.

- **[project_structure.md](./System/project_structure.md)** - Overall project structure and organization
- **[lwc_architecture.md](./System/lwc_architecture.md)** - LWC component architecture and patterns
- **[apex_controllers.md](./System/apex_controllers.md)** - Apex controller patterns and integration

### 📚 SOP (Standard Operating Procedures) (`./SOP/`)
Best practices and step-by-step guides for common development tasks.

- **[creating_lwc_components.md](./SOP/creating_lwc_components.md)** - How to create new LWC components
- **[apex_best_practices.md](./SOP/apex_best_practices.md)** - Apex coding best practices and patterns

### 📝 Project Logs
- **[Prompts.md](./Prompts.md)** - Log of all user prompts and requests organized by date

## Quick Start

1. **New to the project?** Start with [project_structure.md](./System/project_structure.md)
2. **Building a component?** See [creating_lwc_components.md](./SOP/creating_lwc_components.md)
3. **Working with Apex?** Check [apex_controllers.md](./System/apex_controllers.md) and [apex_best_practices.md](./SOP/apex_best_practices.md)

## Key Components

### Lightning Web Components
- **helloWorldTutorial** - Comprehensive tutorial component showcasing LWC capabilities
- **helloWorld** - Basic hello world component

### Apex Classes
- **HelloWorldController** - Backend controller for helloWorldTutorial component

## Tech Stack

- **API Version**: 64.0
- **Framework**: Lightning Web Components (LWC)
- **Backend**: Apex
- **Styling**: Salesforce Lightning Design System (SLDS)
- **Testing**: Jest (for LWC unit tests)

## Contributing

When making changes to the codebase:

1. Document your work in the appropriate `.agent/` folder
2. Update this README.md if adding new documentation files
3. Follow the SOPs for coding standards
4. Log your prompt/request in `Prompts.md`

## Related Documentation

- [Main README](../README.md) - Project setup and deployment instructions
- [Salesforce DX Documentation](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/)
- [LWC Documentation](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
