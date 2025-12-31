/**
 * HelloWorld Tutorial Component
 * Author: JZ
 * Date: 2025-12-31
 * Description: Comprehensive LWC component showcasing various Lightning Web Component capabilities
 * for educational purposes. This component demonstrates property decorators, data binding,
 * event handling, Apex integration, lifecycle hooks, and more.
 */

import { LightningElement, api, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';
import getAccountList from '@salesforce/apex/HelloWorldController.getAccountList';
import createAccount from '@salesforce/apex/HelloWorldController.createAccount';
import getCurrentUserInfo from '@salesforce/apex/HelloWorldController.getCurrentUserInfo';

export default class HelloWorldTutorial extends NavigationMixin(LightningElement) {

    // ========== SECTION 1: PROPERTY DECORATORS ==========

    /**
     * @api decorator - Public property accessible from parent components
     * Can be set via Lightning App Builder or parent components
     */
    @api cardTitle = 'LWC Tutorial: Hello World Advanced';
    @api recordId; // Available when component is placed on record page

    /**
     * Reactive properties - Automatically re-render component when changed
     * No decorator needed in modern LWC (unless @api or @wire)
     */
    greeting = 'Hello, World!';
    currentDate = new Date().toLocaleDateString();
    counter = 0;

    // ========== SECTION 2: DATA BINDING PROPERTIES ==========

    userName = '';
    userEmail = '';
    selectedColor = 'blue';
    isChecked = false;
    selectedDate = '';

    // ========== SECTION 3: CONDITIONAL RENDERING ==========

    showSection = true;
    showAdvancedFeatures = false;

    // ========== SECTION 4: LIST RENDERING ==========

    items = [
        { id: '1', name: 'Lightning Web Components', description: 'Modern framework for Salesforce UI' },
        { id: '2', name: 'Apex', description: 'Salesforce backend programming language' },
        { id: '3', name: 'SOQL', description: 'Salesforce Object Query Language' },
        { id: '4', name: 'Triggers', description: 'Automated processes on data changes' }
    ];

    // ========== SECTION 5: PICKLIST OPTIONS ==========

    colorOptions = [
        { label: 'Red', value: 'red' },
        { label: 'Blue', value: 'blue' },
        { label: 'Green', value: 'green' },
        { label: 'Yellow', value: 'yellow' }
    ];

    // ========== SECTION 6: DATATABLE CONFIGURATION ==========

    columns = [
        { label: 'Account Name', fieldName: 'Name', type: 'text' },
        { label: 'Industry', fieldName: 'Industry', type: 'text' },
        { label: 'Phone', fieldName: 'Phone', type: 'phone' },
        { label: 'Website', fieldName: 'Website', type: 'url' }
    ];

    tableData = [];

    // ========== SECTION 7: LOADING & ERROR STATES ==========

    isLoading = false;
    error;
    apexError;

    // ========== SECTION 8: WIRE SERVICE - APEX INTEGRATION ==========

    userInfo;
    wiredUserResult;

    /**
     * @wire decorator - Automatically calls Apex method and provides reactive data
     * Data updates automatically when parameters change
     */
    @wire(getCurrentUserInfo)
    wiredUserInfo(result) {
        this.wiredUserResult = result;
        if (result.data) {
            this.userInfo = result.data;
            console.log('User Info Retrieved:', JSON.stringify(result.data, null, 2));
        } else if (result.error) {
            this.error = result.error;
            console.error('Error retrieving user info:', JSON.stringify(result.error, null, 2));
        }
    }

    // ========== SECTION 9: COMPUTED PROPERTIES (GETTERS) ==========

    /**
     * Getter - Computed property that recalculates when dependent properties change
     * Used in template as a regular property
     */
    get formattedGreeting() {
        return this.userName ? `${this.greeting} ${this.userName}!` : this.greeting;
    }

    get selectedColorClass() {
        return `color-box color-${this.selectedColor}`;
    }

    get counterMessage() {
        return `Button clicked ${this.counter} time${this.counter !== 1 ? 's' : ''}`;
    }

    get hasTableData() {
        return this.tableData && this.tableData.length > 0;
    }

    get hasError() {
        return this.error || this.apexError;
    }

    get toggleSectionLabel() {
        return this.showSection ? 'Hide Section' : 'Show Section';
    }

    // ========== SECTION 10: LIFECYCLE HOOKS ==========

    /**
     * constructor - Called when component is created
     * Use for initializing properties (can't access DOM yet)
     */
    constructor() {
        super();
        console.log('Lifecycle: constructor() - Component instance created');
        this.currentDate = new Date().toLocaleDateString();
    }

    /**
     * connectedCallback - Called when component is inserted into DOM
     * Use for initialization tasks, event listeners, etc.
     */
    connectedCallback() {
        console.log('Lifecycle: connectedCallback() - Component inserted into DOM');
        console.log('Record ID:', this.recordId || 'Not on a record page');
    }

    /**
     * renderedCallback - Called after every render of component
     * Use for operations that need DOM access
     * WARNING: Can be called multiple times, avoid infinite loops
     */
    renderedCallback() {
        console.log('Lifecycle: renderedCallback() - Component rendered');
    }

    /**
     * disconnectedCallback - Called when component is removed from DOM
     * Use for cleanup (removing event listeners, etc.)
     */
    disconnectedCallback() {
        console.log('Lifecycle: disconnectedCallback() - Component removed from DOM');
    }

    // ========== SECTION 11: EVENT HANDLERS ==========

    /**
     * Input change handler - Demonstrates two-way data binding
     */
    handleNameChange(event) {
        this.userName = event.target.value;
        console.log('Name changed to:', this.userName);
    }

    handleEmailChange(event) {
        this.userEmail = event.target.value;
        console.log('Email changed to:', this.userEmail);
    }

    handleColorChange(event) {
        this.selectedColor = event.detail.value;
        console.log('Color selected:', this.selectedColor);
    }

    handleCheckboxChange(event) {
        this.isChecked = event.target.checked;
        console.log('Checkbox state:', this.isChecked);
    }

    handleDateChange(event) {
        this.selectedDate = event.target.value;
        console.log('Date selected:', this.selectedDate);
    }

    /**
     * Button click handler - Demonstrates event handling
     */
    handleCounterIncrement() {
        this.counter++;
        console.log('Counter incremented to:', this.counter);

        // Show toast notification
        this.showToast('Success', `Counter: ${this.counter}`, 'success');
    }

    handleCounterReset() {
        this.counter = 0;
        console.log('Counter reset');
        this.showToast('Info', 'Counter has been reset', 'info');
    }

    /**
     * Toggle section visibility - Demonstrates conditional rendering
     */
    handleToggleSection() {
        this.showSection = !this.showSection;
        console.log('Section visibility toggled:', this.showSection);
    }

    handleToggleAdvanced() {
        this.showAdvancedFeatures = !this.showAdvancedFeatures;
        console.log('Advanced features visibility toggled:', this.showAdvancedFeatures);
    }

    // ========== SECTION 12: IMPERATIVE APEX CALLS ==========

    /**
     * Load accounts using imperative Apex call
     * Demonstrates async/await pattern and error handling
     */
    async handleLoadAccounts() {
        this.isLoading = true;
        this.apexError = undefined;

        try {
            // Imperative Apex call
            const result = await getAccountList({ limitCount: 10 });
            this.tableData = result;
            console.log('Accounts loaded:', JSON.stringify(result, null, 2));

            this.showToast('Success', `${result.length} accounts loaded`, 'success');
        } catch (error) {
            this.apexError = error;
            console.error('Error loading accounts:', JSON.stringify(error, null, 2));

            this.showToast('Error', this.reduceErrors(error), 'error');
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Create new account - Demonstrates imperative Apex with parameters
     */
    async handleCreateAccount() {
        if (!this.userName) {
            this.showToast('Warning', 'Please enter a name for the account', 'warning');
            return;
        }

        this.isLoading = true;

        try {
            const result = await createAccount({
                accountName: this.userName,
                industry: 'Technology'
            });

            console.log('Account created:', JSON.stringify(result, null, 2));
            this.showToast('Success', `Account "${result.Name}" created successfully`, 'success');

            // Reload accounts
            await this.handleLoadAccounts();

            // Reset form
            this.userName = '';
        } catch (error) {
            console.error('Error creating account:', JSON.stringify(error, null, 2));
            this.showToast('Error', this.reduceErrors(error), 'error');
        } finally {
            this.isLoading = false;
        }
    }

    // ========== SECTION 13: NAVIGATION ==========

    /**
     * Navigate to different page types using NavigationMixin
     */
    handleNavigateToHome() {
        this[NavigationMixin.Navigate]({
            type: 'standard__namedPage',
            attributes: {
                pageName: 'home'
            }
        });
    }

    handleNavigateToAccounts() {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Account',
                actionName: 'list'
            }
        });
    }

    handleNavigateToNewAccount() {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Account',
                actionName: 'new'
            }
        });
    }

    // ========== SECTION 14: CUSTOM EVENTS ==========

    /**
     * Dispatch custom event - Can be caught by parent components
     */
    handleDispatchCustomEvent() {
        const customEvent = new CustomEvent('tutorialevent', {
            detail: {
                message: 'Custom event from HelloWorld Tutorial',
                timestamp: new Date().toISOString(),
                counter: this.counter
            },
            bubbles: true,
            composed: true
        });

        this.dispatchEvent(customEvent);
        console.log('Custom event dispatched');
        this.showToast('Info', 'Custom event dispatched', 'info');
    }

    // ========== SECTION 15: UTILITY METHODS ==========

    /**
     * Show toast notification using lightning/platformShowToastEvent
     */
    showToast(title, message, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(event);
    }

    /**
     * Reduce errors to user-friendly message
     */
    reduceErrors(error) {
        if (!error) {
            return 'Unknown error';
        }

        if (Array.isArray(error.body)) {
            return error.body.map(e => e.message).join(', ');
        } else if (error.body && error.body.message) {
            return error.body.message;
        } else if (typeof error.body === 'string') {
            return error.body;
        } else if (error.message) {
            return error.message;
        }

        return JSON.stringify(error);
    }

    /**
     * Array manipulation examples - Demonstrates ES6+ features
     */
    handleArrayDemo() {
        // Map example
        const names = this.items.map(item => item.name);
        console.log('Map example - Names:', names);

        // Filter example
        const filtered = this.items.filter(item => item.name.includes('Apex'));
        console.log('Filter example:', JSON.stringify(filtered, null, 2));

        // Reduce example
        const totalLength = this.items.reduce((sum, item) => sum + item.name.length, 0);
        console.log('Reduce example - Total name length:', totalLength);

        // Destructuring example
        const [first, second, ...rest] = this.items;
        console.log('Destructuring - First:', first.name);
        console.log('Destructuring - Rest count:', rest.length);

        // Spread operator example
        const newItems = [...this.items, { id: '5', name: 'New Item', description: 'Added dynamically' }];
        console.log('Spread operator - New items count:', newItems.length);

        this.showToast('Success', 'Check console for array manipulation examples', 'info');
    }
}
