## 2026-06-04 - Context Provider Memoization
**Learning:** In heavily Context-driven architectures like this File Manager (relying on Contexts like FilesContext and FileNavigationContext), failing to wrap the Provider's value in useMemo leads to massive, widespread rendering cascades whenever the parent app/container re-renders, even if the actual data hasn't changed.
**Action:** Always wrap Context Provider values in useMemo and wrap functions passed via context in useCallback to isolate updates to components that actually depend on the specific state changes.
