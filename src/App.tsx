import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./lib/auth";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const Donors = lazy(() => import("./pages/Donors"));
const Available = lazy(() => import("./pages/Available"));
const AddDonor = lazy(() => import("./pages/AddDonor"));
const About = lazy(() => import("./pages/About"));
const Login = lazy(() => import("./pages/Login"));

export default function App() {
  return (
    <AuthProvider>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center gap-2 text-slate-500">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-red-200 border-t-[#b91c1c]" />
            লোড হচ্ছে…
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/donors" element={<Donors />} />
            <Route path="/available" element={<Available />} />
            <Route path="/add" element={<AddDonor />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
