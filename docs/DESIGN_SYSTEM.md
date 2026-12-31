# KnowSky404 Design System (KDS)

English · [简体中文](DESIGN_SYSTEM.zh-CN.md)

Shared baseline · 1.6.0. Adopt per project on web, mobile and desktop. Measurements come from web samples. Use native metrics, type scaling and accessibility settings on each platform. Preserve product branding and platform conventions.

## Choose a design style by task

Choose per surface or flow. Identify what the user wants to learn or accomplish. Record the reason and keep navigation stable within a flow.

- Content sites (content) support reading, exploration and reference. Examples include [ziteng.li](https://ziteng.li/) and the [KDS handbook](https://kds.knowsky404.com/). Use top text navigation, heading hierarchy, whitespace and hairlines. Start with Paper White, using #0D0D0D text on white in light mode and #F9F9F9 on #0D0D0D in dark mode. Preserve the colors of works and samples.
- Tool applications (tool) support repeated operations on objects, editing or task execution. Examples include Pinora capture, PitchLab practice and FlareMail triage. Favor icons for frequent actions, use accents sparingly and preserve working context. The workspace, app color and scroll-to-collapse defaults below apply to these surfaces.
- Map mixed products by area. Use content for a help center and tool for its editor. Search, favorites and export can reuse tool controls inside the handbook while retaining content navigation. Apply shared controls, accessibility, recovery and destructive safeguards to both styles wherever relevant. Preserve approved brand and platform differences and migrate existing products within the reviewed scope.

## Reuse by scenario

Nine reference scenarios sit under two styles. Define the task, then select layout, interactions and palette independently. Compose examples while preserving approved branding and platform conventions.

- Content covers personal blogs (ziteng.li), handbooks (KDS) and tool directories (PureTools home).
- Tool covers desktop capture (Pinora), focused practice (PitchLab), triage (FlareMail), monitoring (SingDeck), input and output (PureTools JSON) and personal records (GistLedger).
- Start with Jade Teal (jade) for monitoring, Indigo Violet (indigo) for developer tools and Ledger Slate (ledger) for records. These [library](../tools/kds/README.md) adaptations preserve Iris Violet as the general default. Distinguish original values, adaptations and display ramps. Record source, version and rationale for changes.
- Name chart series separately from business roles. Label upload and download, income and expenses with units, values and line styles or symbols. Keep success, warnings, errors and destructive actions independent of transaction direction. Check text on its actual background before using any chart color for type.
- Specify units, dates, precision and locale for entry. Preview consequences, preserve failed input and prevent duplicate writes on retry. Use the same filtered scope for summaries, details and exports. Use synthetic data for examples and evaluation.

## Tool application visuals and navigation

Select rules by task and platform. Use the [Web guidelines](WEB_DESIGN.md) for desktop Web workspaces and the next section for Windows and macOS native workspaces. For hybrid apps, choose by interaction context and document approved exceptions.

- Prefer icons alone for primary navigation, toolbars and frequent actions. Use regular strokes, accessible names, keyboard focus and desktop tooltips on hover and focus. Add text for ambiguous actions. Name the action in secondary menus, consequences and destructive confirmations.
- Use moderate density and one card per independent item. Avoid nesting. Start with 12 px vertical padding per side, 20 px reading margins, 14 / 18 px body and heading type, and 12 px custom corners.
- Use the default color roles below. Mark selection with a tinted background and expose the selected state to assistive technology. Use a light shadow on overlays.
- On phones and tablets, prefer a floating glass capsule. Try bottom icons on phones and adjust for one-handed reach. Prefer top placement on landscape tablets. Allow the last item to scroll clear. Use an opaque fallback for reduced transparency or poor contrast.
- Slide into full detail pages on mobile. Start brief feedback at 160 ms. State changes must remain clear with reduced motion.

## Native Windows and macOS workspaces

Share the defaults below while respecting each platform’s window behavior, menus, shortcuts and accessibility conventions. Apply only relevant features. A tool without documents can omit tabs.

- Display the location or path and frequent icon tools in the title bar. Reserve system controls and drag regions. In narrow windows, shorten intermediate path segments first and move secondary actions to an overflow menu.
- Allow sidebar collapse while retaining selection and keyboard focus. Use horizontal tabs for multiple documents. Restore each document’s selection and reading position on return.
- Prefer system translucency for window chrome. Keep text and work content legible. Use opaque surfaces under reduced transparency, high contrast or distracting backgrounds.
- Center quick previews and searchable command panels. Offer clickable triggers. On dismissal, restore trigger focus, selection and scroll positions in both the content and outer window. Keep contextual menus and permanent deletion confirmation anchored to the trigger.
- Place the retry overlay at the top right of the content area, clear of title bars and active controls. If constrained, reposition along the top without displacing content. Keep success feedback and undo at the bottom.

## Tool application default colors

Start new tool surfaces with neutral grays, a soft white canvas (#F8F8F8) in light mode and charcoal (#171719) in dark mode. Use #FFFFFF and #222225 for cards, with #242424 and #F3F3F3 for body text respectively.

Use a medium-saturation Iris Violet primary (#7234DF), brightened to #B08DED in dark mode. Limit accents to primary actions, selected items and a few key data points. Pair solid primary buttons with white foregrounds in light mode and black foregrounds in dark mode. Give status messages tinted surfaces with text and symbols. Preserve distinct success, warning and error meanings.

These are composed interface defaults. Keep original library families intact and allow existing products to retain their branding. Check text, graphics and focus contrast on actual surfaces.

## Shared controls

- Use softly filled fields with persistent labels and clear focus. Open search in a separate floating panel and restore the trigger and prior view on close.
- Prefer segmented controls for a few exclusive options, toggle chips for multiple selection and thin-track switches for immediate settings. Expose selection visually and programmatically. Preserve generous hit areas.
- Reserve the final layout with skeletons during loading. Use static placeholders under reduced motion. Explain relevant recommendations in empty states and retain a clear-filter or create action.
- Show concise text above icons on hover and focus. Reposition if needed. Prefer numbered table pagination and correct the page after filtering.
- Use the top retry overlay below. Compare content bounds and scroll offsets before, during and after dismissal or retry. The notification must never shift content. Keep undo at the bottom.

## Frequent actions

| Scenario | Default behavior |
| --- | --- |
| Staged swipe | Reveal actions on a short swipe and perform a reversible default on a long swipe. Offer equivalent buttons or menus. Never permanently delete by swipe alone. |
| Undo | Show the result and undo at the bottom, clear of navigation, keyboard and safe areas. Restore the item and its position. |
| More actions | Anchor a menu near the trigger. Preserve the list and selection. |
| Drafts | Autosave and allow resuming after leaving. Preserve input and flag unsaved changes on failure. |
| Retry | Show the cause, retry and dismiss actions in a nonmodal overlay at the top. Keep it out of content flow and clear of window controls. Preserve focus, input, scroll position and selection. Prevent duplicate submissions. Check uncertain send outcomes before retrying. |
| Permanent deletion | Use the anchored confirmation below. |
| Reading in tools | Collapse navigation when scrolling down and restore it on reverse scroll. Preserve list position, filters and selection on return. |

## Permanent deletion

Anchor a separate popover to the trigger above or below the target row or card. Keep the target visible where possible. Flip placement or scroll inside the popover when constrained. Never replace a row, insert a confirmation row, expand the card or displace surrounding content.

Identify the target and irreversible consequence. Label both Cancel and Permanently delete. Focus Cancel initially. Cancel, Escape and outside activation dismiss the popover and restore trigger focus. Only explicit confirmation executes deletion.

## Adoption and verification

Use [initialization section 4.1](PROJECT_INITIALIZATION.md) for adoption and [workflow section 5.1](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) for evidence and verdicts. An optional [Codex review prompt](../prompts/codex/ui-ux-review.md) is available.

Record a reviewed Manifest commit, applicable flows, platform exceptions and evidence locally. Pilot one frequent flow before expanding. Use synthetic data. Report builds, rendered checks and physical-device tests separately.

- Check narrow and wide windows, enlarged text and supported themes for focus, readability, occlusion and alternative controls.
- Within the same viewport, compare scroll offset and target and neighboring row bounds before opening, while open and after dismissal. All three must match. Cancellation deletes nothing and confirmation removes only the target.
- Exercise save failure, sync failure, undo and return. Check input, item identity, position and duplicate actions. Flag missing rendered checks as pending visual review.
- Verify resizing, system controls, dragging, sidebar collapse, tab switching and dismissal of quick views and command panels on Windows and macOS separately where supported. Test keyboard and pointer paths with visible focus. Record OS version, display scale and material fallback. Browser simulations inform preferences only. Mark untested native behavior pending.
- Separate design decisions from product acceptance. Run targeted comparisons when a real task exposes a tradeoff the baseline cannot resolve. Fix verified defects directly and document platform exceptions locally.
