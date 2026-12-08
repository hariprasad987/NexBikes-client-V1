# NexBikes Brand Guidelines

Source of truth: `NexBikes_Design_System_v1.0.pdf` (v1.0, status in progress).

## Typography

### Orbitron — primary display font

Use only for page headings, bike names, secondary display headings, statistics, and large numbers. Orbitron content is always uppercase.

| Usage | Size | Weight |
| --- | ---: | --- |
| Page heading | 34px | Bold |
| Bike name / H1 | 24px | Bold |
| Heading 2 | 18px | Medium |
| Statistics | 48–90px | Adaptive |

### Inter — interface font

Use for all normal UI elements.

| Usage | Size | Weight |
| --- | ---: | --- |
| H1 | 24px | Medium |
| H2 | 18px | Semi Bold |
| Paragraph 1 | 16px | Regular / Medium |
| Paragraph 2 | 14px | Regular |
| Primary CTA | 16px | Medium |
| Secondary CTA | 14px | Medium |

## Approved palette

The supplied notification reference adds toast error `#D65445` and toast success `#56B72F`, used only for shared notification surfaces and icons.

The supplied onboarding confirmation tick uses `#F6F8F1` on the approved Nex Olive circle.

| Name | Value | Intended use |
| --- | --- | --- |
| Nex Deep End | `#0F2C2D` | Headings, login/signup buttons |
| Nex Olive | `#616C19` | Primary buttons |
| Nex Gravel | `#84714B` | Statistics bars |
| Nex Lime | `#C1DB79` | Logo, accent, subtle hover fill |
| Dark Grey | `#333333` | Sub-headings |
| Medium Grey | `#828282` | Paragraph text |
| Light Grey | `#BDBDBD` | Placeholder text |
| Border Grey | `#E0E0E0` | Borders and dividers |
| Dashboard Grey | `#F6F6F6` | Dashboard background |
| Black | `#000000` | Base color |
| White | `#FFFFFF` | Base color |

### Supplied login artwork colors

The approved auth compositions include a small set of exact artwork values in addition to the core product palette. They are limited to auth pages and official provider artwork: logo olive `#626E2F`, logo deep `#012B2B`, title black `#111111`, auth ink `#0E121A`, muted text `#888888`, divider `#E7E7E7`, inactive pagination `#164A4B`, password-reset panel teal `#16494B`, the supplied `#B8DC83` password-reset ring transparencies, and the official Google icon colors. Their implementation tokens remain centralized in `src/styles/tokens/colors.scss`.

The approved signup onboarding sidebar uses a `314.6deg` gradient from auth reset panel teal at `13.2%` to dashboard deep teal at `66.57%`. Its current step uses the supplied Nex Lime outlined icon artwork; non-current steps use the same artwork in a subdued disabled treatment.

Signup onboarding controls use the supplied compact `0 2px 4px` soft shadow, while the selected-bike details and bike-added confirmation cards use the supplied `0 4px 4px` panel shadow. The emphasized activity-app card uses its supplied `0 4px 8px` soft shadow. The updated bike listing uses one bordered card around the brand, model, image, and four specifications; selected cards use a Nex Olive outline. The bike-added success banner uses the approved 14% Nex Lime surface.

### Supplied Garage composition colors

The My Garage reference uses `#F2F4F4` for its content canvas, white bike cards with `#E0E0E0` borders, red `#E74C3C` critical status, amber `#CC8900` inspection status, and green `#168B40` good status. These values are centralized in the Garage tokens.

Garage bike cards place the primary badge and three-dot action menu at the upper right. The menu uses a 192px white bordered panel. The selected bike uses 8px by 40px rounded health segments with the dashboard teal fill gradient and pale outlined empty segments; its mileage, time, specification, and action icons follow the supplied Garage reference.

The bike action menu uses the supplied `#D35D52` remove icon, with its menu positioned to the right of the trigger when space permits and to the left near the viewport edge.

Bike Parts Categories status tags use the supplied critical hexagon, inspection triangle, and `#1F8B3A` good check icons. Part counts beside category names use regular weight.

The approved Garage composition adds exact, page-scoped semantic values for selected bikes, secondary actions, maintenance states, connected-app states, bike-part health states, edit controls, and the ride-usage chart. These values include action green `#55781F`, selected green `#626E2F`, primary-bike toggle green `#51B541`, content ink `#1D1D1D`, secondary slate `#6B7280`, the supplied 60% `#F2F2F2` edit-panel surface, installed-part text `#4B5563`, installed-part surface `#F3F4F6`, alert red `#EB5757`, alert icon red `#EF4444`, bike-part attention reds `#E34343` and `#E34242`, bike-part excellent blue `#1D4ED8`, bike-part good amber `#B45309`, success green `#67B470`, chart orange `#F97316`, and their supplied muted surfaces and chart/shadow transparencies. The part-details drawer and modal dialogs use the supplied 25% black content overlay. These values are limited to reproducing the supplied Garage design and are centralized as `--color-garage-*`, `--color-black-*`, and `--shadow-garage-*` tokens in `src/styles/tokens/colors.scss`.

The supplied Garage edit-bike refinement uses lock grey `#8E8E93` and inactive toggle grey `#D4DBDE`, centralized as `--color-garage-lock` and `--color-garage-toggle-off`. Its primary-bike panel uses Inter 16px/500 with 19px line height for the label and Inter 14px/400 with 17px line height for the description, with 24px padding and a 10px row gap.

### Supplied Dashboard composition colors

The approved Dashboard composition adds page-scoped deep teal surfaces `#082B2C`, `#14313A`, and `#164849`; sidebar border teal `#204041`; action olive `#626E2F`; collapsed-sidebar logo green `#B8DC83`; status green `#61A061`; progress olive `#9BA47D`; notification red `#FB1C1B`; profile-arrow grey `#9B9DA3`; and the supplied soft border and panel-tint values. They are limited to reproducing the supplied Dashboard and shared signed-in shell reference and are centralized as `--color-dashboard-*`, `--shadow-dashboard-*`, and `--background-dashboard-*` tokens in `src/styles/tokens/colors.scss`.

## General rules

- Maintain the typography hierarchy consistently.
- Avoid introducing colors outside the approved palette without design approval.
- Frontend validation uses the approved alert red `#EB5757` for invalid field labels and control borders.
- Statistics typography remains adaptive until the design phase is finalized.
- Keep the product voice direct, calm, capable, and useful.

The supplied spare-parts and maintenance-resource tables use resource ink `#0F172A` and header surface `#F7F7F7`, centralized as `--color-garage-resource-ink` and `--color-garage-resource-header`. All application scrollbars share the Add Your Bike 8px rounded Border Grey track and inset Medium Grey thumb.

### Supplied Connected Apps composition

The supplied Connected Apps design approves border `#D9D9D9`, copy `#3E4958`, divider `#E4E5E7`, connected status `#E8F4E3` / `#0F3807`, disconnected status `#EFF1F4` / `#0D132C`, benefit check `#0D8008`, and disconnect action `#EC3836` / `#FFCFCE`. These page-specific values use `--color-connected-*` tokens. Cards reuse the approved subtle section shadow, provider logo assets, and shared controls.

The dashboard reference uses shell gradient teal `#174A4B` to deep teal `#082B2C` at 325.37°, and white cards with 4px/16px/6% and 4px/8px/6% black shadows. These dashboard-only values are centralized in `colors.scss`.

The Garage Status maintenance-due icon uses the supplied amber `#F2A609` hexagon with a white exclamation mark.

The dashboard summary-card hover uses a pale olive tint and olive border. Garage health uses individual 3px rounded segments with teal filled bars and light grey outlined bars; action badges use the supplied red and amber symbols.

Dashboard Garage Status actions use a 42px minimum height, 8px radius, 14px horizontal padding, and a 4px content gap. All Good uses `#CDF0D8` for its border. Maintenance Due Soon uses `#FEEEC8` for its border and `#603D0E` for its text.

The dashboard quick actions use the supplied white bike, rider, and tools silhouettes at their small native sizes on a `#163C3D` three-sector half wheel. Each icon and label forms a centered block within its sector. Each sector highlights with a muted green fill and lime outline on hover. The inner half disc and outer sectors form one half wheel that rotates into view and reverses on close; the plus-to-cross control follows the same timing. The shared sidebar has a lime circular edge toggle at the content boundary.

The signed-in sidebar shows Dashboard, My Garage, Find Bike Parts, Bike Maintenance, and Ride Logs below the logo, with Support Tickets fixed at the bottom. The maintenance and rider icons use the supplied silhouettes. The header uses two outlined lime notification controls, lime count badges, and a rounded-square rider portrait. The quick-action wheel opens without dimming the dashboard and keeps its white close control aligned with the closed plus button.

Sidebar navigation keeps the selected page in a dark teal outlined row with a lime icon. Hovering another option shows a brighter teal gradient while its icon and label remain white.

The client browser favicon uses the Admin Panel logo on light browser themes and the Data Manager favicon on dark browser themes. Both files are copied from their respective applications without visual changes. The favicon link follows the browser's `prefers-color-scheme` setting and updates when that setting changes.
