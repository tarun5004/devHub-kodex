"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { memo, useState } from "react";

function AuthDialog({ trigger, title, description, Form, onSuccess }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Form setIsOpen={setIsOpen} onSuccess={onSuccess} />
      </DialogContent>
    </Dialog>
  );
}

const MemoAuthDialog = memo(AuthDialog);
export { MemoAuthDialog as AuthDialog };
