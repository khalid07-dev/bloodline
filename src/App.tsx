import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const Donors = lazy(() => import("./pages/Donors"));
const DonorProfile = lazy(() => import("./pages/DonorProfile"));
const Available = lazy(() => import("./pages/Available"));
const AddDonor = lazy(() => import("./pages/AddDonor"));
const About = lazy(() => import("./pages/About"));
const Login = lazy(() => import("./pages/Login"));

/** অ্যাডমিন-শুধু রুট — লগইন না থাকলে /login-এ পাঠানো হয়। */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { userEmail, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-rose-200 border-t-rose-700" />
        লোড হচ্ছে…
      </div>
    );
  }
  if (!userEmail) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center gap-2 text-slate-500">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-rose-200 border-t-rose-700" />
            লোড হচ্ছে…
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/donors"
              element={
                <ProtectedRoute>
                  <Donors />
                </ProtectedRoute>
              }
            />
            <Route
              path="/donors/:id"
              element={
                <ProtectedRoute>
                  <DonorProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/available"
              element={
                <ProtectedRoute>
                  <Available />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add"
              element={
                <ProtectedRoute>
                  <AddDonor />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
