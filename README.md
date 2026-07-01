# CarGenie

CarGenie is a minimal Angular standalone app shell for a car research platform.

## Current Structure

- One standalone root component: `AppComponent`
- No routes, feature folders, services, or mock data yet
- Signals are available from the root component for simple UI state as the landing page evolves
- Plain CSS for styling

## Why This Structure

The project is starting with only the main landing page, so the base stays flat and easy to change. Feature folders, services, routes, and datasets should be added when the product needs them, not before.

Using a standalone root component keeps the app aligned with modern Angular without adding NgModule overhead. Keeping the first UI in `AppComponent` makes the initial landing page iteration fast and visible.

## Commands

```bash
npm start
npm run build
npm test
```
