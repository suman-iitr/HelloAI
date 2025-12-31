# Agent Force POC - Documentation Index

**Project**: Agent Force POC
**Last Updated**: 2025-12-31
**Maintained by**: JZ

---

## Table of Contents
1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Documentation Structure](#documentation-structure)
4. [Tech Stack](#tech-stack)
5. [Key Components](#key-components)
6. [Contributing](#contributing)
7. [External Resources](#external-resources)

---

## Overview

This repository contains a Salesforce application built using Apex, Lightning Web Components (LWC), and other Salesforce technologies. This documentation provides comprehensive information about the system architecture, best practices, and task tracking.

### For New Engineers

**Start Here**:
1. Read [Project Structure](./System/project_structure.md) to understand the codebase organization
2. Review [Database Schema](./System/database_schema.md) to understand the data model
3. Check [LWC Architecture](./System/lwc_architecture.md) and [Apex Controllers](./System/apex_controllers.md) for frontend/backend patterns
4. Follow SOPs when making changes

---

## Getting Started

### Quick Links by Role

**Frontend Developers (LWC)**:
- [LWC Architecture](./System/lwc_architecture.md) - Component patterns
- [Creating LWC Components](./SOP/creating_lwc_components.md) - Step-by-step guide
- [helloWorldTutorial Component](./System/lwc_architecture.md#components-in-this-project) - Tutorial reference

**Backend Developers (Apex)**:
- [Apex Controllers](./System/apex_controllers.md) - Controller patterns
- [Apex Best Practices](./SOP/apex_best_practices.md) - Coding standards
- [Database Schema](./System/database_schema.md) - Data model

**Full Stack Developers**:
- Start with [Project Structure](./System/project_structure.md)
- Review all System documentation
- Follow SOPs for implementations

---

## Documentation Structure

All documentation is organized into three main categories:

### 📋 Tasks (`./Tasks/`)
Contains Product Requirements Documents (PRDs) and implementation plans for each feature or task.

| Document | Description | Status |
|----------|-------------|--------|
| [todo_1.md](./Tasks/todo_1.md) | Advanced HelloWorld LWC Tutorial Component | Completed |
| [todo_2.md](./Tasks/todo_2.md) | Add Components to Sales App Home Page | Completed |

### 🏗️ System (`./System/`)
Documents the current state of the system including project structure, tech stack, integration points, database schema, and core functionalities.

| Document | Description | Contains |
|----------|-------------|----------|
| [project_structure.md](./System/project_structure.md) | Overall project structure and organization | Directory structure, naming conventions, deployment |
| [lwc_architecture.md](./System/lwc_architecture.md) | LWC component architecture and patterns | Decorators, lifecycle, templates, events, navigation |
| [apex_controllers.md](./System/apex_controllers.md) | Apex controller patterns and LWC integration | @AuraEnabled, wire vs imperative, error handling |
| [database_schema.md](./System/database_schema.md) | Salesforce objects and data model | Standard objects, fields, relationships, access patterns |

### 📚 SOP (Standard Operating Procedures) (`./SOP/`)
Best practices and step-by-step guides for common development tasks.

| Document | Description | Use When |
|----------|-------------|----------|
| [creating_lwc_components.md](./SOP/creating_lwc_components.md) | Step-by-step guide for creating LWC components | Creating new components |
| [apex_best_practices.md](./SOP/apex_best_practices.md) | Apex coding standards and patterns | Writing Apex code |

### 📝 Project Logs
| Document | Description | Purpose |
|----------|-------------|---------|
| [Prompts.md](./Prompts.md) | Log of all user prompts and requests | Track project evolution and decisions |

---

## Tech Stack

### Frontend
- **Framework**: Lightning Web Components (LWC)
- **Styling**: Salesforce Lightning Design System (SLDS)
- **Testing**: Jest unit tests

### Backend
- **Language**: Apex
- **API Version**: 64.0
- **Platform**: Salesforce

### Development Tools
- **CLI**: Salesforce CLI (sf)
- **IDE**: VS Code with Salesforce Extension Pack
- **Version Control**: Git

---

## Key Components

### Lightning Web Components

| Component | Location | Purpose | Demonstrates |
|-----------|----------|---------|--------------|
| **helloWorldTutorial** | `force-app/main/default/lwc/helloWorldTutorial/` | Comprehensive tutorial component | 15+ LWC capabilities for education |
| **helloWorld** | `force-app/main/default/lwc/helloWorld/` | Basic hello world | Minimal LWC setup |

**Tutorial Features**:
- Property decorators (@api, @wire)
- Data binding and events
- Lifecycle hooks
- Apex integration
- Navigation and messaging
- Error handling
- SLDS components

### Apex Classes

| Class | Location | Purpose | Methods |
|-------|----------|---------|---------|
| **HelloWorldController** | `force-app/main/default/classes/` | Backend for helloWorldTutorial | 6 methods (cacheable & DML) |

**Controller Methods**:
- `getAccountList()` - Cacheable data retrieval
- `createAccount()` - DML operations
- `getCurrentUserInfo()` - User data via @wire
- `searchAccounts()` - SOQL search
- `getStatistics()` - Aggregate queries
- `bulkUpdateAccounts()` - Bulk operations

### FlexiPages

| Page | Location | Purpose |
|------|----------|---------|
| **Agent Force Home Page** | `force-app/main/default/flexipages/` | Custom home page with helloWorld component |
| **Sales App Home Page** | `force-app/main/default/flexipages/` | Sales app home page with helloWorldTutorial component |

---

## Contributing

When making changes to the codebase:

1. **Plan**: Create or update task documentation in `.agent/Tasks/`
2. **Code**: Follow the SOPs in `.agent/SOP/`
   - Use API version 64.0
   - Author: JZ (not AI/Claude)
   - Follow naming conventions
3. **Test**: Write Jest tests for LWC, Apex tests for controllers
4. **Document**: Update relevant `.agent/System/` documentation
5. **Log**: Add entry to `.agent/Prompts.md`
6. **Update Index**: Modify this README.md if adding new docs

### Code Standards

- **SLDS**: Use SLDS classes, minimal custom CSS
- **Bulkification**: All Apex must handle bulk operations
- **Error Handling**: Comprehensive try-catch blocks
- **Comments**: Document complex logic
- **Security**: Use `with sharing`, validate inputs
- **Testing**: 75%+ code coverage

---

## External Resources

### Salesforce Documentation
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/)
- [LWC Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/)
- [SLDS Component Library](https://www.lightningdesignsystem.com/)

### Tools & Resources
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/)
- [LWC Recipes](https://github.com/trailheadapps/lwc-recipes)
- [Salesforce Extensions for VS Code](https://developer.salesforce.com/tools/vscode/)

---

## Project Links

- **[Main README](../README.md)** - Project setup and deployment instructions
- **[GitHub Repository](https://github.com/suman-iitr/HelloAI)** - Source code
- **Connected Org**: agentforcepoc

---

**Last Updated**: 2025-12-31 | **Maintained by**: JZ
