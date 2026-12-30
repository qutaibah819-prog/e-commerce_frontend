import { RootLayout } from "@/_app";
import "@/_app/styles";

export { metadata } from "@/_app";

export default function Layout({ children }: LayoutProps<"/">) {
  return <RootLayout>
  
 {children}
     
    </RootLayout>;
}
