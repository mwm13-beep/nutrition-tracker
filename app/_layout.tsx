// app/_layout.tsx
import { useEffect } from "react";
import { AppState } from "react-native";
import { Stack } from "expo-router";
import {
  QueryClientProvider,
  focusManager,
  type QueryClient,
} from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import AppErrorBoundary from "../components/appErrorBoundary";
import Toaster from "../components/toast";
import { queryClient } from "../lib/queryClient";
import Devtools from "../components/devTools";

function useReactQueryBridges() {
  useEffect(() => {
    return focusManager.setEventListener((setFocused) => {
      const sub = AppState.addEventListener("change", (state) =>
        setFocused(state === "active")
      );
      return () => sub.remove();
    });
  }, []);
}

function GlobalQueryListeners({ client }: { client: QueryClient }) {
  useEffect(() => {
    const unsubQuery = client.getQueryCache().subscribe((evt) => {
      if (evt.type === "updated" && evt.query.state.status === "error") {
        const err = evt.query.state.error as Error | undefined;
        Toast.show({
          type: "error",
          text1: "Request failed",
          text2: err?.message ?? "Unknown error",
        });
      }
    });

    const unsubMutation = client.getMutationCache().subscribe((evt) => {
      if (evt.type === "updated" && evt.mutation.state.status === "error") {
        const err = evt.mutation.state.error as Error | undefined;
        Toast.show({
          type: "error",
          text1: "Action failed",
          text2: err?.message ?? "Unknown error",
        });
      }
    });

    return () => {
      unsubQuery();
      unsubMutation();
    };
  }, [client]);

  return null;
}

export default function RootLayout() {
  useReactQueryBridges();

  // Hide any lingering toasts on fast refresh/unmount (optional)
  useEffect(() => () => Toast.hide(), []);

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }} />
        <Devtools />
        <GlobalQueryListeners client={queryClient} />
        <Toaster />
      </QueryClientProvider>
    </AppErrorBoundary>
  );
}
