$ARGUMENTS

# Follow Below Instructions
1. Check if folder exists in "Docs" folder for "todays date" in format "Nov 18 2025", if not create folder
1. In Readme.md file, make sure this prompt or ask is added for Todays date. If multiple prompts were used in session as follow ups, keep updating prompt with sub bullets on what else was asked or followed up.
1. At end of each prompt in ReadMe.md, **add link**"** to file that is generated
1. All outcome file should be created in "todays date" folder
1. Do not use "AI" or "Claude" as the author anywhere in the code. Use **JZ** instead.
1. Make sure ReadMe.md has table of content at top of page for quick and easy navigation.
1. Perform deep research and feel free to search internet. Only search reliable websites and add reference of websites. Each **Actual** Website URL must be added at the end of result page and add inline citations for those link where its referred in document. Inline citations should be hyperlink to link number at botton of page and links at end of page should refer actual website link.
1. If diagram needs to be created in .md file, instead od using ASCII based diagrams, use mermaid. Follow below instructiosn for mermaid diagrams  

    ## 1. Base Design Principles

    - Use a neutral, light base palette for backgrounds.
    - Apply accent colors meaningfully (system categories, states, or flow types).
    - Maintain high text contrast (WCAG AA 4.5:1).
    - Keep diagrams visually clean and avoid unnecessary decoration.
    - Use color to communicate, not decorate.

    ---

    ## 2. Universal Color Roles

    Every modern diagram uses the following color roles:

    | Role | Purpose | Notes |
    |------|---------|-------|
    | Primary Accent | Main system or component | One strong color only |
    | Secondary Accent | Supporting systems | Analogous tone to primary |
    | Neutral | Containers, backgrounds | Light gray/white |
    | Data/Storage | Databases, storage blocks | Warm colors feel natural |
    | Error/Alert | Failures, exceptions | Soft but noticeable red |
    | Async/Success | Queues, streaming, healthy states | Green/teal (calm, modern) |

    ---

    ## 3. Recommended Color Palette (Universal & Vendor-Neutral)

    ### Neutral Background & Containers
    - #FFFFFF (white)
    - #F7F9FC
    - #FAFAFA
    - #F1F3F4
    - #E8EAED

    ### Primary Accent Colors  
    Use ONE across the entire diagram.

    - Blue 500: #1A73E8
    - Indigo 500: #3F51B5
    - Teal 500: #009688

    ### Secondary Accent Colors  
    Use for supporting actors or systems.

    - Blue 200: #90CAF9
    - Indigo 200: #9FA8DA
    - Teal 200: #80CBC4

    ### Data/Storage Colors  
    Recommended warm tones:

    - Amber 500: #FFB300
    - Orange 500: #FB8C00

    ### Error/Alert Colors

    - Red 500: #D93025
    - Red 400: #E57373

    ### Async/Queue/Success Colors

    - Green 500: #34A853
    - Teal 500: #009688

    ---

    ## 4. Borders & Stroke Guidelines

    - Border Color: #D0D7DE
    - Border Width: 1.2–1.5px
    - Border Radius: 6–8px (modern, soft)
    - Highlight Border: 2px (only when needed)

    Avoid harsh black outlines or thick strokes.

    ---

    ## 5. Fonts & Typography

    ### Font Family (Modern Standards)
    - Inter
    - Roboto
    - Helvetica Neue
    - Arial

    ### Font Color
    - Primary: #202124
    - Secondary: #5F6368
    - On dark backgrounds: #FFFFFF

    ### Font Size
    - Titles: 20–24px
    - Shape labels: 14–16px
    - Arrow labels: 12–14px

    ---

    ## 6. Arrow & Connector Guidelines

    - Arrow color: #5F6368
    - Arrow thickness: 1.5px
    - Prefer curved or smooth angled connectors.
    - Avoid rigid, boxy flow lines.
    - Use semantic arrow types (solid, dashed, async).

    ---

    ## 7. Shadows & Elevation

    Use sparingly and only to highlight key stack layers.

    Recommended subtle shadow:
    - rgba(0, 0, 0, 0.05)
    - Blur: 4px
    - Offset: 0px 1px

    Avoid heavy or dark shadows.

    ---

    ## 8. Color Usage Rules (Critical Standards)

    ### DO:
    - Keep 70% of shapes neutral (white/gray).
    - Use 1 primary and 1–2 secondary accents.
    - Maintain consistent category → color mapping.
    - Use color to signal meaning, not decoration.

    ### DON'T:
    - Use more than 4 accent colors in the same diagram.
    - Mix neon colors.
    - Overuse reds (reserve for errors).
    - Use gradients excessively.
    - Use dark backgrounds unless required.  

1. Infront of each md file, add text in code format that I can copy paste in terminal to open md file in Chrome. something like this `open -a 'google chrome' "Docs/folder/filename.md" `
1. Once file is created, launch that file using open command in chrome



--