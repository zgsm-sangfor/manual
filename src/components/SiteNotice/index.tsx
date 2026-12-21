import React from 'react';
import clsx from 'clsx';
import {SITE_NOTICE} from '@site/site-notice.config';

type SiteNoticeVariant = 'banner' | 'document';

type SiteNoticeProps = {
  variant: SiteNoticeVariant;
};

export default function SiteNotice({variant}: SiteNoticeProps): React.ReactNode {
  if (!SITE_NOTICE.enabled) {
    return null;
  }

  return (
    <div
      className={clsx('site-notice', `site-notice--${variant}`)}
      role={variant === 'document' ? 'note' : undefined}>
      <span className="site-notice__message">{SITE_NOTICE.message}</span>
      <a
        className="site-notice__link"
        href={SITE_NOTICE.linkUrl}
        target="_blank"
        rel="noopener noreferrer">
        {SITE_NOTICE.linkText}
      </a>
    </div>
  );
}
