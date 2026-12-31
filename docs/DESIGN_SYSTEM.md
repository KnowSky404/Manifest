# KnowSky404 Design System (KDS)

English · [简体中文](DESIGN_SYSTEM.zh-CN.md)

Shared baseline · 1.3.0. Adopt per project on web, mobile and desktop. Measurements come from web samples. Use native metrics, type scaling and accessibility settings on each platform. Preserve product branding and platform conventions.

## Visuals and navigation

For desktop Web workspaces, use the [Web guidelines](WEB_DESIGN.md) for layout, type, navigation and quick views. The defaults below apply elsewhere.

- Prefer icons alone for primary navigation, toolbars and frequent actions. Use regular strokes, accessible names, keyboard focus and desktop tooltips on hover and focus. Add text for ambiguous actions. Name the action in secondary menus, consequences and destructive confirmations.
- Use moderate density and one card per independent item. Avoid nesting. Start with 12 px vertical padding per side, 20 px reading margins, 14 / 18 px body and heading type, and 12 px custom corners.
- Use the default color roles below. Mark selection with a tinted background and expose the selected state to assistive technology. Use a light shadow on overlays.
- Use a floating translucent glass capsule. Try bottom placement on compact screens and prefer the top on wide screens. Allow the last item to scroll clear. Use an opaque fallback for reduced transparency or poor contrast.
- Slide into detail views. Start brief feedback at 160 ms. State changes must remain clear with reduced motion.

## Default colors

Start new projects with neutral grays, a soft white canvas (#F8F8F8) in light mode and charcoal (#171719) in dark mode. Use #FFFFFF and #222225 for cards, with #242424 and #F3F3F3 for body text respectively.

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
| Reading | Collapse navigation when scrolling down and restore it on reverse scroll. Preserve list position, filters and selection on return. |

## Permanent deletion

Anchor a separate popover to the trigger above or below the original message row. Keep the target visible where possible. Flip placement or scroll inside the popover when constrained. Never replace a row, insert a confirmation row, expand the card or displace surrounding content.

Identify the target and irreversible consequence. Label both Cancel and Permanently delete. Focus Cancel initially. Cancel, Escape and outside activation dismiss the popover and restore trigger focus. Only explicit confirmation executes deletion.

## Adoption and verification

Use [initialization section 4.1](PROJECT_INITIALIZATION.md) for adoption and [workflow section 5.1](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) for evidence and verdicts. An optional [Codex review prompt](../prompts/codex/ui-ux-review.md) is available.

Record a reviewed Manifest commit, applicable flows, platform exceptions and evidence locally. Pilot one frequent flow before expanding. Use synthetic data. Report builds, rendered checks and physical-device tests separately.

- Check narrow and wide windows, enlarged text and supported themes for focus, readability, occlusion and alternative controls.
- Within the same viewport, compare scroll offset and target and neighboring row bounds before opening, while open and after dismissal. All three must match. Cancellation deletes nothing and confirmation removes only the target.
- Exercise save failure, sync failure, undo and return. Check input, item identity, position and duplicate actions. Flag missing rendered checks as pending visual review.
