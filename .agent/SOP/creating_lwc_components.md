# SOP: Creating Lightning Web Components

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [LWC Architecture](../System/lwc_architecture.md) - Architecture patterns and concepts
- [Apex Controllers](../System/apex_controllers.md) - Backend integration
- [Apex Best Practices](./apex_best_practices.md) - Apex coding standards
- [Project Structure](../System/project_structure.md) - Project organization

---

## Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Step-by-Step Process](#step-by-step-process)
4. [Component Checklist](#component-checklist)
5. [Common Patterns](#common-patterns)
6. [Troubleshooting](#troubleshooting)

---

## Overview

This Standard Operating Procedure outlines the steps for creating new Lightning Web Components in this project.

## Prerequisites

- Salesforce CLI installed and configured
- VS Code with Salesforce Extension Pack
- Connected to target org (e.g., agentforcepoc)

## Step-by-Step Process

### Step 1: Create Component Directory

Create the component folder in the correct location:

```bash
mkdir -p force-app/main/default/lwc/componentName
```

**Naming Convention**: Use camelCase for component names (e.g., `helloWorldTutorial`, `accountList`, `contactForm`)

### Step 2: Create JavaScript Controller

Create `componentName.js`:

```javascript
/**
 * Component Name
 * Author: JZ
 * Date: YYYY-MM-DD
 * Description: Brief description of component purpose
 */

import { LightningElement, api } from 'lwc';

export default class ComponentName extends LightningElement {
    // Public properties
    @api recordId;

    // Private properties
    greeting = 'Hello, World!';

    // Lifecycle hooks
    connectedCallback() {
        // Initialization logic
    }

    // Event handlers
    handleClick() {
        // Handle button click
    }

    // Computed properties
    get displayValue() {
        return this.greeting.toUpperCase();
    }
}
```

**Key Points**:
- Author attribution: Use "JZ" not "AI" or "Claude"
- API version: 64.0 (set in metadata file)
- Add JSDoc comments for complex logic
- Import only what you need

### Step 3: Create HTML Template

Create `componentName.html`:

```html
<!--
    Component Name Template
    Author: JZ
    Date: YYYY-MM-DD
    Description: Brief description
-->

<template>
    <lightning-card title="Component Title" icon-name="standard:account">
        <div class="slds-m-around_medium">
            <p class="slds-text-body_regular">{greeting}</p>
            <lightning-button
                label="Click Me"
                variant="brand"
                onclick={handleClick}>
            </lightning-button>
        </div>
    </lightning-card>
</template>
```

**Styling Guidelines**:
- **Always use SLDS classes** for styling
- Avoid custom CSS unless absolutely necessary
- Common SLDS classes:
  - Spacing: `slds-m-around_medium`, `slds-p-horizontal_small`
  - Layout: `slds-grid`, `slds-col`, `slds-size_1-of-2`
  - Text: `slds-text-heading_small`, `slds-text-body_regular`
  - Theme: `slds-box`, `slds-theme_default`

### Step 4: Create CSS File (If Needed)

Create `componentName.css` only if custom styles are required:

```css
/**
 * Component Name Styles
 * Author: JZ
 * Date: YYYY-MM-DD
 * Description: Minimal custom styles
 */

/* Use SLDS tokens for consistency */
.custom-box {
    padding: var(--lwc-spacingMedium, 1rem);
    border-radius: var(--lwc-borderRadiusMedium, 0.25rem);
    background-color: var(--lwc-colorBackground, #ffffff);
}
```

**CSS Best Practices**:
- Use SLDS design tokens (var(--lwc-*))
- Keep custom CSS minimal
- Comment any non-obvious styles
- Prefer SLDS utility classes over custom CSS

### Step 5: Create Metadata Configuration

Create `componentName.js-meta.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>64.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__HomePage</target>
        <target>lightning__AppPage</target>
        <target>lightning__RecordPage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__HomePage,lightning__AppPage">
            <property name="title" type="String" default="Default Title" label="Card Title" description="Title displayed on card" />
        </targetConfig>
        <targetConfig targets="lightning__RecordPage">
            <property name="title" type="String" default="Default Title" label="Card Title" />
            <objects>
                <object>Account</object>
                <object>Contact</object>
            </objects>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

**Metadata Configuration**:
- **apiVersion**: Always use 64.0
- **isExposed**: true to make component available in App Builder
- **targets**: Where component can be used
  - `lightning__HomePage` - Home pages
  - `lightning__AppPage` - App pages
  - `lightning__RecordPage` - Record pages
  - `lightningCommunity__Page` - Experience Cloud pages
- **targetConfigs**: Define @api properties configurable in App Builder

### Step 6: Add Apex Controller (If Needed)

If component needs backend data, create Apex controller:

```apex
/**
 * ComponentName Controller
 * Author: JZ
 * Date: YYYY-MM-DD
 * Description: Backend controller for ComponentName LWC
 */
public with sharing class ComponentNameController {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        try {
            return [SELECT Id, Name FROM Account LIMIT 10];
        } catch (Exception e) {
            throw new AuraHandledException('Error: ' + e.getMessage());
        }
    }
}
```

Create metadata file `ComponentNameController.cls-meta.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>64.0</apiVersion>
    <status>Active</status>
</ApexClass>
```

### Step 7: Deploy to Org

Deploy the component to your target org:

```bash
# Deploy LWC only
sf project deploy start --source-dir force-app/main/default/lwc/componentName --target-org agentforcepoc

# Deploy LWC and Apex controller
sf project deploy start \
  --source-dir force-app/main/default/lwc/componentName \
  --source-dir force-app/main/default/classes/ComponentNameController.cls \
  --target-org agentforcepoc
```

### Step 8: Test the Component

1. Open target org:
   ```bash
   sf org open --target-org agentforcepoc
   ```

2. Navigate to Lightning App Builder:
   - Setup > Lightning App Builder
   - Edit an existing page or create new
   - Add your component from the custom components section

3. Test functionality:
   - Verify component loads correctly
   - Test all interactive features
   - Check browser console for errors
   - Verify SLDS styling renders properly

### Step 9: Write Jest Tests (Optional but Recommended)

Create test file `componentName.test.js`:

```javascript
import { createElement } from 'lwc';
import ComponentName from 'c/componentName';

describe('c-component-name', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders component', () => {
        const element = createElement('c-component-name', {
            is: ComponentName
        });
        document.body.appendChild(element);

        const greeting = element.shadowRoot.querySelector('p');
        expect(greeting.textContent).toBe('Hello, World!');
    });
});
```

Run tests:
```bash
npm test
```

### Step 10: Document the Component

Update relevant documentation:

1. **Update .agent/README.md**:
   - Add component to the component list
   - Link to relevant documentation

2. **Update .agent/System/lwc_architecture.md** (if architectural patterns used):
   - Document any new patterns
   - Add code examples if novel

3. **Update .agent/Prompts.md**:
   - Log the creation request with date

## Component Checklist

Before considering a component complete, verify:

- [ ] Component follows naming conventions (camelCase)
- [ ] All files created (html, js, css, js-meta.xml)
- [ ] API version set to 64.0
- [ ] Author set to "JZ" (not AI/Claude)
- [ ] SLDS classes used for styling
- [ ] Custom CSS minimal (or non-existent)
- [ ] Proper error handling implemented
- [ ] Console.log uses JSON.stringify() for objects
- [ ] Comprehensive inline comments added
- [ ] Component metadata configured correctly
- [ ] Component deploys without errors
- [ ] Component tested in App Builder
- [ ] Documentation updated

## Common Patterns

### Pattern: Data Table Component

```javascript
import { LightningElement, wire } from 'lwc';
import getRecords from '@salesforce/apex/Controller.getRecords';

export default class DataTable extends LightningElement {
    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' }
    ];

    @wire(getRecords)
    records;
}
```

```html
<template>
    <lightning-card title="Data Table">
        <template if:true={records.data}>
            <lightning-datatable
                key-field="Id"
                data={records.data}
                columns={columns}>
            </lightning-datatable>
        </template>
    </lightning-card>
</template>
```

### Pattern: Form Component

```javascript
import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class FormComponent extends LightningElement {
    @api objectApiName = 'Account';

    handleSuccess(event) {
        const evt = new ShowToastEvent({
            title: 'Success',
            message: 'Record created',
            variant: 'success'
        });
        this.dispatchEvent(evt);
    }
}
```

```html
<template>
    <lightning-card title="Create Record">
        <lightning-record-form
            object-api-name={objectApiName}
            fields={fields}
            onsuccess={handleSuccess}>
        </lightning-record-form>
    </lightning-card>
</template>
```

## Troubleshooting

### Component Not Appearing in App Builder

- Check `isExposed` is `true` in metadata
- Verify correct `targets` are configured
- Ensure deployment was successful
- Refresh App Builder page

### Styles Not Rendering Correctly

- Verify SLDS class names (check for typos)
- Ensure `slds-` prefix on all utility classes
- Check browser console for CSS errors
- Verify component is inside Lightning container

### Apex Methods Not Working

- Verify `@AuraEnabled` annotation on Apex method
- Check method is `static`
- Ensure `cacheable=true` for @wire methods
- Check browser console for error messages
- Verify import statement matches Apex method name

---

[← Back to Documentation Index](../README.md)

## External Resources
- [LWC Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
- [LWC Recipes](https://github.com/trailheadapps/lwc-recipes)
- [SLDS Component Blueprints](https://www.lightningdesignsystem.com/components/overview/)
