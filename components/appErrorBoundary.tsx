import { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { View, Text, Button } from "react-native";

function Fallback({ error, resetErrorBoundary }: any) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 8 }}>Something went wrong</Text>
      <Text selectable style={{ opacity: 0.8, marginBottom: 16 }}>{String(error?.message ?? error)}</Text>
      <Button title="Try again" onPress={resetErrorBoundary} />
    </View>
  );
}

export default function AppErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      FallbackComponent={Fallback}
      onError={(err) => console.error("[RenderError]", err)}
    >
      {children}
    </ErrorBoundary>
  );
}
