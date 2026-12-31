# KDS · Web interface guidelines

English · [简体中文](WEB_DESIGN.zh-CN.md)

This companion to [KDS](DESIGN_SYSTEM.md) covers websites and web apps. Choose layouts by task. Adapt mobile navigation to desktop usage.

## Content sites (content)

- On desktop, place the site name left, text navigation in the center and utilities such as theme switching right. Mark the current destination with an underline and aria-current. On narrow screens, wrap navigation onto a second row or provide a named keyboard-operable menu that restores focus on dismissal. Keep navigation discoverable while reading and prevent sticky headers from obscuring anchors or focus.
- For handbooks and blogs, start with a centered container up to 1200 CSS px. Limit prose measure separately and distinguish headings, body and supporting text. Pair section numbers with content on wide screens and stack in reading order on narrow screens. Use spacing and dividers between sections. Reserve grids for collections and keep prose continuous.
- Apply the KDS content palette. Give links and current items a cue beyond color. See the [blog case](https://kds.knowsky404.com/#cases) and [Paper White](https://kds.knowsky404.com/#paper). Keep reviewed values locally when adopting examples.

## Tool applications (tool) and desktop Web workspaces

For workspaces such as asset libraries where people browse and filter objects, start with these values from a 1280 CSS px desktop example. Limit reading pages by line length. Keep the shared defaults for phones and tablets.

- Use a side icon rail with a tinted background and programmatic state for the current item. Use icon-only controls for frequent toolbar actions, with accessible names and tooltips on hover and focus. Retain text for ambiguous actions and destructive confirmations.
- Center the content at 96% of the space remaining after the rail. Start with four columns, 16 px row and column gaps and subtle card shadows. Reduce the column count down to one when content no longer fits.
- Start with 14 px body text and a 21 px workspace heading. Both values are font sizes. Allow wrapping and flexible heights when users enlarge text.
- Open quick views in a centered dialog. Move focus inside, contain it there and offer a close button and Escape. Restore the trigger, scroll position and filters on close. Long content or standalone tasks can use a detail page. Keep permanent deletion confirmation anchored to the trigger.

## Information and navigation

Lead with the object people came to find. Organize a catalog around its contents. Show associated products, sources and implementation in details. Keep primary navigation stable. Prefer recognizable icons for frequent tools and text for unfamiliar categories and key destinations.

Use links for shareable destinations and buttons for actions. Support direct entry and refresh. Back and Forward should restore the right content, filters, position and focus. Preserve published links or map them to replacements. Update the document title.

## Responsive layout

Start with a narrow single column. Add columns as content fits and cap width on wide screens. Check 320 CSS px, 200% zoom, rotation, long titles and enlarged text. Avoid page-wide horizontal scrolling except for inherently two-dimensional content.

Wrap toolbars and keep floating controls clear of safe areas and keyboards. Measure overlays and carousels after styles and layout settle. Recheck on resize. Selection, preview and export must agree.

## Input and feedback

Maintain logical keyboard order and visible, unobscured focus. Provide accessible names and desktop tips for icon buttons. Offer touch alternatives to hover and drag. KDS recommends at least 44 × 44 CSS px for frequent touch targets.

Provide visible and announced feedback for copying, saving and failures. Place success feedback and undo at the bottom. Use the shared nonmodal top overlay for retry without shifting content. Allow manual selection when clipboard access fails. Offer a clear action for empty searches. Keep session state and explain limitations if persistence fails.

## Color and motion

Use semantic color properties. Distinguish site appearance from sample themes. Check text, focus, selection and feedback in both modes. Target 4.5:1 for regular text. Reinforce boundaries and states with text or shape. Retest translucent materials on actual backgrounds.

Respect reduced motion. Keep position when changing themes. Label tonal ramps separately from semantic colors in exports. A preview does not imply adoption.

## Scenario checks

- [SingDeck](https://kds.knowsky404.com/#case-jade) · Visualization. Lead with metrics and align trends on a shared time axis. Label units, interval and freshness. Exercise empty data, interruption, recovery and resizing. Distinguish zero from unknown. Preserve filters and focus across refresh and sidebar collapse.
- [PureTools](https://kds.knowsky404.com/#case-indigo) · Developer tools. Offer categories and search. Place editors side by side on wide screens and stack input, actions and output on narrow screens. Test mode changes, invalid input, clearing, denied clipboard access and return. Locate input errors and prevent copying stale results. Disclose history scope and provide clearing controls.
- [GistLedger](https://kds.knowsky404.com/#case-ledger) · Records. Preview budget impact after amount, category and date entry. Test month boundaries, overruns, missing values, negative amount rules, locales, failed saves, retry and export consistency. Provide readable chart values and signed, labeled entries.

## Browser acceptance

For content, enter by deep link, switch sections, open an article and return. Check the current item, reading order, anchors and return position. For tools, select an object, act, simulate failure and retry. Check focus, filters, selection and duplicate submission. For mixed flows, cross the boundary and return to verify context restoration.

Use synthetic data in applicable Chromium, WebKit and Firefox environments. Cover cold deep links, refresh, history navigation, keyboard, touch, empty results, unavailable clipboard and disabled storage. Report revision, viewport, theme, input and observations. Distinguish simulated viewports, devices and untested environments.

See [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
