# Apex Controllers and Integration

**Author**: JZ
**Date**: 2025-12-31
**Last Updated**: 2025-12-31

[← Back to Documentation Index](../README.md)

## Related Documentation
- [LWC Architecture](./lwc_architecture.md) - Frontend integration
- [Database Schema](./database_schema.md) - Data access patterns
- [Apex Best Practices](../SOP/apex_best_practices.md) - Coding standards
- [Project Structure](./project_structure.md) - Project organization

---

## Table of Contents
1. [Overview](#overview)
2. [Apex Controller Pattern](#apex-controller-pattern)
3. [@AuraEnabled Decorator](#auraenabled-decorator)
4. [Error Handling](#error-handling)
5. [Security Best Practices](#security-best-practices)
6. [Bulkification](#bulkification)
7. [LWC Integration Patterns](#lwc-integration-patterns)
8. [Complex Return Types](#complex-return-types)
9. [Testing Apex Controllers](#testing-apex-controllers)
10. [Controllers in This Project](#controllers-in-this-project)
11. [Best Practices Summary](#best-practices-summary)

---

## Overview

This document describes Apex controller patterns, LWC integration, and best practices used in this project.

## Apex Controller Pattern

### Basic Structure

```apex
public with sharing class MyController {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        return [SELECT Id, Name FROM Account LIMIT 10];
    }

    @AuraEnabled
    public static Account createAccount(String name) {
        Account acc = new Account(Name = name);
        insert acc;
        return acc;
    }
}
```

### Key Elements

1. **Class Declaration**: Always use `with sharing` for security
2. **@AuraEnabled**: Required for LWC access
3. **static methods**: All LWC-callable methods must be static
4. **cacheable=true**: Only for read-only methods used with @wire

## @AuraEnabled Decorator

### Cacheable Methods

Used with @wire service in LWC for automatic data fetching:

```apex
@AuraEnabled(cacheable=true)
public static List<Account> getAccountList(Integer limitCount) {
    return [
        SELECT Id, Name, Industry, Phone
        FROM Account
        ORDER BY CreatedDate DESC
        LIMIT :limitCount
    ];
}
```

**Requirements**:
- Must be read-only (no DML)
- Must return serializable data
- Parameters must be primitives or serializable objects

### Non-Cacheable Methods

Used for DML operations or when caching is not desired:

```apex
@AuraEnabled
public static Account createAccount(String accountName) {
    Account acc = new Account(Name = accountName);
    insert acc;
    return acc;
}
```

## Error Handling

### AuraHandledException

Always throw AuraHandledException for LWC-friendly errors:

```apex
@AuraEnabled
public static void performAction() {
    try {
        // Business logic
    } catch (DmlException e) {
        throw new AuraHandledException('DML Error: ' + e.getDmlMessage(0));
    } catch (Exception e) {
        throw new AuraHandledException('Error: ' + e.getMessage());
    }
}
```

### Error Pattern

```apex
@AuraEnabled(cacheable=true)
public static List<Account> getAccounts() {
    try {
        return [SELECT Id, Name FROM Account LIMIT 10];
    } catch (Exception e) {
        System.debug('Error: ' + e.getMessage());
        System.debug('Stack trace: ' + e.getStackTraceString());
        throw new AuraHandledException('Error retrieving accounts: ' + e.getMessage());
    }
}
```

## Security Best Practices

### 1. Sharing Rules

```apex
// Enforce org sharing rules
public with sharing class MyController { }

// Run without sharing (use sparingly)
public without sharing class SpecialController { }

// Inherit from caller
public inherited sharing class FlexibleController { }
```

### 2. CRUD/FLS Checks

```apex
// Check object access
if (!Schema.sObjectType.Account.isAccessible()) {
    throw new AuraHandledException('No access to Account');
}

// Check field access
if (!Schema.sObjectType.Account.fields.Name.isAccessible()) {
    throw new AuraHandledException('No access to Name field');
}
```

### 3. SOQL Injection Prevention

```apex
// BAD - Vulnerable to SOQL injection
String query = 'SELECT Id FROM Account WHERE Name = \'' + searchTerm + '\'';

// GOOD - Use bind variables
String searchTerm = '%test%';
List<Account> accounts = [SELECT Id FROM Account WHERE Name LIKE :searchTerm];
```

## Bulkification

Always write bulkified code to handle multiple records:

```apex
@AuraEnabled
public static Integer bulkUpdateAccounts(List<Id> accountIds, String industry) {
    try {
        // Bulkified query
        List<Account> accountsToUpdate = [
            SELECT Id, Industry
            FROM Account
            WHERE Id IN :accountIds
        ];

        // Bulkified update
        for (Account acc : accountsToUpdate) {
            acc.Industry = industry;
        }

        // Single DML operation
        update accountsToUpdate;

        return accountsToUpdate.size();

    } catch (Exception e) {
        throw new AuraHandledException('Error: ' + e.getMessage());
    }
}
```

### Governor Limits

Be aware of Salesforce governor limits:

- **SOQL Queries**: 100 synchronous / 200 asynchronous
- **DML Statements**: 150
- **Records processed by DML**: 10,000
- **Heap Size**: 6 MB synchronous / 12 MB asynchronous
- **CPU Time**: 10,000 ms synchronous / 60,000 ms asynchronous

### Bulk Pattern

```apex
// BAD - DML in loop
for (Account acc : accounts) {
    insert acc; // Hits DML limit at 150
}

// GOOD - Bulk DML
List<Account> accountsToInsert = new List<Account>();
for (Account acc : accounts) {
    accountsToInsert.add(acc);
}
insert accountsToInsert; // Single DML operation
```

## LWC Integration Patterns

### Pattern 1: Wire Service (Read-Only)

**Apex**:
```apex
@AuraEnabled(cacheable=true)
public static User getCurrentUserInfo() {
    return [
        SELECT Id, Name, Email, Username
        FROM User
        WHERE Id = :UserInfo.getUserId()
        LIMIT 1
    ];
}
```

**LWC**:
```javascript
import { wire } from 'lwc';
import getCurrentUserInfo from '@salesforce/apex/HelloWorldController.getCurrentUserInfo';

@wire(getCurrentUserInfo)
wiredUser({ data, error }) {
    if (data) {
        this.userInfo = data;
    }
}
```

### Pattern 2: Imperative Call (DML/Actions)

**Apex**:
```apex
@AuraEnabled
public static Account createAccount(String accountName) {
    Account acc = new Account(Name = accountName);
    insert acc;
    return [SELECT Id, Name, CreatedDate FROM Account WHERE Id = :acc.Id];
}
```

**LWC**:
```javascript
import createAccount from '@salesforce/apex/HelloWorldController.createAccount';

async handleCreate() {
    try {
        const result = await createAccount({ accountName: this.name });
        this.showToast('Success', 'Account created', 'success');
    } catch (error) {
        this.showToast('Error', error.message, 'error');
    }
}
```

### Pattern 3: Reactive Wire Parameters

**Apex**:
```apex
@AuraEnabled(cacheable=true)
public static List<Contact> getContactsByAccountId(Id accountId) {
    return [
        SELECT Id, Name, Email
        FROM Contact
        WHERE AccountId = :accountId
    ];
}
```

**LWC**:
```javascript
@api recordId; // From record page

@wire(getContactsByAccountId, { accountId: '$recordId' })
wiredContacts;
```

**Note**: Use `$` prefix for reactive parameters.

## Complex Return Types

### Returning Maps

```apex
@AuraEnabled(cacheable=true)
public static Map<String, Object> getStatistics() {
    Map<String, Object> stats = new Map<String, Object>();

    stats.put('totalAccounts', [SELECT COUNT() FROM Account]);
    stats.put('lastUpdated', System.now());

    return stats;
}
```

### Returning Wrapper Classes

```apex
public class AccountWrapper {
    @AuraEnabled public String accountName;
    @AuraEnabled public Integer contactCount;
    @AuraEnabled public Decimal totalRevenue;
}

@AuraEnabled(cacheable=true)
public static List<AccountWrapper> getAccountData() {
    List<AccountWrapper> results = new List<AccountWrapper>();

    for (Account acc : [SELECT Id, Name FROM Account LIMIT 10]) {
        AccountWrapper wrapper = new AccountWrapper();
        wrapper.accountName = acc.Name;
        wrapper.contactCount = [SELECT COUNT() FROM Contact WHERE AccountId = :acc.Id];
        results.add(wrapper);
    }

    return results;
}
```

**Note**: All properties must have `@AuraEnabled` annotation.

## Testing Apex Controllers

### Test Class Structure

```apex
@isTest
private class HelloWorldControllerTest {

    @TestSetup
    static void setupTestData() {
        // Create test data
        List<Account> accounts = new List<Account>();
        for (Integer i = 0; i < 10; i++) {
            accounts.add(new Account(Name = 'Test Account ' + i));
        }
        insert accounts;
    }

    @isTest
    static void testGetAccountList() {
        Test.startTest();
        List<Account> results = HelloWorldController.getAccountList(5);
        Test.stopTest();

        System.assertEquals(5, results.size(), 'Should return 5 accounts');
    }

    @isTest
    static void testCreateAccount() {
        Test.startTest();
        Account result = HelloWorldController.createAccount('New Account', 'Technology');
        Test.stopTest();

        System.assertNotEquals(null, result.Id, 'Account should be created');
        System.assertEquals('New Account', result.Name, 'Name should match');
    }

    @isTest
    static void testErrorHandling() {
        Test.startTest();
        try {
            HelloWorldController.createAccount(null, 'Technology');
            System.assert(false, 'Should have thrown exception');
        } catch (AuraHandledException e) {
            System.assert(e.getMessage().contains('blank'), 'Error message should mention blank');
        }
        Test.stopTest();
    }
}
```

## Controllers in This Project

### HelloWorldController

**Location**: `/force-app/main/default/classes/HelloWorldController.cls`

**Methods**:

1. **getAccountList(Integer limitCount)** - Cacheable
   - Returns list of accounts with basic fields
   - Used with @wire in LWC

2. **createAccount(String accountName, String industry)** - Non-cacheable
   - Creates new account record
   - Returns created account with all fields

3. **getCurrentUserInfo()** - Cacheable
   - Returns current user information
   - Demonstrates wire service pattern

4. **searchAccounts(String searchTerm)** - Cacheable
   - Searches accounts by name
   - Demonstrates SOQL search pattern

5. **getStatistics()** - Cacheable
   - Returns aggregate statistics
   - Demonstrates complex return type

6. **bulkUpdateAccounts(List<Id> accountIds, String industry)** - Non-cacheable
   - Bulk updates account industry
   - Demonstrates bulkification pattern

**Features**:
- Comprehensive error handling
- Proper sharing rules (`with sharing`)
- Bulkified operations
- Input validation
- Detailed logging

## Best Practices Summary

1. **Always use `with sharing`** unless there's a specific reason
2. **Use `cacheable=true`** only for read-only methods
3. **Throw `AuraHandledException`** for LWC-friendly errors
4. **Bulkify all code** to handle multiple records
5. **Validate all inputs** before processing
6. **Log errors with context** for debugging
7. **Write comprehensive test classes** with 75%+ coverage
8. **Use bind variables** to prevent SOQL injection
9. **Check CRUD/FLS** permissions when appropriate
10. **Keep methods focused** on single responsibility

---

[← Back to Documentation Index](../README.md)

## External Resources
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/)
- [Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/)
- [Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)
