# Prompts Log

**Project**: Agent Force POC
**Purpose**: Track all user prompts and requests chronologically
**Format**: Date -> Primary Request -> Follow-up requests (if any)

---

## 2025-12-31

### Request: Create HelloWorld LWC Tutorial Component

**Primary Ask**: Create a comprehensive HelloWorld LWC component that demonstrates as many LWC capabilities as possible for use as a tutorial for developers and architects.

**Requirements**:
- Use `force-app` directory (not `dashboard-app`)
- Component must be deployable to home page
- Demonstrate extensive LWC capabilities
- Follow team conventions (API 64.0, SLDS styling, JZ attribution)
- Deploy to org with alias `agentforcepoc`

**Follow-up Requests**:
- Update implementation plan to use `force-app` instead of `dashboard-app`
- Ensure component can be added to home page
- Deploy code to org

**Implementation**:
- Created `helloWorldTutorial` LWC component in `force-app/main/default/lwc/`
- Created `HelloWorldController` Apex class for backend integration
- Component demonstrates 15+ LWC capabilities including:
  - Property decorators (@api, @wire)
  - Reactive properties and computed properties
  - Data binding (two-way)
  - Event handling (standard and custom)
  - Conditional and list rendering
  - Lifecycle hooks
  - Apex integration (wire and imperative)
  - Navigation
  - Lightning base components
  - Error handling and toast notifications
- Deployed successfully to `agentforcepoc` org
- Created comprehensive documentation in `.agent/` folder

**Documentation Created**:
- `.agent/README.md` - Main documentation index
- `.agent/Tasks/todo_1.md` - Implementation plan
- `.agent/System/project_structure.md` - Project organization
- `.agent/System/lwc_architecture.md` - LWC patterns and architecture
- `.agent/System/apex_controllers.md` - Apex integration patterns
- `.agent/SOP/creating_lwc_components.md` - Component creation procedure
- `.agent/SOP/apex_best_practices.md` - Apex coding standards
- `.agent/Prompts.md` - This file

**Related Files**:
- `/force-app/main/default/lwc/helloWorldTutorial/helloWorldTutorial.js`
- `/force-app/main/default/lwc/helloWorldTutorial/helloWorldTutorial.html`
- `/force-app/main/default/lwc/helloWorldTutorial/helloWorldTutorial.css`
- `/force-app/main/default/lwc/helloWorldTutorial/helloWorldTutorial.js-meta.xml`
- `/force-app/main/default/classes/HelloWorldController.cls`
- `/force-app/main/default/classes/HelloWorldController.cls-meta.xml`

---

## 2025-12-31 (Evening)

### Request: Update Documentation

**Primary Ask**: Perform a deep scan of the codebase and update all documentation to ensure it's comprehensive, accurate, and follows the .agent documentation structure with table of contents and related docs sections.

**Requirements**:
- Add table of contents to all documentation files
- Add "Related Documentation" sections
- Add navigation links back to README.md
- Create database schema documentation
- Organize documentation with proper headers and structure
- Update README.md with comprehensive index and tables
- Ensure no overlap between documentation files

**Implementation**:
- Created `database_schema.md` documenting Salesforce objects and data access patterns
- Added table of contents to all System and SOP documents
- Added "Related Documentation" sections to all docs
- Added navigation links (back to index) to all documents
- Completely restructured README.md with:
  - Table of contents
  - Getting started by role (Frontend/Backend/Full Stack)
  - Comprehensive tables for all documentation
  - Tech stack details
  - Component inventory
  - Contributing guidelines
  - External resources
- Separated external resources from related documentation
- All documents now have consistent structure

**Documentation Updated**:
- `.agent/README.md` - Complete restructure with tables and TOC
- `.agent/System/database_schema.md` - NEW: Data model documentation
- `.agent/System/project_structure.md` - Added TOC and related docs
- `.agent/System/lwc_architecture.md` - Added TOC and related docs
- `.agent/System/apex_controllers.md` - Added TOC and related docs
- `.agent/SOP/creating_lwc_components.md` - Added TOC and related docs
- `.agent/SOP/apex_best_practices.md` - Added TOC and related docs
- `.agent/Prompts.md` - This entry

**Documentation Structure**:
- All docs have "Related Documentation" section at top
- All docs have table of contents
- All docs have navigation back to README.md
- External resources separated from internal docs
- Clear hierarchy and organization

---

## 2025-12-31 (Late Evening)

### Request: Add Component to Sales App Home Page

**Primary Ask**: Add all the components to the home page of the Sales app.

**Follow-up Requests**:
- Deploy the code to org
- Open the org

**Implementation**:
- Created new FlexiPage `SalesAppHomePage.flexipage-meta.xml`
- Added helloWorldTutorial component to the page with configurable title
- Configured as AppPage (Home Page) type
- Deployed successfully to agentforcepoc org (Deploy ID: 0Afg5000001tqi9CAA)
- Updated documentation to reflect new FlexiPage

**Files Created/Modified**:
- `force-app/main/default/flexipages/SalesAppHomePage.flexipage-meta.xml` - NEW
- `.agent/Tasks/todo_2.md` - NEW: Implementation plan
- `.agent/README.md` - Updated with new task and FlexiPage
- `.agent/Prompts.md` - This entry

**Result**:
- Initially created SalesAppHomePage.flexipage-meta.xml with helloWorldTutorial component
- User reported not being able to see the component (likely app assignment/activation issue)
- Solution: Updated existing AgentForceHomePage.flexipage to include both helloWorld and helloWorldTutorial components
- Final deployment (Deploy ID: 0Afg5000001trMTCAY) succeeded
- Agent Force Home Page now displays both components and is immediately accessible to users

**Lesson Learned**:
When adding components to home pages, consider updating existing activated pages rather than creating new FlexiPages that may require additional app configuration.

---

## Template for Future Entries

```markdown
## YYYY-MM-DD

### Request: [Brief Title]

**Primary Ask**: [Description of main request]

**Requirements**:
- [Requirement 1]
- [Requirement 2]

**Follow-up Requests**:
- [Follow-up 1]
- [Follow-up 2]

**Implementation**:
- [What was implemented]
- [Key decisions made]

**Documentation Updated**:
- [Files created or modified]

**Related Files**:
- [File paths]
```
