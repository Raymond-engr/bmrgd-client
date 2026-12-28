"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { manuscriptAdminApi, getErrorMessage, type PaymentStatus } from "@/services/api";
import { FEE_LABELS } from "@/lib/journal";

interface Props {
  manuscriptId: string;
  status: PaymentStatus;
  onSaved: (status: PaymentStatus) => void;
}

export function FeeControl({ manuscriptId, status, onSaved }: Props) {
  const [next, setNext] = useState<PaymentStatus>(status);
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const needsNote = next === "waived" && !note.trim();

  const save = async () => {
    setIsSaving(true);
    try {
      await manuscriptAdminApi.updatePayment(manuscriptId, { status: next, note: note.trim() || undefined });
      toast.success(`Fee marked ${FEE_LABELS[next].toLowerCase()}`);
      setNote("");
      onSaved(next);
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update the fee"));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mt-3 flex flex-col gap-2 border-t border-rule pt-3 sm:flex-row sm:items-center">
      <span className="text-sm font-semibold text-ink">Fee</span>
      <Select value={next} onValueChange={(value) => setNext(value as PaymentStatus)}>
        <SelectTrigger aria-label="Fee status" className="w-full border-teal/20 sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(FEE_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {next !== status && (
        <>
          <Input
            aria-label="Fee note"
            placeholder={next === "waived" ? "Why is it waived? (required)" : "Note (optional)"}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="border-teal/20 sm:flex-1"
          />
          <Button variant="outline" onClick={save} disabled={isSaving || needsNote}>
            {isSaving ? "Saving..." : "Save fee"}
          </Button>
        </>
      )}
    </div>
  );
}
