import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";

// Layouts
import { AppLayout, AuthLayout } from "@/components/layout";

// Pages
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/auth/LoginPage";
import SignupPage from "@/pages/auth/SignupPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import OnboardingPage from "@/pages/onboarding/OnboardingPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import PetsListPage from "@/pages/pets/PetsListPage";
import NewPetPage from "@/pages/pets/NewPetPage";
import PetDetailPage from "@/pages/pets/PetDetailPage";
import SubscriptionsListPage from "@/pages/subscriptions/SubscriptionsListPage";
import SubscriptionDetailPage from "@/pages/subscriptions/SubscriptionDetailPage";
import NewSubscriptionPage from "@/pages/subscriptions/NewSubscriptionPage";
import DeliveryPage from "@/pages/delivery/DeliveryPage";
import AccountPage from "@/pages/account/AccountPage";
import AdminPage from "@/pages/admin/AdminPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Auth */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            </Route>

            {/* Onboarding */}
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* App */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/pets" element={<PetsListPage />} />
              <Route path="/pets/new" element={<NewPetPage />} />
              <Route path="/pets/:id" element={<PetDetailPage />} />
              <Route path="/subscriptions" element={<SubscriptionsListPage />} />
              <Route path="/subscriptions/new" element={<NewSubscriptionPage />} />
              <Route path="/subscriptions/:id" element={<SubscriptionDetailPage />} />
              <Route path="/delivery" element={<DeliveryPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
