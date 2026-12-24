import { Footer } from "@/src/components/Footer";
import { Header } from "@/src/components/Header";
import { RouterProvider, useAppRouter } from "@/src/components/RouterContext";
import Home from "@/src/pages/Home";
import NotFound from "@/src/pages/NotFound";
import StoryDetail from "@/src/pages/StoryDetail";
import VitalityLanding from "@/src/pages/VitalityLanding";

import { mensStories } from "@/src/data/stories";

function AppRoutes() {
  const { pathname } = useAppRouter();
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (normalized === "" || normalized === "/") {
    return <Home />;
  }

  if (normalized === "/vitality-care") {
    return <VitalityLanding />;
  }

  const storyMatch = normalized.match(/^\/mens-common-ground\/(\d+)$/);
  if (storyMatch) {
    const idNum = Number(storyMatch[1]);
    if (Number.isInteger(idNum) && idNum >= 1 && idNum <= mensStories.length) {
      return <StoryDetail idParam={storyMatch[1]} />;
    }
    return <NotFound />;
  }

  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-paper-100 text-ink-900">
        <Header />
        <div className="flex-1">
          <AppRoutes />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}
