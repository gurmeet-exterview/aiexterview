import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface RejectInterviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  candidateName: string;
}

const rejectionReasons = [
  "Personal Emergency",
  "Schedule Conflict",
  "Internet or Power Outage",
  "System Malfunction ",
  "Change in Hiring Priorities",
];

export function RejectInterviewDialog({
  isOpen,
  onClose,
  onConfirm,
}: RejectInterviewDialogProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-1/4">
        <DialogHeader className="w-full text-center flex flex-col items-center">
          <DialogTitle>Reject Interview?</DialogTitle>
          <DialogDescription>
            Please select reason below for rejecting this interview
          </DialogDescription>
        </DialogHeader>
        <RadioGroup
          value={selectedReason || ""}
          onValueChange={setSelectedReason}
        >
          {rejectionReasons.map((reason) => (
            <div
              key={reason}
              className="flex items-center space-x-4 border rounded-md p-4"
            >
              <RadioGroupItem
                value={reason}
                id={reason}
                className="border border-gray-400"
              />
              <Label htmlFor={reason}>{reason}</Label>
            </div>
          ))}
        </RadioGroup>
        <DialogFooter>
          <Button
            className="w-full bg-red-600 hover:bg-red-700"
            onClick={() => onConfirm(selectedReason || "")}
            disabled={!selectedReason}
          >
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
