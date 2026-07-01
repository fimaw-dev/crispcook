import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getBlogData, getSiteSettings } from "@/lib/cms";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default async function AdminDashboardPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const [settings, blog] = await Promise.all([getSiteSettings(), getBlogData()]);

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-ink-900">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-ink-600">Manage site branding, ads, blog categories, and posts from one place.</p>
        </div>
      </div>
      <AdminDashboard initialSettings={settings} initialBlog={blog} />
    </div>
  );
}
