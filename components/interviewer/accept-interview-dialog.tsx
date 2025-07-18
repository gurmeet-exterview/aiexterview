import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AcceptInterviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  candidateName: string;
}

export function AcceptInterviewDialog({
  isOpen,
  onClose,
  onConfirm,
  candidateName,
}: AcceptInterviewDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader className="w-full text-center flex flex-col items-center">
          <DialogTitle>Interview Accepted</DialogTitle>
          <DialogDescription>
            This interview is added to your calendar {candidateName}?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button className="w-full" onClick={onConfirm}>
            Okay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
