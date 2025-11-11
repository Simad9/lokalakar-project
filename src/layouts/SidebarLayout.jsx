import { Outlet, Link } from "react-router-dom";

export default function SidebarLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-800 text-white p-4 space-y-2">
        <h2 className="text-xl font-bold mb-4">App</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/">Dashboard</Link>
          <Link to="/maps">Maps</Link>
          <Link to="/review">Review</Link>
          <Link to="/save">Save</Link>
          <Link to="/setting">Setting</Link>
        </nav>
      </aside>

      {/* Konten */}
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}
