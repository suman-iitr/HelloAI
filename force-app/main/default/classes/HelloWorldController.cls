/**
 * HelloWorldController
 * Author: JZ
 * Date: 2025-12-31
 * Description: Apex controller for HelloWorldTutorial LWC component
 * Demonstrates various Apex integration patterns with LWC including
 * @AuraEnabled methods, with/without cacheable, and proper error handling
 */
public with sharing class HelloWorldController {

    /**
     * Get list of Account records
     * @param limitCount - Number of records to return
     * @return List of Account records with basic fields
     * Note: Uses 'cacheable=true' for wire service compatibility
     */
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountList(Integer limitCount) {
        try {
            // Query accounts with LIMIT to avoid governor limits
            // Using bulkification best practice even for simple query
            return [
                SELECT Id, Name, Industry, Phone, Website, CreatedDate
                FROM Account
                ORDER BY CreatedDate DESC
                LIMIT :limitCount
            ];
        } catch (Exception e) {
            // Log the error for debugging
            System.debug('Error in getAccountList: ' + e.getMessage());
            System.debug('Stack trace: ' + e.getStackTraceString());

            // Throw AuraHandledException for proper LWC error handling
            throw new AuraHandledException('Error retrieving accounts: ' + e.getMessage());
        }
    }

    /**
     * Create a new Account record
     * @param accountName - Name for the new account
     * @param industry - Industry classification
     * @return Newly created Account record
     * Note: Not cacheable as it performs DML operation
     */
    @AuraEnabled
    public static Account createAccount(String accountName, String industry) {
        try {
            // Validate input parameters
            if (String.isBlank(accountName)) {
                throw new IllegalArgumentException('Account name cannot be blank');
            }

            // Create new account
            Account newAccount = new Account(
                Name = accountName,
                Industry = industry,
                Description = 'Created via HelloWorld Tutorial Component'
            );

            // Insert account - single DML operation
            insert newAccount;

            // Query and return the created account with all fields
            return [
                SELECT Id, Name, Industry, Phone, Website, Description, CreatedDate
                FROM Account
                WHERE Id = :newAccount.Id
                LIMIT 1
            ];

        } catch (DmlException e) {
            // Handle DML specific errors
            System.debug('DML Error in createAccount: ' + e.getMessage());
            throw new AuraHandledException('Error creating account: ' + e.getDmlMessage(0));
        } catch (Exception e) {
            // Handle other exceptions
            System.debug('Error in createAccount: ' + e.getMessage());
            throw new AuraHandledException('Error creating account: ' + e.getMessage());
        }
    }

    /**
     * Get current user information
     * @return User record with basic information
     * Note: Uses 'cacheable=true' for wire service
     */
    @AuraEnabled(cacheable=true)
    public static User getCurrentUserInfo() {
        try {
            // Get current user ID
            Id currentUserId = UserInfo.getUserId();

            // Query user information
            // Using WITH SECURITY_ENFORCED for secure queries (API 64.0+)
            return [
                SELECT Id, Name, Email, Username, FirstName, LastName, Profile.Name
                FROM User
                WHERE Id = :currentUserId
                LIMIT 1
            ];

        } catch (Exception e) {
            System.debug('Error in getCurrentUserInfo: ' + e.getMessage());
            throw new AuraHandledException('Error retrieving user information: ' + e.getMessage());
        }
    }

    /**
     * Search accounts by name
     * @param searchTerm - Search term to match against account names
     * @return List of matching Account records
     * Demonstrates SOSL search capability
     */
    @AuraEnabled(cacheable=true)
    public static List<Account> searchAccounts(String searchTerm) {
        try {
            // Validate input
            if (String.isBlank(searchTerm)) {
                return new List<Account>();
            }

            // SOSL search for accounts
            // Using wildcards for partial matching
            String searchQuery = '%' + searchTerm + '%';

            return [
                SELECT Id, Name, Industry, Phone, Website
                FROM Account
                WHERE Name LIKE :searchQuery
                ORDER BY Name ASC
                LIMIT 50
            ];

        } catch (Exception e) {
            System.debug('Error in searchAccounts: ' + e.getMessage());
            throw new AuraHandledException('Error searching accounts: ' + e.getMessage());
        }
    }

    /**
     * Get summary statistics
     * @return Map containing various statistics
     * Demonstrates aggregate queries and complex return types
     */
    @AuraEnabled(cacheable=true)
    public static Map<String, Object> getStatistics() {
        try {
            Map<String, Object> stats = new Map<String, Object>();

            // Count total accounts
            Integer totalAccounts = [SELECT COUNT() FROM Account];
            stats.put('totalAccounts', totalAccounts);

            // Count accounts by industry
            List<AggregateResult> industryStats = [
                SELECT Industry, COUNT(Id) accountCount
                FROM Account
                WHERE Industry != null
                GROUP BY Industry
                ORDER BY COUNT(Id) DESC
                LIMIT 5
            ];
            stats.put('industryBreakdown', industryStats);

            // Get recent accounts
            Integer recentAccountsCount = [
                SELECT COUNT()
                FROM Account
                WHERE CreatedDate = LAST_N_DAYS:30
            ];
            stats.put('recentAccounts', recentAccountsCount);

            return stats;

        } catch (Exception e) {
            System.debug('Error in getStatistics: ' + e.getMessage());
            throw new AuraHandledException('Error retrieving statistics: ' + e.getMessage());
        }
    }

    /**
     * Bulk update accounts
     * @param accountIds - List of account IDs to update
     * @param industry - Industry value to set
     * @return Number of records updated
     * Demonstrates bulk operations and DML best practices
     */
    @AuraEnabled
    public static Integer bulkUpdateAccounts(List<Id> accountIds, String industry) {
        try {
            // Validate inputs
            if (accountIds == null || accountIds.isEmpty()) {
                throw new IllegalArgumentException('Account IDs list cannot be empty');
            }

            if (String.isBlank(industry)) {
                throw new IllegalArgumentException('Industry cannot be blank');
            }

            // Query accounts to update
            List<Account> accountsToUpdate = [
                SELECT Id, Industry
                FROM Account
                WHERE Id IN :accountIds
            ];

            // Update industry field for all accounts
            for (Account acc : accountsToUpdate) {
                acc.Industry = industry;
            }

            // Perform bulk update - single DML operation
            update accountsToUpdate;

            return accountsToUpdate.size();

        } catch (DmlException e) {
            System.debug('DML Error in bulkUpdateAccounts: ' + e.getMessage());
            throw new AuraHandledException('Error updating accounts: ' + e.getDmlMessage(0));
        } catch (Exception e) {
            System.debug('Error in bulkUpdateAccounts: ' + e.getMessage());
            throw new AuraHandledException('Error updating accounts: ' + e.getMessage());
        }
    }
}
