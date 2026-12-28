"use client";

import { LoadError } from "@/components/LoadError";
import { useState, useEffect, useCallback } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from "@/components/ui/button";
import { 
  Eye, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  FileText,
  Loader2,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tally } from '@/components/admin/Tally';
import { getErrorMessage, manuscriptAdminApi, type DecisionManuscript } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function DecisionsPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [manuscripts, setManuscripts] = useState<DecisionManuscript[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedManuscript, setSelectedManuscript] = useState<DecisionManuscript | null>(null);
  const [showDecisionDialog, setShowDecisionDialog] = useState(false);
  const [decision, setDecision] = useState<string>('');
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadManuscripts = useCallback(async () => {
  try {
    setIsLoading(true);
    setLoadError(false);
    const response = await manuscriptAdminApi.getManuscriptsForDecision();
    setManuscripts(response.data);
  } catch (error) {
    console.error('Failed to load manuscripts:', error);
    toast.error('Failed to load manuscripts for decision');
    setLoadError(true);
  } finally {
    setIsLoading(false);
  }
}, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        loadManuscripts();
      }
    });
    return () => clearTimeout(timer);
  }, [isAuthenticated, loadManuscripts]);

  const handleDecisionClick = (manuscript: DecisionManuscript, status: string) => {
    setSelectedManuscript(manuscript);
    setDecision(status);
    setFeedback('');
    setShowDecisionDialog(true);
  };

  const handleSubmitDecision = async () => {
    if (!selectedManuscript || !feedback.trim()) {
      toast.error('Please provide feedback');
      return;
    }

    try {
      setIsSubmitting(true);
      await manuscriptAdminApi.updateManuscriptStatus(selectedManuscript._id, {
        status: decision,
        feedbackComments: feedback,
      });
      toast.success('Decision submitted successfully');
      setShowDecisionDialog(false);
      loadManuscripts();
    } catch (error) {
      console.error('Failed to submit decision:', error);
      toast.error(getErrorMessage(error, 'Failed to submit decision'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-tint/50">
        <Loader2 className="h-8 w-8 animate-spin text-teal" />
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-ink">Final Decisions</h1>
            <p className="text-soft mt-1 text-sm sm:text-base">
              Review completed manuscripts and make final decisions
            </p>
          </div>
          <Button onClick={loadManuscripts} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-teal" />
          </div>
        )}

        {loadError && !isLoading && (
          <div className="bg-white">
            <LoadError message="The manuscripts awaiting a decision did not load." onRetry={loadManuscripts} />
          </div>
        )}

        {/* Desktop View */}
        <div className={`hidden bg-white overflow-hidden ${loadError ? "" : "md:block"}`}>
          <table className="min-w-full divide-y divide-rule">
            <thead className="bg-tint/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-soft uppercase">
                  Manuscript
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-soft uppercase">
                  Tally
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-soft uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-soft uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-rule">
              {!isLoading && manuscripts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center">
                    <FileText className="mx-auto h-12 w-12 text-ph mb-3" />
                    <h3 className="text-sm font-medium text-ink">No manuscripts</h3>
                    <p className="mt-1 text-sm text-soft">
                      No manuscripts are ready for final decision
                    </p>
                  </td>
                </tr>
              ) : (
                manuscripts.map((manuscript) => (
                  <tr key={manuscript._id} className="hover:bg-tint/50">
                    <td className="px-6 py-4">
                      <div className="text-xs text-soft">{manuscript.manuscriptNumber}</div>
                      <div className="text-sm font-medium text-ink max-w-xs truncate">
                        {manuscript.title}
                      </div>
                      {(manuscript.revisedFrom || manuscript.revisedPdfFile) && (
                        <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-tint text-teal-deep mt-1">
                          Revised
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Tally tally={manuscript.tally} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold bg-blue-100 text-blue-800">
                        {manuscript.status === 'review_communicated' ? 'Review sent to author' : 'Ready for Decision'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          onClick={() => router.push(`/admin/decisions/${manuscript._id}`)}
                          variant="outline"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleDecisionClick(manuscript, 'approved')}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="sm" variant="outline" className="px-2">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => handleDecisionClick(manuscript, 'minor_revision')}>
                              Minor Revision
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDecisionClick(manuscript, 'major_revision')}>
                              Major Revision
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDecisionClick(manuscript, 'rejected')}>
                              Reject
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className={`divide-y divide-rule bg-white md:hidden ${loadError ? "hidden" : ""}`}>
          {!isLoading && manuscripts.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <FileText className="mx-auto h-12 w-12 text-ph mb-3" />
              <h3 className="text-sm font-medium text-ink">No manuscripts</h3>
              <p className="mt-1 text-sm text-soft">
                No manuscripts are ready for final decision
              </p>
            </div>
          ) : (
            manuscripts.map((manuscript) => (
              <div key={manuscript._id} className="p-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-soft">{manuscript.manuscriptNumber}</p>
                    <h3 className="font-medium text-ink text-sm line-clamp-2">
                      {manuscript.title}
                    </h3>
                    {(manuscript.revisedFrom || manuscript.revisedPdfFile) && (
                      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-tint text-teal-deep mt-2">
                        Revised
                      </span>
                    )}
                  </div>
                  <Tally tally={manuscript.tally} />
                  <div className="flex gap-2 pt-2 border-t">
                    <Button
                      size="sm"
                      onClick={() => handleDecisionClick(manuscript, 'approved')}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleDecisionClick(manuscript, 'rejected')}
                      className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                      variant="outline"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline" className="px-2">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleDecisionClick(manuscript, 'minor_revision')}>
                          Minor Revision
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDecisionClick(manuscript, 'major_revision')}>
                          Major Revision
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => router.push(`/admin/decisions/${manuscript._id}`)}>
                          View Details
                           </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Decision Dialog */}
      {showDecisionDialog && selectedManuscript && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-ink mb-4">
                {decision === 'approved' ? 'Approve Manuscript' : 
                 decision === 'rejected' ? 'Reject Manuscript' :
                 decision === 'minor_revision' ? 'Request Minor Revision' :
                 'Request Major Revision'}
              </h2>
              
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Manuscript:</strong> {selectedManuscript.title}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-ink mb-2">
                  Decision Type
                </label>
                <select
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  className="w-full p-3 border border-dash focus:ring-2 focus:ring-teal focus:border-transparent"
                >
                  <option value="approved">Approve for Publication</option>
                  <option value="rejected">Reject</option>
                  <option value="minor_revision">Request Minor Revision</option>
                  <option value="major_revision">Request Major Revision</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-ink mb-2">
                  Feedback for Author *
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  className="w-full p-3 border border-dash focus:ring-2 focus:ring-teal focus:border-transparent"
                  placeholder="The author receives this by email and on the dashboard. Combine the reviewers’ comments for the author into one constructive note. If you are asking for a minor or major revision, start from the comment of the reviewer whose decision you are following."
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setShowDecisionDialog(false)}
                  variant="outline"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitDecision}
                  disabled={isSubmitting || !feedback.trim()}
                  className={`flex-1 ${
                    decision === 'approved' ? 'bg-green-600 hover:bg-green-700' :
                    decision === 'rejected' ? 'bg-red-600 hover:bg-red-700' :
                    'bg-teal hover:bg-teal-deep'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Decision'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}