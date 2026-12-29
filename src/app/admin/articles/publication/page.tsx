"use client";

import { useState, useEffect, useCallback } from "react";
import {
  publicationApi,
  volumeApi,
  issueApi,
  Volume,
  Issue,
  manuscriptAdminApi,
  PublishedArticle,
  PendingArticle,
  PublicationServices,
  PaymentStatus,
  Manuscript,
  getErrorMessage,
} from "@/services/api";
import { FeeControl } from "@/components/admin/FeeControl";
import { PublicationSwitches, NO_PUBLICATION_OPTIONS } from "@/components/admin/PublicationSwitches";
import { AdminLayout } from '@/components/admin/AdminLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  FileText,
  RefreshCw,
  Upload,
  CheckCircle,
  AlertCircle,
  Calendar,
  Users,
  Trash2,
  Edit,
  Search,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { PublicationConfirmationModals } from "@/components/admin/PublicationConfirmationModals";
import { ARTICLE_TYPES, articleTypeLabel } from "@/lib/journal";

export default function PublicationsManagementPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [pendingArticles, setPendingArticles] = useState<PendingArticle[]>([]);
  // The pending list carries no manuscript number or fee, so they come from the manuscripts list
  const [manuscripts, setManuscripts] = useState<Record<string, Manuscript>>({});
  const [services, setServices] = useState<PublicationServices | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [volumes, setVolumes] = useState<Volume[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showPublishDialog, setShowPublishDialog] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<PendingArticle | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [publishForm, setPublishForm] = useState({
    volumeId: "",
    issueId: "",
    articleType: "",
    pageStart: "",
    pageEnd: "",
    publishDate: new Date().toISOString().split("T")[0],
    customDOI: "",
  });

  const [showConfirmationModals, setShowConfirmationModals] = useState(false);
  const [publicationOptions, setPublicationOptions] = useState(NO_PUBLICATION_OPTIONS);

  const [manualArticles, setManualArticles] = useState<PublishedArticle[]>([]);
const [isLoadingManual, setIsLoadingManual] = useState(false);
const [showEditDialog, setShowEditDialog] = useState(false);
const [showDeleteDialog, setShowDeleteDialog] = useState(false);
const [editingArticle, setEditingArticle] = useState<PublishedArticle | null>(null);
const [deletingArticleId, setDeletingArticleId] = useState<string | null>(null);
const [editPdfFile, setEditPdfFile] = useState<File | null>(null);
const [isEditSubmitting, setIsEditSubmitting] = useState(false);
const [editForm, setEditForm] = useState({
  title: "",
  abstract: "",
  keywords: "",
  articleType: "research_article",
  pageStart: "",
  pageEnd: "",
  publishDate: "",
});

const [pendingSearch, setPendingSearch] = useState("");
const [manualSearch, setManualSearch] = useState("");
  const fetchManualArticles = async () => {
    try {
      setIsLoadingManual(true);
      const res = await publicationApi.getManualArticles({ limit: 1000 });
      setManualArticles(res.data || []);
    } catch {
      toast.error("Failed to load manual articles");
    } finally {
      setIsLoadingManual(false);
    }
  };

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [articlesRes, volumesRes, manuscriptsRes, servicesRes] = await Promise.all([
        publicationApi.getPendingPublications({ limit: 1000 }),
        volumeApi.getVolumes(),
        manuscriptAdminApi.getManuscripts({ limit: 1000 }),
        publicationApi.getServices(),
      ]);
      setManuscripts(Object.fromEntries(manuscriptsRes.data.map((m) => [m._id, m])));
      setServices(servicesRes);
      setPendingArticles(articlesRes.data || []);
      setVolumes(volumesRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load data");
    } finally {
      setIsLoading(false);
    }
    fetchManualArticles();
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    const timer = setTimeout(fetchData);
    return () => clearTimeout(timer);
  }, [fetchData, isAuthenticated]);

  const manuscriptOf = (article: PendingArticle) =>
    article.manuscriptId ? manuscripts[article.manuscriptId._id] : undefined;
  const feeOf = (article: PendingArticle): PaymentStatus =>
    manuscriptOf(article)?.payment?.status ?? "not_due";
  const feeSettled = (article: PendingArticle) => ["paid", "waived"].includes(feeOf(article));

  // The author's latest Word file, to lay out as the final PDF.
  // Where a copy without names was made, the author's own file is the one kept for editors.
  const downloadAuthorFile = async (article: PendingArticle) => {
    const id = article.manuscriptId!._id;
    try {
      const { data } = await manuscriptAdminApi.getManuscriptById(id);
      const url = data.revisedPdfFile
        ? (data.originRevisedPdfFile ?? data.revisedPdfFile)
        : (data.originPdfFile ?? data.pdfFile);
      if (url.includes("/admin/")) {
        await manuscriptAdminApi.downloadPrivate(url, `original-${data.manuscriptNumber ?? id}`);
        return;
      }
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not download the file."));
    }
  };

  const setFee = (id: string, status: PaymentStatus) =>
    setManuscripts((prev) => ({ ...prev, [id]: { ...prev[id], payment: { status } } }));

  const filteredPending = pendingArticles.filter((a) =>
    [a.title, a.author?.name, manuscriptOf(a)?.manuscriptNumber].some((text) =>
      text?.toLowerCase().includes(pendingSearch.toLowerCase()),
    ),
  );

  const filteredManual = manualArticles.filter(a => 
    a.title.toLowerCase().includes(manualSearch.toLowerCase()) ||
    a.author?.name.toLowerCase().includes(manualSearch.toLowerCase()) ||
    `Vol ${a.volume?.volumeNumber}`.toLowerCase().includes(manualSearch.toLowerCase()) ||
    `Iss ${a.issue?.issueNumber}`.toLowerCase().includes(manualSearch.toLowerCase())
  );

  const fetchIssuesForVolume = async (volumeId: string) => {
    try {
      const response = await issueApi.getIssuesByVolume(volumeId);
      setIssues(response.data);
    } catch (error) {
      console.error("Error fetching issues:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (publishForm.volumeId) {
        fetchIssuesForVolume(publishForm.volumeId);
      } else {
        setIssues([]);
      }
    });
    return () => clearTimeout(timer);
  }, [publishForm.volumeId]);

  const handlePublishClick = (article: PendingArticle) => {
    setSelectedArticle(article);
    setPublishForm({
      volumeId: "",
      issueId: "",
      articleType: "",
      pageStart: "",
      pageEnd: "",
      publishDate: new Date().toISOString().split("T")[0],
      customDOI: "",
    });
    setPublicationOptions(NO_PUBLICATION_OPTIONS);
    setPdfFile(null);
    setError("");
    setShowPublishDialog(true);
  };

  const handlePublishInitial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedArticle) return;

    // Validate required fields
    if (!publishForm.volumeId || !publishForm.issueId) {
      const msg = "Volume and Issue are required";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!pdfFile || pdfFile.type !== "application/pdf" || pdfFile.size > 10 * 1024 * 1024) {
      const msg = "Choose the final PDF, no larger than 10 MB";
      setError(msg);
      toast.error(msg);
      return;
    }

    setShowPublishDialog(false);
    setShowConfirmationModals(true);
  };

  const handlePublishConfirmed = async (options: typeof publicationOptions) => {
    if (!selectedArticle || !pdfFile) return;

    setError("");
    setIsSubmitting(true);

    try {
      const { volumeId, issueId, articleType, publishDate, customDOI, pageStart, pageEnd } = publishForm;
      await publicationApi.publishArticle(selectedArticle._id, {
        ...options,
        pdfFile,
        volumeId,
        issueId,
        articleType: articleType || undefined,
        publishDate,
        customDOI,
        pages: pageStart && pageEnd ? { start: pageStart, end: pageEnd } : undefined,
      });
      toast.success("Article published successfully!");
      setShowConfirmationModals(false);
      fetchData();
    } catch (error: unknown) {
      console.error("Publication error:", error);
      const errorMessage = getErrorMessage(error, "Failed to publish article");
      setError(errorMessage);
      toast.error(errorMessage);
      setShowConfirmationModals(false);
      setShowPublishDialog(true);
    } finally {
      setIsSubmitting(false);
    }
  };

const handleEditClick = (article: PublishedArticle) => {
  setEditingArticle(article);
  setEditPdfFile(null);
  setEditForm({
    title: article.title,
    abstract: article.abstract,
    keywords: (article.keywords || []).join(", "),
    articleType: article.articleType,
    pageStart: article.pages?.start?.toString() || "",
    pageEnd: article.pages?.end?.toString() || "",
    publishDate: article.publishDate?.split("T")[0] || "",
  });
  setShowEditDialog(true);
};

const handleSaveEdit = async () => {
  if (!editingArticle) return;
  setIsEditSubmitting(true);
  try {
    const data = new FormData();
    data.append("title", editForm.title);
    data.append("abstract", editForm.abstract);
    data.append("keywords", editForm.keywords);
    data.append("articleType", editForm.articleType);
    data.append("publishDate", editForm.publishDate);
    if (editForm.pageStart) data.append("pageStart", editForm.pageStart);
    if (editForm.pageEnd) data.append("pageEnd", editForm.pageEnd);
    if (editPdfFile) data.append("pdfFile", editPdfFile);

    await publicationApi.updateManualArticle(editingArticle._id, data);
    toast.success("Article updated successfully");
    setShowEditDialog(false);
    fetchManualArticles();
  } catch (error: unknown) {
    toast.error(getErrorMessage(error, "Failed to update article"));
  } finally {
    setIsEditSubmitting(false);
  }
};

const handleDeleteClick = (id: string) => {
  setDeletingArticleId(id);
  setShowDeleteDialog(true);
};

const confirmDelete = async () => {
  if (!deletingArticleId) return;
  try {
    await publicationApi.deleteManualArticle(deletingArticleId);
    toast.success("Article deleted");
    setManualArticles((prev) => prev.filter((a) => a._id !== deletingArticleId));
  } catch (error: unknown) {
    toast.error(getErrorMessage(error, "Failed to delete article"));
  } finally {
    setShowDeleteDialog(false);
    setDeletingArticleId(null);
  }
};

  if (isLoading) {
    return (
      <AdminLayout> 
        <div className="flex justify-center items-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin text-teal" />
        </div>
      </AdminLayout> 
    );
  }

  return (
    <AdminLayout> 
      <div className="space-y-6 p-4 md:p-6">
        {/* Header */}
        <div className="bg-teal/10 p-6 border border-teal/20">
          <h1 className="text-2xl md:text-3xl font-bold text-ink">
            Publication Management
          </h1>
          <p className="text-soft mt-1">
            Publish approved manuscripts and manage articles
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[540px]">
  <TabsTrigger value="pending">Pending</TabsTrigger>
  <TabsTrigger value="manual">New Upload</TabsTrigger>
  <TabsTrigger value="published" onClick={fetchManualArticles}>Manual Articles</TabsTrigger>
</TabsList>

          {/* Pending Articles */}
          <TabsContent value="pending" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ph" />
              <Input
                placeholder="Search pending manuscripts..."
                value={pendingSearch}
                onChange={(e) => setPendingSearch(e.target.value)}
                className="pl-10 border-teal/20"
              />
            </div>
            {filteredPending.length === 0 ? (
              <Card className="border-teal/20">
                <CardContent className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-dash mx-auto mb-4" />
                  <p className="text-soft text-lg">No pending publications</p>
                  <p className="text-ph text-sm mt-1">
                    {pendingSearch ? "No manuscripts match your search" : "All approved articles have been published"}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredPending.map((article) => (
                  <Card
                    key={article._id}
                    className="border-teal/20 transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row gap-4 justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            {manuscriptOf(article)?.manuscriptNumber && (
                              <p className="text-xs font-semibold text-soft">{manuscriptOf(article)?.manuscriptNumber}</p>
                            )}
                            <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-800">Needs final PDF</span>
                          </div>
                          <h3 className="text-lg font-bold text-teal mb-2">
                            {article.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-soft mb-3">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>
                                {article.author?.name || "Unknown Author"}
                                {article.coAuthors?.length > 0 &&
                                  ` +${article.coAuthors.length}`}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                Approved:{" "}
                                {new Date(article.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-soft line-clamp-2">
                            {article.abstract}
                          </p>
                          {manuscriptOf(article) && (
                            <FeeControl
                              manuscriptId={manuscriptOf(article)!._id}
                              status={feeOf(article)}
                              onSaved={(status) => setFee(manuscriptOf(article)!._id, status)}
                            />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center lg:flex-col lg:items-stretch gap-2">
                          <Button
                            onClick={() => handlePublishClick(article)}
                            disabled={!feeSettled(article)}
                            className="bg-teal hover:bg-teal-deep text-white"
                          >
                            <Upload className="mr-2 h-4 w-4" />
                            Publish
                          </Button>
                          {article.manuscriptId && (
                            <Button variant="outline" onClick={() => downloadAuthorFile(article)}>
                              <Download className="mr-2 h-4 w-4" />
                              Author&apos;s Word file
                            </Button>
                          )}
                          {!feeSettled(article) && (
                            <p className="text-xs text-soft lg:max-w-36">Mark the fee paid or waived first</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Manual Upload */}
          <TabsContent value="manual">
            <Card className="border-teal/20">
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <FileText className="h-16 w-16 text-teal mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-teal mb-2">
                    Manual Article Upload
                  </h3>
                  <p className="text-soft mb-6">
                    Upload articles directly for special publications or migrating from
                    old system
                  </p>
                  <Button
                    onClick={() => router.push("/admin/articles/publication/manual")}
                    className="bg-teal hover:bg-teal-deep text-white"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Article
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="published" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ph" />
              <Input
                placeholder="Search manual articles by title, author, volume or issue..."
                value={manualSearch}
                onChange={(e) => setManualSearch(e.target.value)}
                className="pl-10 border-teal/20"
              />
            </div>
  {isLoadingManual ? (
    <div className="flex justify-center py-12">
      <RefreshCw className="h-8 w-8 animate-spin text-teal" />
    </div>
  ) : filteredManual.length === 0 ? (
    <Card className="border-teal/20">
      <CardContent className="text-center py-12">
        <FileText className="h-16 w-16 text-dash mx-auto mb-4" />
        <p className="text-soft">{manualSearch ? "No manual articles match your search" : "No manually published articles yet"}</p>
      </CardContent>
    </Card>
  ) : (
    <div className="grid gap-3">
      {filteredManual.map((article) => (
        <Card key={article._id} className="border-teal/20 transition-shadow">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2 py-0.5 bg-tint text-teal border border-rule">
                    Vol {article.volume?.volumeNumber}, Iss {article.issue?.issueNumber}
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 ${
                    article.pdfFile ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {article.pdfFile ? "✓ Has PDF" : "✗ No PDF"}
                  </span>
                </div>
                <p className="font-semibold text-ink text-sm line-clamp-2 mb-1">
                  {article.title}
                </p>
                <p className="text-xs text-soft">
                  {article.author?.name} •{" "}
                  {new Date(article.publishDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                </p>
              </div>
              <div className="flex sm:flex-col gap-2 flex-shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEditClick(article)}
                  className="border-teal text-teal hover:bg-tint"
                >
                  <Edit className="h-3 w-3 mr-1" /> Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDeleteClick(article._id)}
                  className="border-red-500 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )}
</TabsContent>
        </Tabs>

        {/* Publish Dialog */}
        <Dialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl text-ink">
                Publish Article
              </DialogTitle>
              <DialogDescription>
                Configure publication details for this article
              </DialogDescription>
            </DialogHeader>

          {selectedArticle && (
            <div className="bg-teal/5 p-4 mb-4">
              <p className="font-semibold text-sm text-teal mb-1">
                {selectedArticle.title}
              </p>
              <p className="text-xs text-soft">
                by {selectedArticle.author?.name || "Unknown Author"}
              </p>
            </div>
          )}

          <form onSubmit={handlePublishInitial} className="space-y-4">
            {error && (
              <Alert variant="destructive" className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="finalPdf">Final PDF * (up to 10 MB)</Label>
              <Input
                id="finalPdf"
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)}
                className="border-teal/20"
              />
              {pdfFile && <p className="text-xs text-soft break-all">Chosen: {pdfFile.name}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Volume *</Label>
                <Select
                  value={publishForm.volumeId}
                  onValueChange={(value) =>
                    setPublishForm((prev) => ({
                      ...prev,
                      volumeId: value,
                      issueId: "",
                    }))
                  }
                  required
                >
                  <SelectTrigger className="border-teal/20">
                    <SelectValue placeholder="Select volume" />
                  </SelectTrigger>
                  <SelectContent>
                    {volumes.map((volume) => (
                      <SelectItem key={volume._id} value={volume._id}>
                        Volume {volume.volumeNumber} ({volume.year})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Issue *</Label>
                <Select
                  value={publishForm.issueId}
                  onValueChange={(value) =>
                    setPublishForm((prev) => ({ ...prev, issueId: value }))
                  }
                  disabled={!publishForm.volumeId}
                  required
                >
                  <SelectTrigger className="border-teal/20">
                    <SelectValue
                      placeholder={
                        publishForm.volumeId
                          ? "Select issue"
                          : "Select volume first"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {issues.map((issue) => (
                      <SelectItem key={issue._id} value={issue._id}>
                        Issue {issue.issueNumber}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Article Type</Label>
              <Select
                value={publishForm.articleType}
                onValueChange={(value) =>
                  setPublishForm((prev) => ({ ...prev, articleType: value }))
                }
              >
                <SelectTrigger className="border-teal/20">
                  <SelectValue placeholder={`As on the paper: ${articleTypeLabel(selectedArticle?.articleType)}`} />
                </SelectTrigger>
                <SelectContent>
                  {ARTICLE_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Page</Label>
                <Input
                  type="number"
                  min="1"
                  placeholder="1"
                  value={publishForm.pageStart}
                  onChange={(e) =>
                    setPublishForm((prev) => ({
                      ...prev,
                      pageStart: e.target.value,
                    }))
                  }
                  className="border-teal/20"
                />
              </div>

              <div className="space-y-2">
                <Label>End Page</Label>
                <Input
                  type="number"
                  min="1"
                  placeholder="20"
                  value={publishForm.pageEnd}
                  onChange={(e) =>
                    setPublishForm((prev) => ({
                      ...prev,
                      pageEnd: e.target.value,
                    }))
                  }
                  className="border-teal/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Publish Date *</Label>
              <Input
                type="date"
                value={publishForm.publishDate}
                onChange={(e) =>
                  setPublishForm((prev) => ({
                    ...prev,
                    publishDate: e.target.value,
                  }))
                }
                className="border-teal/20"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Custom DOI (Optional)</Label>
              <Input
                type="text"
                placeholder="For migrating old articles with existing DOIs"
                value={publishForm.customDOI}
                onChange={(e) =>
                  setPublishForm((prev) => ({
                    ...prev,
                    customDOI: e.target.value,
                  }))
                }
                className="border-teal/20"
              />
              <p className="text-xs text-soft">
                Leave empty for optional automatic DOI generation via Crossref
              </p>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold text-ink mb-3">Publication Options</h3>
              <PublicationSwitches value={publicationOptions} onChange={setPublicationOptions} services={services} />
            </div>

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPublishDialog(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-teal"
              >
                Continue to Confirmation
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
<Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
  <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <DialogTitle className=" text-ink">
        Edit Article
      </DialogTitle>
      <DialogDescription>Update article metadata or upload the PDF file.</DialogDescription>
    </DialogHeader>
    <div className="space-y-4 py-2">
      <div className="space-y-1">
        <Label>Title *</Label>
        <Input value={editForm.title} onChange={(e) => setEditForm((p) => ({ ...p, title: e.target.value }))} className="border-teal/20" />
      </div>
      <div className="space-y-1">
        <Label>Abstract *</Label>
        <textarea value={editForm.abstract} onChange={(e) => setEditForm((p) => ({ ...p, abstract: e.target.value }))}
          className="w-full min-h-[100px] border border-teal/20 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal" />
      </div>
      <div className="space-y-1">
        <Label>Keywords (comma-separated)</Label>
        <Input value={editForm.keywords} onChange={(e) => setEditForm((p) => ({ ...p, keywords: e.target.value }))} className="border-teal/20" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label>Article Type</Label>
          <Select value={editForm.articleType} onValueChange={(v) => setEditForm((p) => ({ ...p, articleType: v }))}>
            <SelectTrigger className="border-teal/20"><SelectValue /></SelectTrigger>
            <SelectContent>
              {ARTICLE_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>Publish Date</Label>
          <Input type="date" value={editForm.publishDate} onChange={(e) => setEditForm((p) => ({ ...p, publishDate: e.target.value }))} className="border-teal/20" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label>Start Page</Label>
          <Input type="number" value={editForm.pageStart} onChange={(e) => setEditForm((p) => ({ ...p, pageStart: e.target.value }))} className="border-teal/20" />
        </div>
        <div className="space-y-1">
          <Label>End Page</Label>
          <Input type="number" value={editForm.pageEnd} onChange={(e) => setEditForm((p) => ({ ...p, pageEnd: e.target.value }))} className="border-teal/20" />
        </div>
      </div>
      <div className="space-y-1">
        <Label>PDF File {editingArticle?.pdfFile ? "(replace existing)" : "(upload one so readers can download it)"}</Label>
        <Input type="file" accept="application/pdf"
          onChange={(e) => setEditPdfFile(e.target.files?.[0] || null)}
          className="border-teal/20" />
        {editPdfFile && <p className="text-xs text-green-700 mt-1">✓ {editPdfFile.name}</p>}
        {!editPdfFile && editingArticle?.pdfFile && <p className="text-xs text-soft mt-1">Current PDF will be kept</p>}
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
      <Button onClick={handleSaveEdit} disabled={isEditSubmitting}
        className="bg-teal text-white">
        {isEditSubmitting ? <><RefreshCw className="animate-spin mr-2 h-4 w-4" />Saving...</> : "Save Changes"}
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

{/* Delete Confirmation Dialog */}
<Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete Article?</DialogTitle>
      <DialogDescription>This will permanently delete the article and its PDF. This cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
      <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
    </div>

    {/* NEW: Confirmation Modals */}
      {selectedArticle && (
        <PublicationConfirmationModals
          isOpen={showConfirmationModals}
          onClose={() => setShowConfirmationModals(false)}
          onConfirm={handlePublishConfirmed}
          options={publicationOptions}
          articleDetails={{
            title: selectedArticle.title,
            author: selectedArticle.author?.name || "Unknown Author",
            volume: volumes.find((v) => v._id === publishForm.volumeId)?.volumeNumber || 0,
            issue: issues.find((i) => i._id === publishForm.issueId)?.issueNumber || 0,
            articleType: articleTypeLabel(publishForm.articleType || selectedArticle.articleType),
          }}
        />
      )}
    </AdminLayout>
  );
}