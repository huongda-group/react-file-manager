## 2025-02-12 - React Context Value Memoization
**Learning:** React Context values that combine state and callbacks cause widespread re-render cascades for all consumers whenever any part of the state changes, if the context value object itself is not memoized.
**Action:** Always wrap context provider values in `useMemo` and stable functions in `useCallback` to prevent unnecessary render cycles, especially in core architectural components like the file manager contexts.
