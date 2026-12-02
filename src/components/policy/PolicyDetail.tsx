'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PolicyIndexEntry, PolicyView } from '@/types/policy';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PolicyRecord } from '@/components/policy/PolicyRecord';
import { PolicyName } from '@/components/policy/PolicyName';
import { fetchPolicyRecord, loadedPolicyRecord } from '@/lib/data';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';
import { ArrowRight } from 'lucide-react';

interface PolicyDetailProps {
  policy: PolicyIndexEntry | null;
  /** The page's index, to name the documented entry a listed one points to. */
  index: PolicyIndexEntry[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PolicyDetail({ policy, index, open, onOpenChange }: PolicyDetailProps) {
  const t = useT();
  if (!policy) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl gap-0 overflow-hidden p-0 sm:max-w-3xl">
        <DialogTitle className="sr-only">{policy.name}</DialogTitle>
        <ScrollArea className="max-h-[90vh] overflow-x-hidden">
          <div className="px-6 pb-10 pt-8 md:px-10">
            {/* Content mounts on each open, so a failed load retries on the next one. */}
            <LoadedRecord key={policy.id} entry={policy} index={index} />
          </div>
          <div className="border-t border-border px-6 py-4 md:px-10">
            <Link
              href={localizeHref(t.lang, `/policies/${policy.id}`)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              {t.dialog.openPage}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

// The home page carries only the index; the full record loads from
// /data/policies/<id>.json (/data/es/... in Spanish) when the dialog opens.
function LoadedRecord({ entry, index }: { entry: PolicyIndexEntry; index: PolicyIndexEntry[] }) {
  const t = useT();
  const [record, setRecord] = useState<PolicyView | 'failed' | undefined>(() =>
    loadedPolicyRecord(entry.id, t.lang)
  );

  useEffect(() => {
    if (record) return;
    let cancelled = false;
    fetchPolicyRecord(entry.id, t.lang).then(
      (policy) => {
        if (!cancelled) setRecord(policy);
      },
      () => {
        if (!cancelled) setRecord('failed');
      }
    );
    return () => {
      cancelled = true;
    };
  }, [entry.id, record, t.lang]);

  if (record && record !== 'failed') {
    const relatedId = record.entryType === 'listed' ? record.relatedDocumented : undefined;
    const relatedName = relatedId ? index.find((p) => p.id === relatedId)?.name : undefined;
    return <PolicyRecord policy={record} t={t} relatedName={relatedName} headingLevel="h2" />;
  }

  return (
    <div aria-busy={!record}>
      <h2 className="mt-4 pr-8 text-[2rem] leading-[1.05] tracking-[-0.02em] text-foreground [overflow-wrap:break-word] md:text-[2.5rem]">
        <PolicyName name={entry.name} />
      </h2>
      <p className="meta mt-4 text-muted-foreground" role="status">
        {record === 'failed' ? t.dialog.failed : t.dialog.loading}
      </p>
    </div>
  );
}
