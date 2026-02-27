import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, Mail, CheckCircle, Clock, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [selectedStatus, setSelectedStatus] = useState<"pending" | "confirmed" | "unsubscribed">("pending");

  // Queries
  const allSignupsQuery = trpc.admin.getAllSignups.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const statsQuery = trpc.admin.getStats.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const signupsByStatusQuery = trpc.admin.getSignupsByStatus.useQuery(
    { status: selectedStatus },
    { enabled: isAuthenticated }
  );

  // Check if user is owner - compare with the app ID from env
  const isOwner = user?.openId === import.meta.env.VITE_APP_ID;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You must be logged in to access the admin dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Please sign in with your account.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Unauthorized</CardTitle>
            <CardDescription>Only the owner can access this dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Your account does not have permission to view this page.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = statsQuery.data;
  const allSignups = allSignupsQuery.data || [];
  const filteredSignups = signupsByStatusQuery.data || [];

  const handleExportCSV = () => {
    try {
      // Create CSV header
      const headers = ["Email", "Status", "Referral Code", "Created At", "Confirmed At"];
      const rows = allSignups.map((signup) => [
        signup.email,
        signup.status,
        signup.referralCode || "",
        new Date(signup.createdAt).toISOString(),
        signup.confirmedAt ? new Date(signup.confirmedAt).toISOString() : "",
      ]);

      // Convert to CSV string
      const csvContent = [
        headers.join(","),
        ...rows.map((row) =>
          row
            .map((cell) => {
              // Escape quotes and wrap in quotes if contains comma
              const escaped = String(cell).replace(/"/g, '""');
              return escaped.includes(",") ? `"${escaped}"` : escaped;
            })
            .join(",")
        ),
      ].join("\n");

      // Create blob and download
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `early-access-signups-${new Date().toISOString().split("T")[0]}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("CSV exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export CSV");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "unsubscribed":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-500/20 text-green-700">Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500/20 text-yellow-700">Pending</Badge>;
      case "unsubscribed":
        return <Badge className="bg-red-500/20 text-red-700">Unsubscribed</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage early access signups and view statistics</p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Signups</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Confirmed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Unsubscribed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats.unsubscribed}</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Early Access Signups</CardTitle>
              <CardDescription>View and manage all early access signups</CardDescription>
            </div>
            <Button onClick={handleExportCSV} disabled={allSignupsQuery.isLoading} className="gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="pending" onValueChange={(value) => setSelectedStatus(value as any)}>
              <TabsList className="mb-4">
                <TabsTrigger value="pending" className="gap-2">
                  <Clock className="w-4 h-4" />
                  Pending ({stats?.pending || 0})
                </TabsTrigger>
                <TabsTrigger value="confirmed" className="gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Confirmed ({stats?.confirmed || 0})
                </TabsTrigger>
                <TabsTrigger value="unsubscribed" className="gap-2">
                  <XCircle className="w-4 h-4" />
                  Unsubscribed ({stats?.unsubscribed || 0})
                </TabsTrigger>
              </TabsList>

              {["pending", "confirmed", "unsubscribed"].map((status) => (
                <TabsContent key={status} value={status}>
                  {signupsByStatusQuery.isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : filteredSignups.length === 0 ? (
                    <div className="text-center py-8">
                      <Mail className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground">No signups with status "{status}"</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-semibold">Email</th>
                            <th className="text-left py-3 px-4 font-semibold">Status</th>
                            <th className="text-left py-3 px-4 font-semibold">Referral Code</th>
                            <th className="text-left py-3 px-4 font-semibold">Joined</th>
                            <th className="text-left py-3 px-4 font-semibold">Confirmed</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSignups.map((signup) => (
                            <tr key={signup.id} className="border-b hover:bg-muted/50">
                              <td className="py-3 px-4 font-medium">{signup.email}</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  {getStatusIcon(signup.status)}
                                  {getStatusBadge(signup.status)}
                                </div>
                              </td>
                              <td className="py-3 px-4 font-mono text-xs">{signup.referralCode}</td>
                              <td className="py-3 px-4 text-xs text-muted-foreground">
                                {new Date(signup.createdAt).toLocaleDateString()}
                              </td>
                              <td className="py-3 px-4 text-xs text-muted-foreground">
                                {signup.confirmedAt ? new Date(signup.confirmedAt).toLocaleDateString() : "—"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
