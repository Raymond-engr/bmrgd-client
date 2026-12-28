"use client";

import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getErrorMessage, manuscriptReviewApi } from "@/services/api";

interface ReviewerOption {
  id: string;
  name: string;
  commentsForAuthor?: string;
}

interface SendReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  manuscriptId: string;
  manuscriptTitle: string;
  reviewers: ReviewerOption[];
  onSent: () => void;
}

export function SendReviewDialog({
  open, onOpenChange, manuscriptId, manuscriptTitle, reviewers, onSent,
}: SendReviewDialogProps) {
  const [allowRevision, setAllowRevision] = useState(true);
  const [revisionType, setRevisionType] = useState<"minor" | "major">();
  // A lone reviewer's comment is the starting text; the editor has the last word
  const [comments, setComments] = useState(
    reviewers.length === 1 ? (reviewers[0].commentsForAuthor ?? "") : ""
  );
  const [selectedReviewers, setSelectedReviewers] = useState<string[]>(
    reviewers.length === 1 ? [reviewers[0].id] : []
  );
  const [submitting, setSubmitting] = useState(false);

  const multipleReviewers = reviewers.length > 1;

  const toggleReviewer = (id: string) => {
    setSelectedReviewers((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleSend = async () => {
    if (allowRevision && !revisionType) {
      toast.error("Choose a minor or major revision.");
      return;
    }
    if (!comments.trim()) {
      toast.error("Please write a comment for the author.");
      return;
    }
    if (multipleReviewers && selectedReviewers.length === 0) {
      toast.error("Select at least one reviewer to receive the revision.");
      return;
    }
    try {
      setSubmitting(true);
      await manuscriptReviewApi.sendReviewToAuthor(manuscriptId, {
        allowRevision,
        revisionType: allowRevision ? revisionType : undefined,
        commentsForAuthor: comments,
        reviewerIds: multipleReviewers ? selectedReviewers : undefined,
      });
      toast.success("Review sent to author.");
      onOpenChange(false);
      onSent();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to send review to author."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Send Review to Author</DialogTitle>
          <DialogDescription className="truncate">{manuscriptTitle}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Revision option</label>
            <div className="flex gap-3">
              <Button type="button" variant={allowRevision ? "default" : "outline"} onClick={() => setAllowRevision(true)} className="flex-1">
                With revision
              </Button>
              <Button type="button" variant={!allowRevision ? "default" : "outline"} onClick={() => setAllowRevision(false)} className="flex-1">
                Without revision
              </Button>
            </div>
          </div>

          {allowRevision && (
            <div>
              <label className="block text-sm font-medium mb-2">Size of the revision</label>
              <div className="flex gap-3">
                {(["minor", "major"] as const).map((type) => (
                  <Button key={type} type="button" variant={revisionType === type ? "default" : "outline"} aria-pressed={revisionType === type} onClick={() => setRevisionType(type)} className="flex-1">
                    {type === "minor" ? "Minor" : "Major"}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {multipleReviewers && (
            <div>
              <label className="block text-sm font-medium mb-2">Reviewer(s) to receive the revision</label>
              <div className="space-y-2">
                {reviewers.map((r) => (
                  <label key={r.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={selectedReviewers.includes(r.id)} onChange={() => toggleReviewer(r.id)} />
                    {r.name}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Comment for author</label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={6}
              className="w-full p-3 border focus:ring-2 focus:ring-teal"
              placeholder="Summarize the reviewer feedback for the author..."
            />
            <p className="text-xs text-soft mt-1">
              The author sees only what is written here.
              {!multipleReviewers && " It starts as the reviewer’s comment; change it as you wish."}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button>
          <Button onClick={handleSend} disabled={submitting}>{submitting ? "Sending..." : "Send Review"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}