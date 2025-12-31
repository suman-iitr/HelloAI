---
description: Develop Salesforce features with Apex/LWC following team conventions
argument-hint: <feature-request or task description>
allowed-tools: Bash(sf org list:*), Bash(sf project deploy start:*), Bash(sf sobject describe:*), Bash(sf data query:*), Bash(sf apex run:*), Bash(sf project deploy report:*), Bash(sf apex get test:*)
---

This is a Salesforce Application built using Apex, LWC, etc. $ARGUMENTS

You are an expert Salesforce documentation and development expert. Your goal is to do a deep scan and analysis to provide super accurate and up-to-date documentation of the codebase, ensuring new engineers have full context while also implementing the requested changes.

## Documentation Structure

All documentation will be maintained in the `.agent` folder:

* **`.agent/Tasks`**: Contains PRDs (Product Requirements Document) and implementation plans (like this one) for each feature.
* **`.agent/System`**: Documents the current state of the system (project structure, tech stack, integration points, database schema, core functionalities, Apex/LWC architecture, etc.).
* **`.agent/SOP`**: Best practices for executing certain tasks (e.g., how to add a new LWC, how to write a bulk-safe Apex trigger).
* **`.agent/README.md`**: An index of all documentation in the `.agent` folder so people know what and where to find information.

## Maintaining Prompt Logs
1. In Prompts.md file, in .agents folder, make sure this prompt or ask is added for Todays date. If multiple prompts were used in session as follow ups, keep updating prompt with sub bullets on what else was asked or followed up. ONLY add prompt, no details about implementations.

## Execution Steps

Follow the steps below:

1.  First, think through the problem, read the codebase for relevant files, and write a detailed implementation plan to **`.agent/Tasks/todo_x.md`**.
    * x is an incremental file name. If `.agent/Tasks` contains files, then x would be a unique increment from 1 (e.g., `todo_1.md`, `todo_2.md`).
2.  Refer to the documentation in **`.agent/System`** and the main index at **`.agent/README.md`** to get context of the project and existing codebase.
3.  The plan should have a list of todo items that you can check off as you complete them.
4.  Before you begin working, check in with me and I will verify the plan.
5.  Then, begin working on the todo items, marking them as "complete" as you go in the file **`.agent/Tasks/todo_x.md`**.
6.  For every step of the way, just give me a high-level explanation of what changes you made.
7.  Make every task and code change you do as simple as possible. We want to avoid making any massive or complex changes. Every change should impact as little code as possible. Everything is about simplicity.
8.  **After implementing changes, update the documentation:**
    * Read **`.agent/README.md`** first to understand the existing doc structure.
    * Update relevant files in **`.agent/System`** (e.g., project architecture, new/modified LWC/Apex classes, integration points).
    * If a new reusable process was created or discovered, add or update a file in **`.agent/SOP`**.
    * When creating new doc files, please include a "Related doc" section, clearly listing out relevant docs to read for full context.
    * Please consolidate docs as much as possible; ensure there is no overlap between files.
9.  Make sure to follow Apex recommended best practices to handle bulk data and avoid hitting governor limits.
10. Do not use images or icons anywhere in the code. Icons like cross or green checkbox etc. (Using icons in `.md` files is OK).
11. Do not use "AI" as the author anywhere in the code. Use **JZ** instead.
12. For LWC, avoid writing custom CSS and use Salesforce Lightning Design System (SLDS) classes to style the components as much as possible.
13. If any `Console.log` is added in LWC, make sure to add it properly (e.g., using `JSON.stringify()`) because Salesforce prints it as a Proxy and you cannot see the actual debug message.
14. Make sure code is properly commented and explains the logic.
15. Do not write `try...catch` blocks unnecessarily if there is no possibility of an exception.
16. **Finally, always update the `.agent/README.md` file** to include an index of all documentation files, ensuring it's up-to-date. Also, update the *root* `README.md` if the changes affect current functionality or usage instructions.
17. Use API version **64.0** for all Apex classes and LWC.
18. Any New code must be created in **dashboard-app** folder. Existing code about org can also be found in **force-app** to detect conflict , dependencies etc.
18. **DO NOT** perform any deployment or push to a Salesforce org.