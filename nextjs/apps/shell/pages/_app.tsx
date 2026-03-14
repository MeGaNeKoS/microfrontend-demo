import type { AppProps } from "next/app";
import dynamic from "next/dynamic";
import "../styles/globals.css";

const ShellLayout = dynamic(() => import("../components/ShellLayout"), {
  ssr: false,
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ShellLayout pageProps={pageProps}>
      <Component {...pageProps} />
    </ShellLayout>
  );
}
