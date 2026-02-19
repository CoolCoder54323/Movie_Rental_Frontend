import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Home from "@/pages/Home";
import Movies from "@/pages/Movies";
import Customer from "@/pages/Customer";

export function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
        <AppSidebar />
        <main className="flex flex-1 flex-col">
          <div className="flex items-center gap-2 border-b px-4 py-2">
            <SidebarTrigger />
            <span className="text-sm font-medium">Menu</span>
          </div>
          <div className="flex flex-col flex-1 p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/customer" element={<Customer />} />
            </Routes>
          </div>
        </main>
      </SidebarProvider>
    </BrowserRouter>
  );
}

export default App;
