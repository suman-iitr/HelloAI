# Database Schema (Salesforce Objects)

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [Project Structure](./project_structure.md) - Overall project organization
- [LWC Architecture](./lwc_architecture.md) - Frontend component architecture
- [Apex Controllers](./apex_controllers.md) - Backend data access patterns

---

## Table of Contents
1. [Overview](#overview)
2. [Standard Objects Used](#standard-objects-used)
3. [Custom Objects](#custom-objects)
4. [Object Relationships](#object-relationships)
5. [Field-Level Security](#field-level-security)
6. [Data Access Patterns](#data-access-patterns)

---

## Overview

This document describes the Salesforce database schema (objects and fields) used in the Agent Force POC project. In Salesforce, objects serve as database tables, with records as rows and fields as columns.

## Standard Objects Used

The application currently uses Salesforce standard objects without custom modifications:

### Account
**Purpose**: Represents companies and organizations

**Fields Used**:
- `Id` - Unique identifier (System)
- `Name` - Company/Account name (Standard)
- `Industry` - Industry classification (Standard)
- `Phone` - Primary phone number (Standard)
- `Website` - Company website URL (Standard)
- `CreatedDate` - Record creation timestamp (System)

**Used By**:
- `HelloWorldController.getAccountList()` - Display account data
- `HelloWorldController.createAccount()` - Create new accounts
- `HelloWorldController.searchAccounts()` - Search functionality
- `HelloWorldController.bulkUpdateAccounts()` - Bulk operations
- `helloWorldTutorial` LWC component - Demo datatable

**Access Pattern**: Read via @wire and imperative calls, Write via imperative Apex

### User
**Purpose**: Represents Salesforce users

**Fields Used**:
- `Id` - Unique identifier (System)
- `Name` - Full name (Standard)
- `Email` - Email address (Standard)
- `Username` - Login username (Standard)
- `FirstName` - First name (Standard)
- `LastName` - Last name (Standard)
- `Profile.Name` - Associated profile (Relationship)

**Used By**:
- `HelloWorldController.getCurrentUserInfo()` - Get current user details
- `helloWorldTutorial` LWC component - Display user info via @wire

**Access Pattern**: Read-only via @wire (cacheable)

### Contact
**Purpose**: Represents individual people

**Fields Used**:
- Currently not actively used in implemented components
- Available for future development
- Supported by `helloWorldTutorial` component on record pages

**Supported On**:
- Record pages (via component metadata configuration)

## Custom Objects

**Status**: No custom objects currently exist in this project.

**Location for Future Objects**: `/force-app/main/default/objects/`

### Adding Custom Objects

When adding custom objects, follow this structure:

```
force-app/main/default/objects/
└── CustomObject__c/
    ├── CustomObject__c.object-meta.xml
    ├── fields/
    │   ├── CustomField__c.field-meta.xml
    │   └── ...
    ├── listViews/
    ├── compactLayouts/
    └── validationRules/
```

## Object Relationships

### Current Relationships

No custom relationships currently exist. The application leverages standard Salesforce relationships:

- **Account → Contact**: Standard master-detail relationship (Contact.AccountId)
- **User → Profile**: Standard lookup relationship (User.ProfileId)

### Relationship Patterns

When implementing custom relationships, use:

1. **Master-Detail**:
   - Tight coupling
   - Cascade delete
   - Roll-up summaries
   - Example: Order → Order Line Item

2. **Lookup**:
   - Loose coupling
   - No cascade delete
   - More flexible
   - Example: Account → Contact (custom lookups)

3. **Many-to-Many** (Junction Objects):
   - Two master-detail relationships
   - Example: Student ←→ Course (via Enrollment)

## Field-Level Security

### Current Configuration

All fields use default Salesforce field-level security settings:

- Standard objects: Default visibility per profile
- No custom field restrictions
- System fields (Id, CreatedDate, etc.): Read-only

### Security Best Practices

When adding custom fields:

1. **Set field permissions by profile**:
   - Admin: Full access
   - Standard User: Read-only or limited edit
   - Guest User: No access (for sensitive data)

2. **Use WITH SECURITY_ENFORCED** in SOQL:
   ```apex
   List<Account> accounts = [
       SELECT Id, Name
       FROM Account
       WITH SECURITY_ENFORCED
   ];
   ```

3. **Check field accessibility in Apex**:
   ```apex
   if (!Schema.sObjectType.Account.fields.Industry.isAccessible()) {
       throw new AuraHandledException('No access to Industry field');
   }
   ```

## Data Access Patterns

### Read Operations

**Via Wire Service (Cacheable)**:
```apex
@AuraEnabled(cacheable=true)
public static List<Account> getAccounts() {
    return [SELECT Id, Name FROM Account LIMIT 10];
}
```

**Usage in LWC**:
```javascript
@wire(getAccounts)
wiredAccounts;
```

**Characteristics**:
- Automatic caching
- Read-only
- Reactive to parameter changes

### Write Operations

**Imperative Apex Calls**:
```apex
@AuraEnabled
public static Account createAccount(String name) {
    Account acc = new Account(Name = name);
    insert acc;
    return acc;
}
```

**Usage in LWC**:
```javascript
async handleCreate() {
    const result = await createAccount({ name: this.name });
}
```

**Characteristics**:
- On-demand execution
- DML operations allowed
- Error handling required

### Bulk Operations

**Always bulkify Apex code**:
```apex
@AuraEnabled
public static void updateAccounts(List<Id> ids, String industry) {
    List<Account> accounts = [
        SELECT Id, Industry
        FROM Account
        WHERE Id IN :ids
    ];

    for (Account acc : accounts) {
        acc.Industry = industry;
    }

    update accounts; // Single DML
}
```

### Aggregate Queries

**For statistics and summaries**:
```apex
@AuraEnabled(cacheable=true)
public static Map<String, Object> getStats() {
    Integer totalAccounts = [SELECT COUNT() FROM Account];

    List<AggregateResult> byIndustry = [
        SELECT Industry, COUNT(Id) cnt
        FROM Account
        WHERE Industry != null
        GROUP BY Industry
    ];

    Map<String, Object> stats = new Map<String, Object>();
    stats.put('total', totalAccounts);
    stats.put('byIndustry', byIndustry);

    return stats;
}
```

## Data Model Evolution

### Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-12-31 | Initial setup with standard objects only |

### Future Considerations

Potential custom objects for Agent Force functionality:

1. **AgentConversation__c**
   - Track agent interactions
   - Fields: Subject, Status, Summary
   - Relationships: User (Created By), Account (Related To)

2. **AgentKnowledgeBase__c**
   - Store knowledge articles
   - Fields: Title, Content, Category
   - Relationships: User (Owner)

3. **AgentAnalytics__c**
   - Track agent performance metrics
   - Fields: Date, InteractionCount, ResponseTime
   - Relationships: User (Agent)

## Querying Guidelines

### SOQL Best Practices

1. **Use selective queries**:
   ```apex
   // GOOD - Filtered query
   [SELECT Id FROM Account WHERE Industry = 'Technology']

   // BAD - Query all, filter in code
   List<Account> all = [SELECT Id, Industry FROM Account];
   ```

2. **Limit results**:
   ```apex
   [SELECT Id, Name FROM Account LIMIT 100]
   ```

3. **Use bind variables**:
   ```apex
   String searchTerm = 'Acme';
   [SELECT Id FROM Account WHERE Name = :searchTerm]
   ```

4. **Avoid SOQL in loops**:
   ```apex
   // BAD
   for (Account acc : accounts) {
       List<Contact> contacts = [SELECT Id FROM Contact WHERE AccountId = :acc.Id];
   }

   // GOOD
   Set<Id> accountIds = new Set<Id>();
   for (Account acc : accounts) {
       accountIds.add(acc.Id);
   }
   List<Contact> contacts = [SELECT Id, AccountId FROM Contact WHERE AccountId IN :accountIds];
   ```

## Related Documentation

- [Apex Controllers](./apex_controllers.md) - Data access implementation
- [Apex Best Practices](../SOP/apex_best_practices.md) - SOQL and DML guidelines
- [LWC Architecture](./lwc_architecture.md) - Frontend data consumption
- [Project Structure](./project_structure.md) - Overall organization

---

[← Back to Documentation Index](../README.md)
