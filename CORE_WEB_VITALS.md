# Core Web Vitals

This file records how fast and healthy Keywise is for real visitors, and which device we optimise for.

## Mobile first

All performance targets are set for **mobile**. Desktop results are not used to decide whether a change is acceptable.

- **Most web traffic is mobile.** Most visitors open Keywise on a phone, often from a link in a messenger or a Discord chat.
- **Mobile is the bottleneck.** Phones have slower CPUs and less stable networks than desktops. JavaScript parsing, long tasks, large images and layout shifts cost far more there.
- **Mobile passing means desktop passes.** The Lighthouse mobile profile emulates a mid-range phone on a throttled network. A page that scores well there almost always scores well on desktop; the reverse is not true.
- **Search ranking uses mobile.** Google indexes the mobile version of a page, and its Core Web Vitals report is split by device.

When you measure, compare or report performance, use the mobile profile.

## Current results

| | |
| --- | --- |
| Date | 2027-01-01 |
| Page | Homepage, [www.keywise.online](https://www.keywise.online/) |
| Device | Mobile |
| Tool | Lighthouse |

| Category | Score |
| --- | --- |
| Performance | 99 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |
| Agent viewing | 2/2 |

### Metrics

| Metric | Value | Good threshold |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | 0.9 s | ≤ 2.5 s |
| Cumulative Layout Shift (CLS) | 0 | ≤ 0.1 |
| Interaction to Next Paint (INP) | not measured in the lab | ≤ 200 ms |
| First Contentful Paint (FCP) | 0.9 s | ≤ 1.8 s |
| Total Blocking Time (TBT) | 100 ms | ≤ 200 ms |
| Speed Index | 0.9 s | ≤ 3.4 s |

All measured metrics are in the "Good" range.

LCP, INP and CLS are the Core Web Vitals. INP needs real user interactions, so Lighthouse reports TBT in its place; field data for INP comes from the PageSpeed Insights "Discover what your real users are experiencing" section once the site has enough traffic.
