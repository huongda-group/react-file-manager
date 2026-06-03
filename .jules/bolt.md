## 2024-06-03 - Unmemoized Context Values
**Learning:** React Context values in this codebase (FilesContext, SelectionContext, FileNavigationContext, etc.) were not memoized, causing widespread render cascades across consumer components whenever the provider re-rendered.
**Action:** Always wrap context provider values in `useMemo` and use `useCallback` for functions passed in the context value to prevent unnecessary re-renders.
