'use client';

import Link from 'next/link';
import { Policy } from '@/types/policy';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PolicyRecord } from '@/components/policy/PolicyRecord';
import { ArrowRight } from 'lucide-react';

interface PolicyDetailProps {
  policy: Policy | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PolicyDetail({ policy, open, onOpenChange }: PolicyDetailProps) {
  if (!policy) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl gap-0 overflow-hidden p-0 sm:max-w-3xl">
        <DialogTitle className="sr-only">{policy.name}</DialogTitle>
        <ScrollArea className="max-h-[90vh] overflow-x-hidden">
          <div className="px-6 pb-10 pt-8 md:px-10">
            <PolicyRecord policy={policy} headingLevel="h2" />
          </div>
          <div className="border-t border-border px-6 py-4 md:px-10">
            <Link
              href={`/policies/${policy.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Open full page for citing and sharing
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
