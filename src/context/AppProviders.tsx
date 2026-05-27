// App providers to add in main.tsx:
//  <AppProviders>
//    <RouterProvider router={router} />
//  </AppProviders>

import { AppDataProvider } from "./AppDataProvider";
import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { UserProvider } from "./UserContext";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <UserProvider>
        <ThemeProvider>
          <AppDataProvider>{children}</AppDataProvider>
        </ThemeProvider>
      </UserProvider>
    </AuthProvider>
  );
}
