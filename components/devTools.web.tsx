// Web-only: React Query Devtools panel
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function Devtools() {
  return <ReactQueryDevtools initialIsOpen={false} />;
}
