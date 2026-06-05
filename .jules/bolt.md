## 2025-06-05 - Optimize Context Providers
**Learning:** Found multiple React Context providers that pass object values without useMemo, causing widespread re-renders when state changes.
**Action:** Wrap context values in useMemo and callbacks in useCallback to prevent unnecessary re-renders in consumer components.
