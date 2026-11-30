import Dashboard from "@/components/DashboardUi";
import NavbarUi from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <div>
        <NavbarUi />
        <Dashboard />
      </div>
    </main>
  );
}
