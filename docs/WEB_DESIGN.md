# KDS · Web interface guidelines

English · [简体中文](WEB_DESIGN.zh-CN.md)

This companion to [KDS](DESIGN_SYSTEM.md) covers websites and web apps. Choose layouts by task. Adapt mobile navigation to desktop usage.

## Information and navigation

Lead with the object people came to find. Organize a catalog around its contents. Show associated products, sources and implementation in details. Keep primary navigation stable. Prefer recognizable icons for frequent tools and text for unfamiliar categories and key destinations.

Use links for shareable destinations and buttons for actions. Support direct entry and refresh. Back and Forward should restore the right content, filters, position and focus. Preserve published links or map them to replacements. Update the document title.

## Responsive layout

Start with a narrow single column. Add columns as content fits and cap width on wide screens. Check 320 CSS px, 200% zoom, rotation, long titles and enlarged text. Avoid page-wide horizontal scrolling except for inherently two-dimensional content.

Wrap toolbars and keep floating controls clear of safe areas and keyboards. Measure overlays and carousels after styles and layout settle. Recheck on resize. Selection, preview and export must agree.

## Input and feedback

Maintain logical keyboard order and visible, unobscured focus. Provide accessible names and desktop tips for icon buttons. Offer touch alternatives to hover and drag. KDS recommends at least 44 × 44 CSS px for frequent touch targets.

Provide visible and announced feedback for copying, saving and failures. Allow manual selection when clipboard access fails. Offer a clear action for empty searches. Keep session state and explain limitations if persistence fails.

## Color and motion

Use semantic color properties. Distinguish site appearance from sample themes. Check text, focus, selection and feedback in both modes. Target 4.5:1 for regular text. Reinforce boundaries and states with text or shape. Retest translucent materials on actual backgrounds.

Respect reduced motion. Keep position when changing themes. Label tonal ramps separately from semantic colors in exports. A preview does not imply adoption.

## Browser acceptance

Use synthetic data in applicable Chromium, WebKit and Firefox environments. Cover cold deep links, refresh, history navigation, keyboard, touch, empty results, unavailable clipboard and disabled storage. Report revision, viewport, theme, input and observations. Distinguish simulated viewports, devices and untested environments.

See [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
