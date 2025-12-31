# Lightning Web Components Architecture

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [Apex Controllers](./apex_controllers.md) - Backend integration
- [Project Structure](./project_structure.md) - Project organization
- [Database Schema](./database_schema.md) - Data model
- [Creating LWC Components](../SOP/creating_lwc_components.md) - Step-by-step guide

---

## Table of Contents
1. [Overview](#overview)
2. [Component Structure](#component-structure)
3. [Core Concepts](#core-concepts)
4. [Lifecycle Hooks](#lifecycle-hooks)
5. [Template Patterns](#template-patterns)
6. [Event Handling](#event-handling)
7. [Apex Integration](#apex-integration)
8. [Navigation](#navigation)
9. [Styling with SLDS](#styling-with-slds)
10. [Component Communication](#component-communication)
11. [Error Handling](#error-handling)
12. [Best Practices](#best-practices)
13. [Components in This Project](#components-in-this-project)

---

## Overview

This document describes the Lightning Web Component (LWC) architecture, patterns, and best practices used in this project.

## Component Structure

Each LWC component consists of multiple files within a folder:

```
componentName/
├── componentName.html           # Template (required)
├── componentName.js             # JavaScript controller (required)
├── componentName.css            # Styles (optional)
└── componentName.js-meta.xml    # Metadata configuration (required)
```

## Core Concepts

### 1. Property Decorators

LWC uses decorators to add special functionality to properties:

#### @api Decorator
Makes properties public and accessible from parent components or Lightning App Builder.

```javascript
import { LightningElement, api } from 'lwc';

export default class MyComponent extends LightningElement {
    @api cardTitle = 'Default Title';
    @api recordId; // Available on record pages
}
```

#### @track Decorator (Legacy)
Previously used for reactivity, now optional in modern LWC. Included for educational purposes.

```javascript
import { LightningElement, track } from 'lwc';

export default class MyComponent extends LightningElement {
    @track items = []; // Automatically reactive
}
```

**Note**: In modern LWC, object properties are automatically reactive without @track.

#### @wire Decorator
Automatically fetches data and keeps it in sync.

```javascript
import { LightningElement, wire } from 'lwc';
import getRecords from '@salesforce/apex/MyController.getRecords';

export default class MyComponent extends LightningElement {
    @wire(getRecords, { limitCount: 10 })
    wiredRecords({ data, error }) {
        if (data) {
            // Handle data
        } else if (error) {
            // Handle error
        }
    }
}
```

### 2. Reactive Properties

Properties without decorators are automatically reactive:

```javascript
export default class MyComponent extends LightningElement {
    // These properties trigger re-render when changed
    counter = 0;
    userName = '';
    items = [];
}
```

### 3. Computed Properties (Getters)

Use getters for derived/computed values:

```javascript
export default class MyComponent extends LightningElement {
    firstName = 'John';
    lastName = 'Doe';

    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}
```

## Lifecycle Hooks

LWC components have four main lifecycle hooks:

### 1. constructor()
Called when component instance is created. Cannot access DOM yet.

```javascript
constructor() {
    super();
    // Initialize properties
    this.currentDate = new Date();
}
```

### 2. connectedCallback()
Called when component is inserted into the DOM. Use for initialization.

```javascript
connectedCallback() {
    // Fetch data, set up event listeners
    this.loadData();
}
```

### 3. renderedCallback()
Called after every render. Use carefully to avoid infinite loops.

```javascript
renderedCallback() {
    // DOM operations
    // WARNING: Can be called multiple times
}
```

### 4. disconnectedCallback()
Called when component is removed from DOM. Use for cleanup.

```javascript
disconnectedCallback() {
    // Remove event listeners, clear timers
}
```

## Template Patterns

### Conditional Rendering

```html
<!-- Using if:true and if:false -->
<template if:true={showSection}>
    <div>This content is visible</div>
</template>

<template if:false={showSection}>
    <div>This content is hidden</div>
</template>

<!-- Modern lwc:if, lwc:else (API 59.0+) -->
<template lwc:if={isSuccess}>
    <div>Success!</div>
</template>
<template lwc:else>
    <div>Failed</div>
</template>
```

### List Rendering

```html
<!-- Using for:each -->
<template for:each={items} for:item="item">
    <div key={item.id}>
        {item.name}
    </div>
</template>

<!-- Using iterator for more control -->
<template iterator:it={items}>
    <div key={it.value.id}>
        <template if:true={it.first}>First!</template>
        {it.value.name}
        <template if:true={it.last}>Last!</template>
    </div>
</template>
```

### Data Binding

```html
<!-- Two-way binding with input -->
<lightning-input
    label="Name"
    value={userName}
    onchange={handleNameChange}>
</lightning-input>
```

## Event Handling

### Standard Events

```javascript
handleButtonClick(event) {
    // Access event properties
    const value = event.target.value;
}

handleInputChange(event) {
    this.inputValue = event.target.value;
}
```

### Custom Events

Dispatch custom events for parent communication:

```javascript
handleAction() {
    const customEvent = new CustomEvent('myaction', {
        detail: { data: 'some value' },
        bubbles: true,    // Event bubbles up DOM
        composed: true    // Event crosses shadow boundary
    });
    this.dispatchEvent(customEvent);
}
```

Parent component listens:

```html
<c-child-component onmyaction={handleMyAction}></c-child-component>
```

## Apex Integration

### Imperative Apex Calls

```javascript
import myApexMethod from '@salesforce/apex/MyController.myMethod';

async handleLoad() {
    try {
        const result = await myApexMethod({ param: value });
        // Handle result
    } catch (error) {
        // Handle error
    }
}
```

### Wire Service

```javascript
import { wire } from 'lwc';
import getRecords from '@salesforce/apex/MyController.getRecords';

@wire(getRecords, { param: '$propertyName' })
wiredData({ data, error }) {
    if (data) {
        this.processData(data);
    }
}
```

**Key Differences**:
- **@wire**: Cacheable, automatic refresh, reactive to parameter changes
- **Imperative**: On-demand, manual control, good for DML operations

## Navigation

Use NavigationMixin for page navigation:

```javascript
import { NavigationMixin } from 'lightning/navigation';

export default class MyComponent extends NavigationMixin(LightningElement) {
    navigateToRecord(recordId) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: recordId,
                actionName: 'view'
            }
        });
    }
}
```

## Styling with SLDS

Use Salesforce Lightning Design System classes for consistent styling:

```html
<div class="slds-box slds-theme_default slds-m-around_medium">
    <h3 class="slds-text-heading_small slds-m-bottom_small">Title</h3>
    <p class="slds-text-body_regular">Content</p>
</div>
```

### Custom CSS

When custom CSS is needed, use SLDS tokens:

```css
.my-box {
    padding: var(--lwc-spacingMedium, 1rem);
    border-radius: var(--lwc-borderRadiusMedium, 0.25rem);
    background-color: var(--lwc-colorBackground, #ffffff);
}
```

## Component Communication

### 1. Parent to Child
Use public properties (@api):

```html
<!-- Parent -->
<c-child title="Hello"></c-child>
```

```javascript
// Child
@api title;
```

### 2. Child to Parent
Use custom events:

```javascript
// Child
const event = new CustomEvent('select', { detail: data });
this.dispatchEvent(event);
```

```html
<!-- Parent -->
<c-child onselect={handleSelect}></c-child>
```

### 3. Sibling Communication
Use Lightning Message Service (LMS) or pubsub pattern.

## Error Handling

### Apex Errors

```javascript
try {
    const result = await apexMethod();
} catch (error) {
    const errorMessage = this.reduceErrors(error);
    this.showToast('Error', errorMessage, 'error');
}

reduceErrors(error) {
    if (!error) return 'Unknown error';
    if (Array.isArray(error.body)) {
        return error.body.map(e => e.message).join(', ');
    }
    if (error.body?.message) return error.body.message;
    if (error.message) return error.message;
    return JSON.stringify(error);
}
```

### Toast Notifications

```javascript
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

showToast(title, message, variant) {
    this.dispatchEvent(new ShowToastEvent({
        title: title,
        message: message,
        variant: variant // success, error, warning, info
    }));
}
```

## Best Practices

1. **Use SLDS classes** instead of custom CSS
2. **Avoid @track** in modern LWC (use plain properties)
3. **Use @wire for read operations**, imperative for DML
4. **Always handle errors** from Apex calls
5. **Use getters** for computed properties
6. **Log with JSON.stringify()** for complex objects
7. **Minimize renderedCallback usage** to avoid performance issues
8. **Use semantic HTML** and ARIA attributes for accessibility
9. **Keep components small** and focused on single responsibility
10. **Comment complex logic** for maintainability

## Components in This Project

### helloWorldTutorial
A comprehensive tutorial component demonstrating:
- All property decorators (@api, @wire)
- Reactive properties and computed properties
- Lifecycle hooks with console logging
- Event handling (standard and custom)
- Apex integration (imperative and wire)
- Conditional and list rendering
- Navigation patterns
- Lightning base components
- SLDS styling
- Error handling and toast notifications

**Location**: `/force-app/main/default/lwc/helloWorldTutorial/`

**Related Files**:
- `helloWorldTutorial.js` - JavaScript controller
- `helloWorldTutorial.html` - Template
- `helloWorldTutorial.css` - Minimal custom styles
- `helloWorldTutorial.js-meta.xml` - Metadata configuration

---

[← Back to Documentation Index](../README.md)

## External Resources
- [LWC Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [LWC Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
- [SLDS Design System](https://www.lightningdesignsystem.com/)
