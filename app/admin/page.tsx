"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "@/components/AdminHeader";
import AdminStats from "@/components/AdminStats";
import RecentMembers from "@/components/RecentMembers";
import RecentPayments from "@/components/RecentPayments";
import ClassManagement from "@/components/ClassManagement";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const router = useRouter();

  useEffect(() => {
    // In a real app, this would check authentication and user role
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        // Mock admin user data
        setUser({
          id: 1,
          name: "Admin User",
          email: "admin@gymforce.com",
          role: "admin",
        });
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const tabs = [
    { id: "overview", name: "Overview", icon: "📊" },
    { id: "members", name: "Members", icon: "👥" },
    { id: "classes", name: "Classes", icon: "🏃" },
    { id: "payments", name: "Payments", icon: "💳" },
    { id: "reports", name: "Reports", icon: "📈" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader user={user} />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    activeTab === tab.id
                      ? "border-primary-500 text-primary-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* <AdminStats /> */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentMembers />
                <RecentPayments />
              </div>
            </div>
          )}

          {activeTab === "members" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Member Management
              </h2>
              <div className="bg-white shadow rounded-lg p-6">
                <p className="text-gray-500">
                  Member management interface would go here
                </p>
              </div>
            </div>
          )}

          {activeTab === "classes" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Class Management
              </h2>
              <ClassManagement />
            </div>
          )}

          {activeTab === "payments" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Payment Management
              </h2>
              <div className="bg-white shadow rounded-lg p-6">
                <p className="text-gray-500">
                  Payment management interface would go here
                </p>
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Reports & Analytics
              </h2>
              <div className="bg-white shadow rounded-lg p-6">
                <p className="text-gray-500">
                  Reports and analytics interface would go here
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
