"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { manuscriptAdminApi, type Manuscript } from '@/services/api';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { 
  Loader2, ArrowLeft, Calendar, User, Mail, BookOpen, 
  FileText, Clock, Download, ClipboardList,
} from 'lucide-react';
import { toast } from 'sonner';
import { articleTypeLabel } from '@/lib/journal';
import { Button } from '@/components/ui/button';

const FEE_LABELS = { not_due: 'Not due', due: 'Due', paid: 'Paid', waived: 'Waived' };

export default function ManuscriptDetailPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [manuscript, setManuscript] = useState<Manuscript | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchManuscript = async () => {
      if (!isAuthenticated || !id) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await manuscriptAdminApi.getManuscriptById(id as string);
        setManuscript(response.data);
      } catch (err) {
        console.error('Failed to fetch manuscript:', err);
        setError('Failed to load manuscript details. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchManuscript();
  }, [isAuthenticated, id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const downloadPrivate = async (url: string, name: string) => {
    try {
      await manuscriptAdminApi.downloadPrivate(url, name);
    } catch {
      toast.error('Could not download the file.');
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'in_reconciliation':
        return 'bg-tint text-teal-deep border border-tint-rule';
      case 'approved':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border border-red-200';
      case 'minor_revision':
      case 'major_revision':
        return 'bg-orange-100 text-orange-800 border border-orange-200';
      case 'revised':
        return 'bg-cyan-100 text-cyan-800 border border-cyan-200';
      case 'Review Communicated':
        return 'bg-teal-100 text-teal-800 border border-teal-200';
      case 'Superseded':
        return 'bg-tint text-soft border border-rule';  
      default:
        return 'bg-tint text-ink border border-rule';
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      submitted: 'Submitted',
      under_review: 'Under Review',
      in_reconciliation: 'In Reconciliation',
      approved: 'Approved',
      rejected: 'Rejected',
      minor_revision: 'Minor Revision',
      major_revision: 'Major Revision',
      revised: 'Revised',
      review_communicated: 'Review Communicated',
      superseded: 'Superseded',
    };
    
    return statusMap[status] || status;
  };



  return (
    <AdminLayout>
      <div className="py-6">
        <div className="mx-auto px-4 sm:px-6 md:px-8">
          {/* Back button */}
          <div className="mb-6">
            <Button
              className="inline-flex items-center text-sm font-medium text-teal hover:bg-tint bg-transparent"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-4 w-4 mr-1" /> Back to Manuscripts
            </Button>
          </div>

          {/* Title */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-2xl font-semibold text-ink">
              {isLoading ? 'Loading manuscript...' : manuscript?.title || 'Manuscript Details'}
            </h1>
          </div>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700">
              {error}
            </div>
          )}
          
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-teal" />
            </div>
          ) : manuscript ? (
            <>
              <div className="bg-white overflow-hidden border border-rule">
                {/* Header Section */}
                <div className="px-4 py-5 sm:px-6 bg-tint border-b border-rule">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg leading-6 font-medium text-ink">
                        Manuscript Information
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm text-soft">
                        Submitted on {formatDate(manuscript.createdAt)}
                      </p>
                    </div>
                    <div className="mt-3 md:mt-0 flex items-center gap-3">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold ${getStatusBadgeClass(manuscript.status)}`}>
                        {getStatusLabel(manuscript.status)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="px-4 py-5 sm:p-6">
                  {/* Action Buttons */}

                  {/* Action Buttons */}


                  {/* What came in with the submission */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                      <ClipboardList className="h-5 w-5 text-teal" />
                      Submission Details
                    </h4>
                    <dl className="bg-tint/50 p-4 border border-rule grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-soft">Manuscript number</dt>
                        <dd className="font-medium text-ink">{manuscript.manuscriptNumber ?? 'Not assigned'}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-soft">Type of paper</dt>
                        <dd className="font-medium text-ink">
                          {manuscript.articleType ? articleTypeLabel(manuscript.articleType) : 'Not given'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-soft">Phone number</dt>
                        <dd className="font-medium text-ink">
                          {manuscript.submitter.phoneNumber ? (
                            <a href={`tel:${manuscript.submitter.phoneNumber}`} className="text-teal underline">
                              {manuscript.submitter.phoneNumber}
                            </a>
                          ) : (
                            'Not given'
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-soft">Publication fee</dt>
                        <dd className="font-medium text-ink">{FEE_LABELS[manuscript.payment?.status ?? 'not_due']}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-soft">Copyright Transfer Form</dt>
                        <dd className="font-medium text-ink">
                          {manuscript.copyrightForm ? (
                            <span className="flex flex-wrap items-center gap-4 mt-1">
                              <button
                                type="button"
                                onClick={() => downloadPrivate(manuscript.copyrightForm!, `copyright-form-${manuscript.manuscriptNumber ?? manuscript._id}`)}
                                className="inline-flex items-center gap-1 text-teal underline"
                              >
                                <Download className="h-4 w-4" /> Download
                              </button>
                            </span>
                          ) : (
                            'Not received'
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Submitter Information */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                      <User className="h-5 w-5 text-teal" />
                      Submitter Information
                    </h4>
                    <div className="bg-tint/50 p-4 border border-rule">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <User className="h-5 w-5 text-ph mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-ink">{manuscript.submitter.name}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <Mail className="h-5 w-5 text-ph mt-0.5" />
                          <div>
                            <p className="text-sm text-ink">{manuscript.submitter.email}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Manuscript Details */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-teal" />
                      Manuscript Details
                    </h4>
                    
                    <div className="space-y-6">
                      <div>
                        <h5 className="text-sm font-medium text-ink mb-2">Title</h5>
                        <p className="text-sm bg-tint/50 p-3 border border-rule">{manuscript.title}</p>
                      </div>
                      
                      <div>
                        <h5 className="text-sm font-medium text-ink mb-2">Abstract</h5>
                        <div className="text-sm bg-tint/50 p-3 border border-rule whitespace-pre-line">
                          {manuscript.abstract}
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="text-sm font-medium text-ink mb-2">Keywords</h5>
                        <div className="flex flex-wrap gap-2">
                          {manuscript.keywords.map((keyword, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-3 py-1 text-sm font-medium bg-tint text-teal border border-tint-rule"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Co-Authors */}
                  {manuscript.coAuthors && manuscript.coAuthors.length > 0 && (
                    <div className="mb-8">
                      <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                        <User className="h-5 w-5 text-teal" />
                        Co-Authors
                      </h4>
                      <div className="bg-tint/50 border border-rule overflow-hidden">
                        <table className="min-w-full divide-y divide-rule">
                          <thead className="bg-tint">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-soft uppercase tracking-wider">
                                Name
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-soft uppercase tracking-wider">
                                Email
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-rule">
                            {manuscript.coAuthors.map((coAuthor, index) => (
                              <tr key={index}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-ink">
                                  {coAuthor.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-soft">
                                  {coAuthor.email}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  
                  {/* Attached Files */}
                  {manuscript.pdfFile && (
                    <div className="mb-8">
                      <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-teal" />
                        Manuscript File
                      </h4>
                      <div className="bg-tint/50 p-4 border border-rule">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-ph" />
                            <span className="text-sm font-medium text-ink">
                              {manuscript.originPdfFile ? 'Copy without names' : "Author's file (no copy without names yet)"}
                            </span>
                          </div>
                          <a 
                            href={manuscript.pdfFile}
                            target="_blank"
                            rel="noopener noreferrer" 
                            className="text-sm font-medium text-teal hover:text-teal-deep flex items-center gap-1"
                          >
                            View Document
                            <BookOpen className="h-4 w-4" />
                          </a>
                        </div>
                        {manuscript.originPdfFile && (
                          <button
                            type="button"
                            onClick={() => downloadPrivate(manuscript.originPdfFile!, `original-${manuscript.manuscriptNumber ?? manuscript._id}`)}
                            className="mt-3 flex items-center gap-2 text-sm font-medium text-teal underline"
                          >
                            <Download className="h-4 w-4" /> Download the author&apos;s original
                          </button>
                        )}
                      </div>
                    </div>
                  )}

{manuscript.revisedPdfFile && (
  <div className="bg-white border p-4 sm:p-6 mb-6">
    <h2 className="text-lg font-semibold text-ink mb-4">Revision Information</h2>
    
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-tint">
        <div>
          <p className="text-sm font-medium text-teal-deep">Revised Submission</p>
          <p className="text-xs text-teal mt-1">
            {manuscript.revisionType === 'minor' ? 'Minor Revision' : 'Major Revision'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => window.open(manuscript.revisedPdfFile, '_blank')}
            size="sm"
            className="bg-teal hover:bg-teal"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Revised PDF
          </Button>
          {manuscript.originRevisedPdfFile && (
            <Button
              onClick={() => downloadPrivate(manuscript.originRevisedPdfFile!, `revised-original-${manuscript.manuscriptNumber ?? manuscript._id}`)}
              size="sm"
              variant="outline"
            >
              <Download className="h-4 w-4 mr-2" />
              Revised original
            </Button>
          )}
        </div>
      </div>

      {manuscript.originalReviewer && (
        <div className="p-4 bg-blue-50">
          <p className="text-sm text-blue-900">
            <strong>Assignment:</strong> This major revision has been automatically assigned 
            to the original reviewer who recommended the revision.
          </p>
        </div>
      )}
    </div>
  </div>
)}
                  
                  {/* Timeline Information */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-ink mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-teal" />
                      Timeline
                    </h4>
                    <div className="bg-tint/50 p-4 border border-rule">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                          <Calendar className="h-5 w-5 text-ph" />
                          <div>
                            <p className="text-xs text-soft">Submitted on</p>
                            <p className="text-sm font-medium text-ink">{formatDate(manuscript.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-ph" />
                          <div>
                            <p className="text-xs text-soft">Last Updated</p>
                            <p className="text-sm font-medium text-ink">{formatDate(manuscript.updatedAt)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </>
          ) : (
            <div className="bg-white overflow-hidden p-6 text-center border border-rule">
              <FileText className="h-12 w-12 text-ph mx-auto mb-4" />
              <h3 className="text-lg font-medium text-ink">Manuscript not found</h3>
              <p className="mt-1 text-soft">The manuscript you&apos;re looking for doesn&apos;t exist or has been removed.</p>
              <div className="mt-6">
                <Button
                  onClick={() => router.push('/admin/manuscripts')}
                  className="bg-teal hover:bg-teal-deep text-white"
                >
                  Return to Manuscripts
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
    </AdminLayout>
  );
};