# SOP: Apex Best Practices

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [Apex Controllers](../System/apex_controllers.md) - Controller patterns
- [Database Schema](../System/database_schema.md) - Data model and access
- [Creating LWC Components](./creating_lwc_components.md) - Frontend integration
- [Project Structure](../System/project_structure.md) - Project organization

---

## Table of Contents
1. [Overview](#overview)
2. [Code Structure](#code-structure)
3. [Bulkification](#bulkification)
4. [Governor Limits](#governor-limits)
5. [LWC Integration](#lwc-integration)
6. [Error Handling](#error-handling)
7. [SOQL Best Practices](#soql-best-practices)
8. [DML Best Practices](#dml-best-practices)
9. [Collections Best Practices](#collections-best-practices)
10. [Security Best Practices](#security-best-practices)
11. [Testing Best Practices](#testing-best-practices)
12. [Logging and Debugging](#logging-and-debugging)
13. [Code Comments](#code-comments)
14. [Naming Conventions](#naming-conventions)
15. [Performance Optimization](#performance-optimization)
16. [Checklist for New Apex Code](#checklist-for-new-apex-code)

---

## Overview

This Standard Operating Procedure outlines best practices for writing Apex code in this project to ensure maintainability, performance, and adherence to Salesforce governor limits.

## Code Structure

### Class Header

Always include a comprehensive header:

```apex
/**
 * ClassName
 * Author: JZ
 * Date: YYYY-MM-DD
 * Description: Brief description of class purpose and functionality
 */
public with sharing class ClassName {
    // Class implementation
}
```

### Sharing Rules

**Always use `with sharing` unless there's a specific business reason:**

```apex
// DEFAULT - Enforces user's sharing rules
public with sharing class MyClass { }

// SPECIAL CASE - Runs without sharing rules
public without sharing class PrivilegedClass { }

// INHERITED - Takes sharing from caller
public inherited sharing class FlexibleClass { }
```

## Bulkification

**CRITICAL**: All Apex code must handle bulk operations to avoid governor limits.

### Bad Example (Not Bulkified)

```apex
// DON'T DO THIS
public static void updateAccounts(List<Account> accounts) {
    for (Account acc : accounts) {
        // SOQL in loop - hits 100 query limit
        List<Contact> contacts = [SELECT Id FROM Contact WHERE AccountId = :acc.Id];

        // DML in loop - hits 150 DML limit
        update acc;
    }
}
```

### Good Example (Bulkified)

```apex
// DO THIS
public static void updateAccounts(List<Account> accounts) {
    // Collect all IDs
    Set<Id> accountIds = new Set<Id>();
    for (Account acc : accounts) {
        accountIds.add(acc.Id);
    }

    // Single SOQL query
    Map<Id, List<Contact>> contactsByAccount = new Map<Id, List<Contact>>();
    for (Contact con : [SELECT Id, AccountId FROM Contact WHERE AccountId IN :accountIds]) {
        if (!contactsByAccount.containsKey(con.AccountId)) {
            contactsByAccount.put(con.AccountId, new List<Contact>());
        }
        contactsByAccount.get(con.AccountId).add(con);
    }

    // Process in memory
    for (Account acc : accounts) {
        List<Contact> relatedContacts = contactsByAccount.get(acc.Id);
        // Business logic here
    }

    // Single DML operation
    update accounts;
}
```

## Governor Limits

### Key Limits to Remember

| Resource | Synchronous Limit | Asynchronous Limit |
|----------|------------------|-------------------|
| SOQL Queries | 100 | 200 |
| DML Statements | 150 | 150 |
| Records per DML | 10,000 | 10,000 |
| Heap Size | 6 MB | 12 MB |
| CPU Time | 10,000 ms | 60,000 ms |

### Avoiding Limit Violations

1. **SOQL**: Never query inside loops
2. **DML**: Batch DML operations outside loops
3. **Collections**: Use Maps and Sets for efficient lookups
4. **Heap**: Process large datasets in batches
5. **CPU**: Optimize algorithms, avoid nested loops

## LWC Integration

### Cacheable Methods

For read-only operations used with @wire:

```apex
@AuraEnabled(cacheable=true)
public static List<Account> getAccounts(Integer limitCount) {
    try {
        return [
            SELECT Id, Name, Industry
            FROM Account
            ORDER BY CreatedDate DESC
            LIMIT :limitCount
        ];
    } catch (Exception e) {
        System.debug('Error in getAccounts: ' + e.getMessage());
        throw new AuraHandledException('Error retrieving accounts: ' + e.getMessage());
    }
}
```

**Requirements**:
- No DML operations
- Must return serializable types
- Use for data retrieval only

### Non-Cacheable Methods

For DML operations and actions:

```apex
@AuraEnabled
public static Account createAccount(String accountName, String industry) {
    try {
        // Validate input
        if (String.isBlank(accountName)) {
            throw new IllegalArgumentException('Account name cannot be blank');
        }

        // Perform DML
        Account acc = new Account(
            Name = accountName,
            Industry = industry
        );
        insert acc;

        // Return created record
        return [SELECT Id, Name, Industry, CreatedDate FROM Account WHERE Id = :acc.Id];

    } catch (DmlException e) {
        throw new AuraHandledException('DML Error: ' + e.getDmlMessage(0));
    } catch (Exception e) {
        throw new AuraHandledException('Error: ' + e.getMessage());
    }
}
```

## Error Handling

### Always Use Try-Catch

```apex
@AuraEnabled
public static void performOperation() {
    try {
        // Business logic
    } catch (DmlException e) {
        // Handle DML-specific errors
        System.debug('DML Error: ' + e.getMessage());
        System.debug('Failed record: ' + e.getDmlIndex(0));
        throw new AuraHandledException('DML Error: ' + e.getDmlMessage(0));
    } catch (QueryException e) {
        // Handle query errors
        System.debug('Query Error: ' + e.getMessage());
        throw new AuraHandledException('Data not found');
    } catch (Exception e) {
        // Handle all other errors
        System.debug('Error: ' + e.getMessage());
        System.debug('Stack trace: ' + e.getStackTraceString());
        throw new AuraHandledException('Unexpected error: ' + e.getMessage());
    }
}
```

### AuraHandledException for LWC

Always throw `AuraHandledException` for LWC-callable methods:

```apex
throw new AuraHandledException('User-friendly error message');
```

## SOQL Best Practices

### Use Bind Variables

```apex
// GOOD - Safe from SOQL injection
String searchTerm = 'Acme';
List<Account> accounts = [SELECT Id FROM Account WHERE Name = :searchTerm];

// BAD - Vulnerable to SOQL injection
String query = 'SELECT Id FROM Account WHERE Name = \'' + searchTerm + '\'';
```

### Selective Queries

```apex
// GOOD - Query only needed fields
List<Account> accounts = [SELECT Id, Name FROM Account];

// BAD - Querying unnecessary fields wastes heap
List<Account> accounts = [SELECT Id, Name, BillingStreet, BillingCity, ... FROM Account];
```

### Use WHERE Clause

```apex
// GOOD - Filter in query
List<Account> accounts = [SELECT Id FROM Account WHERE Industry = 'Technology'];

// BAD - Filter in code (wastes SOQL rows and heap)
List<Account> allAccounts = [SELECT Id, Industry FROM Account];
List<Account> techAccounts = new List<Account>();
for (Account acc : allAccounts) {
    if (acc.Industry == 'Technology') {
        techAccounts.add(acc);
    }
}
```

### SOQL For Loops

For large datasets, use SOQL for loops to avoid heap limits:

```apex
// Processes 200 records at a time
for (List<Account> accounts : [SELECT Id, Name FROM Account]) {
    // Process batch
    update accounts;
}
```

## DML Best Practices

### Bulkify DML Operations

```apex
// GOOD - Single DML for all records
List<Account> accountsToUpdate = new List<Account>();
for (Account acc : accounts) {
    acc.Industry = 'Technology';
    accountsToUpdate.add(acc);
}
update accountsToUpdate;

// BAD - DML in loop
for (Account acc : accounts) {
    acc.Industry = 'Technology';
    update acc; // Hits DML limit at 150 iterations
}
```

### Use Database Methods for Partial Success

```apex
// Allow partial success
Database.SaveResult[] results = Database.insert(accounts, false);

// Check results
for (Database.SaveResult result : results) {
    if (!result.isSuccess()) {
        for (Database.Error error : result.getErrors()) {
            System.debug('Error: ' + error.getMessage());
        }
    }
}
```

## Collections Best Practices

### Use Maps for Lookups

```apex
// GOOD - O(1) lookup time
Map<Id, Account> accountMap = new Map<Id, Account>(accounts);
Account acc = accountMap.get(accountId);

// BAD - O(n) lookup time
Account acc;
for (Account a : accounts) {
    if (a.Id == accountId) {
        acc = a;
        break;
    }
}
```

### Use Sets for Uniqueness

```apex
// Collect unique IDs
Set<Id> accountIds = new Set<Id>();
for (Contact con : contacts) {
    accountIds.add(con.AccountId);
}

// Query related accounts
List<Account> accounts = [SELECT Id, Name FROM Account WHERE Id IN :accountIds];
```

## Security Best Practices

### CRUD/FLS Checks

```apex
// Check object access
if (!Schema.sObjectType.Account.isCreateable()) {
    throw new AuraHandledException('Insufficient privileges to create Account');
}

// Check field access
if (!Schema.sObjectType.Account.fields.Industry.isUpdateable()) {
    throw new AuraHandledException('Cannot update Industry field');
}
```

### Use WITH SECURITY_ENFORCED (API 64.0+)

```apex
// Enforces field-level security
List<Account> accounts = [
    SELECT Id, Name, Industry
    FROM Account
    WITH SECURITY_ENFORCED
];
```

### Prevent SOQL Injection

```apex
// GOOD - Use bind variables
String name = 'Acme%';
List<Account> accounts = [SELECT Id FROM Account WHERE Name LIKE :name];

// BAD - String concatenation (vulnerable)
String query = 'SELECT Id FROM Account WHERE Name LIKE \'' + userInput + '\'';
```

## Testing Best Practices

### Test Class Structure

```apex
@isTest
private class MyControllerTest {

    @TestSetup
    static void setupTestData() {
        // Create test data once for all test methods
        List<Account> accounts = new List<Account>();
        for (Integer i = 0; i < 200; i++) {
            accounts.add(new Account(Name = 'Test ' + i));
        }
        insert accounts;
    }

    @isTest
    static void testPositiveCase() {
        Test.startTest();
        // Test code
        Test.stopTest();

        // Assertions
        System.assertEquals(expected, actual, 'Error message');
    }

    @isTest
    static void testNegativeCase() {
        Test.startTest();
        try {
            // Code that should fail
            System.assert(false, 'Should have thrown exception');
        } catch (Exception e) {
            System.assert(e.getMessage().contains('expected'));
        }
        Test.stopTest();
    }

    @isTest
    static void testBulk() {
        Test.startTest();
        // Test with 200 records
        Test.stopTest();
    }
}
```

### Test Coverage Requirements

- Minimum 75% code coverage for deployment
- Aim for 90%+ coverage
- Test positive cases, negative cases, and bulk operations
- Use assertions to verify behavior

## Logging and Debugging

### Use System.debug Appropriately

```apex
// Log important information
System.debug('Processing ' + accounts.size() + ' accounts');

// Log errors with context
System.debug('Error occurred: ' + e.getMessage());
System.debug('Stack trace: ' + e.getStackTraceString());

// Use different log levels
System.debug(LoggingLevel.ERROR, 'Critical error');
System.debug(LoggingLevel.INFO, 'Info message');
```

### Avoid Debugging Sensitive Data

```apex
// DON'T log passwords, API keys, or PII
System.debug('User password: ' + password); // NEVER DO THIS

// DO log non-sensitive identifiers
System.debug('Processing user ID: ' + userId); // OK
```

## Code Comments

### When to Comment

```apex
// GOOD - Explain complex logic
// Calculate weighted average based on opportunity probability
Decimal weightedTotal = 0;
for (Opportunity opp : opportunities) {
    weightedTotal += opp.Amount * (opp.Probability / 100);
}

// BAD - State the obvious
// Increment counter
counter++;
```

### Class and Method Documentation

```apex
/**
 * Calculates the total opportunity value for an account
 * @param accountId The ID of the account
 * @param includeClosedWon Whether to include Closed Won opportunities
 * @return The total opportunity amount
 */
public static Decimal calculateTotalOpportunityValue(Id accountId, Boolean includeClosedWon) {
    // Implementation
}
```

## Naming Conventions

### Variables and Methods

```apex
// Use camelCase for variables and methods
String accountName;
Integer totalCount;
public void processRecords() { }

// Use UPPER_CASE for constants
public static final String DEFAULT_INDUSTRY = 'Technology';
public static final Integer MAX_RECORDS = 200;
```

### Classes

```apex
// Use PascalCase for class names
public class AccountController { }
public class OpportunityTriggerHandler { }
```

## Performance Optimization

### Use Aggregate Queries

```apex
// GOOD - Single aggregate query
Integer count = [SELECT COUNT() FROM Account WHERE Industry = 'Technology'];

// BAD - Query all and count in code
Integer count = [SELECT Id FROM Account WHERE Industry = 'Technology'].size();
```

### Limit Query Results

```apex
// Always use LIMIT when appropriate
List<Account> accounts = [SELECT Id, Name FROM Account LIMIT 100];
```

### Use Lazy Loading

```apex
// Query related records only when needed
public List<Contact> getContacts() {
    if (this.contacts == null) {
        this.contacts = [SELECT Id, Name FROM Contact WHERE AccountId = :this.accountId];
    }
    return this.contacts;
}
```

## Checklist for New Apex Code

Before committing Apex code, verify:

- [ ] Class has `with sharing` (unless specifically needed otherwise)
- [ ] All methods are bulkified (no SOQL/DML in loops)
- [ ] Proper error handling with try-catch
- [ ] AuraHandledException used for LWC methods
- [ ] Input validation performed
- [ ] Bind variables used (no SOQL injection)
- [ ] Selective queries (only needed fields)
- [ ] Comprehensive logging for debugging
- [ ] Test class written with 75%+ coverage
- [ ] Code commented where necessary
- [ ] API version set to 64.0
- [ ] Author set to "JZ"

---

[← Back to Documentation Index](../README.md)

## External Resources
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/)
- [Apex Best Practices](https://developer.salesforce.com/wiki/apex_code_best_practices)
- [Trigger and Bulk Request Best Practices](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_best_practices.htm)
