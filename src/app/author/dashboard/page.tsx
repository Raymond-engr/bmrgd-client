"use client";

import { LoadError } from "@/components/LoadError";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { AuthorLayout } from "@/components/authors/AuthorLayout";
import { useAuth } from "@/contexts/AuthContext";
import { authorPortalApi, type AuthorDashboardManuscript } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, FileText, Eye, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { AUTHOR_STATUS_BADGE_CLASS, authorStatusLabel, revisionOpen } from "@/lib/manuscriptStatusDisplay";
import { articleTypeLabel } from "@/lib/journal";

export default function AuthorDashboardPage() {
  const { isAuthenticated } = useAuth();
  const [manuscripts, setManuscripts] = useState<AuthorDashboardManuscript[]>([]);
  const [stats, setStats] = useState<{ totalManuscripts: number; statusCounts: Record<string, number> } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const loadDashboard = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const response = await authorPortalApi.getDashboard();
      setLoadError(false);
      setManuscripts(response.data.manuscripts);
      setStats(response.data.stats);
    } catch (error) {
      console.error("Failed to load author dashboard:", error);
      toast.error("Failed to load your manuscripts");
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const timer = setTimeout(loadDashboard);
    return () => clearTimeout(timer);
  }, [loadDashboard]);

  // Counted from the papers: Send Review leaves the status at review_communicated
  const needsRevisionCount = manuscripts.filter(revisionOpen).length;
  const decisionPendingCount = manuscripts.filter(
    (m) => !revisionOpen(m) && ["under_review", "in_reconciliation", "review_communicated"].includes(m.status),
  ).length;

  if (isLoading) {
    return (
      <AuthorLayout>
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-teal" />
        </div>
      </AuthorLayout>
    );
  }

  return (
    <AuthorLayout>
      <div className="space-y-6 p-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">My Manuscripts</h1>
            <p className="text-soft mt-1">Track the status of your submissions</p>
          </div>
          <Button onClick={loadDashboard} variant="outline" className="border-teal text-teal hover:bg-tint">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-l-4 border-l-teal">
            <CardHeader className="pb-2">
              <CardDescription>Total Manuscripts</CardDescription>
              <CardTitle className="text-3xl text-teal">{stats?.totalManuscripts ?? 0}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-2">
              <CardDescription>In Review / Decision Pending</CardDescription>
              <CardTitle className="text-3xl text-yellow-600">{decisionPendingCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardDescription>Needs Your Revision</CardDescription>
              <CardTitle className="text-3xl text-orange-600">{needsRevisionCount}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card className="border border-rule pt-0">
          <CardHeader className="bg-tint border-b border-rule pt-6">
            <CardTitle className="text-xl text-ink flex items-center gap-2">
              <FileText className="h-5 w-5 text-teal" />
              Submissions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-tint/50">
                  <tr className="border-b">
                    <th className="px-4 py-3 text-left font-medium text-ink">Title</th>
                    <th className="px-4 py-3 text-left font-medium text-ink hidden sm:table-cell">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-ink hidden md:table-cell">Last Updated</th>
                    <th className="px-4 py-3 text-left font-medium text-ink">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loadError ? (
                    <tr>
                      <td colSpan={4}>
                        <LoadError message="Your manuscripts did not load." onRetry={loadDashboard} />
                      </td>
                    </tr>
                  ) : manuscripts.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-soft">
                        You have not submitted any manuscripts yet.
                      </td>
                    </tr>
                  ) : (
                    manuscripts.map((manuscript) => (
                      <tr key={manuscript._id} className="border-b hover:bg-tint transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-medium text-ink max-w-sm line-clamp-2">{manuscript.title}</p>
                          <p className="text-xs text-soft">
                            {[manuscript.manuscriptNumber, articleTypeLabel(manuscript.articleType)].filter(Boolean).join(" · ")}
                          </p>
                          <Badge className={`${AUTHOR_STATUS_BADGE_CLASS[manuscript.status]} border mt-1 sm:hidden`}>
                            {authorStatusLabel(manuscript)}
                          </Badge>
                          {manuscript.status === "approved" && manuscript.payment?.status === "due" && (
                            <span className="flex items-center gap-1 text-xs font-semibold text-orange-600 mt-1">
                              <AlertCircle className="h-3 w-3" /> Publication fee due
                            </span>
                          )}
                          {revisionOpen(manuscript) && (
                            <span className="inline-flex items-center gap-1 text-xs text-orange-600 mt-1">
                              <AlertCircle className="h-3 w-3" /> Revision requested
                            </span>
                          )}
                          {manuscript.status === "superseded" && (
                            <span className="inline-flex items-center gap-1 text-xs text-soft mt-1">
                              Superseded by a newer revision
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <Badge className={`${AUTHOR_STATUS_BADGE_CLASS[manuscript.status]} border`}>
                            {authorStatusLabel(manuscript)}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-soft hidden md:table-cell">
                          {new Date(manuscript.updatedAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <Link href={`/author/dashboard/${manuscript._id}`}> 
                            <Button size="sm" variant="outline" className="border-teal text-teal hover:bg-tint">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthorLayout>
  );
}