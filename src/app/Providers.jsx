// src/app/Providers.jsx
"use client";

import { Provider } from "react-redux";
import { useEffect, useMemo, useRef } from "react";
import { makeStore } from "@/redux/store";
import { setSession, clearSession } from "@/redux/slices/authSlice";

export default function Providers({ children, initialSession }) {
  // Create the store once on the client
  const store = useMemo(() => makeStore(), []);
  const hydrated = useRef(false);

  // Hydrate auth slice with the server session (if present) exactly once
  useEffect(() => {
    if (hydrated.current) return;
    if (initialSession) {
      store.dispatch(setSession(initialSession));
    } else {
      store.dispatch(clearSession());
    }
    hydrated.current = true;
  }, [initialSession, store]);

  return <Provider store={store}>{children}</Provider>;
}