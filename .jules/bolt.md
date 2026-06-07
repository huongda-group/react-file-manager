## 2024-05-19 - Context Provider Re-render Cascades
**Learning:** In this architecture heavily relying on React Contexts for state management, context values must be wrapped in `useMemo` and functions passed in the context value must be wrapped in `useCallback` to prevent extensive re-render cascades across consumer components.
**Action:** When defining React Context Providers, always wrap the provider value in `useMemo` and use `useCallback` for functions passed in the context value.
