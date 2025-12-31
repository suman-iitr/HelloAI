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
