
## 2024-05-18 - Memoize Context Providers
**Learning:** In a heavily context-driven application like this file manager, omitting `useMemo` on context provider values causes widespread, unnecessary re-render cascades across all consuming components whenever the provider's parent re-renders, even if the actual context state hasn't changed.
**Action:** Always wrap context provider values in `useMemo` and use `useCallback` for functions passed in the context value.
