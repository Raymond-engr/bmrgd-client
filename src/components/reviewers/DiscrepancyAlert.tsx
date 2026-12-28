"use client";

import { AlertTriangle } from 'lucide-react';

interface ConflictingReview {
  /** Sent to editors only. */
  reviewerId?: string;
  reviewerName: string;
  reviewDecision: string;
  totalScore: number;
  completedAt: string;
}

interface ManuscriptDiscrepancyAlertProps {
  conflictingReviews: ConflictingReview[];
}

const ManuscriptDiscrepancyAlert = ({ conflictingReviews }: ManuscriptDiscrepancyAlertProps) => {
  if (conflictingReviews.length < 2) return null;

  const scores = conflictingReviews.map((review) => review.totalScore);
  const scoreDifference = Math.max(...scores) - Math.min(...scores);

  // Determine severity
  const getSeverity = () => {
    if (scoreDifference >= 30) return 'high';
    if (scoreDifference >= 15) return 'medium';
    return 'low';
  };

  const severity = getSeverity();
  
  const severityColors = {
    high: {
      bg: 'bg-red-50',
      border: 'border-red-400',
      text: 'text-red-800',
      icon: 'text-red-400',
    },
    medium: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-400',
      text: 'text-yellow-800',
      icon: 'text-yellow-400',
    },
    low: {
      bg: 'bg-orange-50',
      border: 'border-orange-400',
      text: 'text-orange-800',
      icon: 'text-orange-400',
    },
  };

  const colors = severityColors[severity];

  return (
    <div className={`${colors.bg} border-l-4 ${colors.border} p-4 sm:p-6 mb-6`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className={`h-5 w-5 sm:h-6 sm:w-6 ${colors.icon}`} />
        </div>
        <div className="ml-4 flex-1">
          <h3 className={`text-base sm:text-lg font-bold ${colors.text} mb-2`}>
            Review Discrepancy Detected
          </h3>

          <p className={`text-sm ${colors.text} mb-4`}>
            Earlier reviewers gave different recommendations. Your role is to provide
            an independent assessment to help reach a final decision.
          </p>

          {/* Previous Reviews Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 p-3 sm:p-4 bg-white/50">
            {conflictingReviews.map((review, index) => (
              <div key={review.reviewerId ?? review.reviewerName} className="text-center">
                <span className="text-xs sm:text-sm font-medium text-soft">Reviewer {index + 1}</span>
                <div className="text-lg font-bold text-teal">{review.totalScore}/100</div>
                <span className={`mt-1 inline-flex items-center px-2 py-0.5 text-xs font-medium ${
                  review.reviewDecision === 'publishable' ? 'bg-green-100 text-green-800' :
                  review.reviewDecision === 'not_publishable' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {review.reviewDecision?.replace(/_/g, ' ').toUpperCase()}
                </span>
              </div>
            ))}
          </div>

          {/* Discrepancy Details */}
          <div className={`p-3 bg-white/50 border-l-2 ${colors.border}`}>
            <h4 className={`font-semibold ${colors.text} mb-2 text-sm`}>
              Reconciliation Guidelines:
            </h4>
            <ul className={`text-xs sm:text-sm ${colors.text} space-y-1`}>
              <li>• Provide an independent assessment based on the manuscript content</li>
              <li>• Consider why reviewers may have differed (score difference: {scoreDifference} of 100)</li>
              <li>• Focus on the quality and merit of the research</li>
              <li>• Your review will help determine the final publication decision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManuscriptDiscrepancyAlert;