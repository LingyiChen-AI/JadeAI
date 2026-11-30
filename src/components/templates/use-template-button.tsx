'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/i18n/routing';
import { useFingerprint } from '@/hooks/use-fingerprint';
import { useRuntimeConfig } from '@/components/providers/runtime-config-provider';
import { cn } from '@/lib/utils';

interface UseTemplateButtonProps {
  template: string;
  label?: string;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  showIcon?: boolean;
  dataTour?: string;
}

export function UseTemplateButton({
  template,
  label,
  size = 'default',
  className,
  showIcon = false,
  dataTour,
}: UseTemplateButtonProps) {
  const t = useTranslations('templates');
  const locale = useLocale();
  const router = useRouter();
  const { data: session } = useSession();
  const { authEnabled } = useRuntimeConfig();
  useFingerprint();
  const [creating, setCreating] = useState(false);

  const handleClick = async () => {
    if (authEnabled && !session?.user) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/${locale}/templates/${template}`)}`);
      return;
    }

    setCreating(true);
    try {
      const fingerprint =
        typeof window !== 'undefined' ? localStorage.getItem('jade_fingerprint') : null;
      const res = await fetch('/api/resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(fingerprint ? { 'x-fingerprint': fingerprint } : {}),
        },
        body: JSON.stringify({
          template,
          language: locale,
          title: locale === 'zh' ? '未命名简历' : 'Untitled Resume',
        }),
      });

      if (res.status === 401) {
        router.push(`/login?callbackUrl=${encodeURIComponent(`/${locale}/templates/${template}`)}`);
        return;
      }

      if (res.ok) {
        const resume = await res.json();
        if (resume?.id) {
          router.push(`/editor/${resume.id}`);
        }
      }
    } catch (error) {
      console.error('Failed to create resume from template:', error);
    } finally {
      setCreating(false);
    }
  };

  return (
    <Button
      {...(dataTour ? { 'data-tour': dataTour } : {})}
      size={size}
      onClick={handleClick}
      disabled={creating}
      className={cn(
        'cursor-pointer gap-1.5 bg-brand text-white hover:bg-brand-hover',
        className
      )}
    >
      {creating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {t('creating')}
        </>
      ) : (
        <>
          {showIcon && <Sparkles className="h-4 w-4" />}
          {label || t('useTemplate')}
        </>
      )}
    </Button>
  );
}
