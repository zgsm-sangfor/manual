export interface SiteNoticeConfig {
  enabled: boolean;
  message: string;
  linkText: string;
  linkUrl: string;
}

// 修改公告内容时，只需更新此文件，顶部公告栏与文档底部提示会同步生效。
export const SITE_NOTICE: SiteNoticeConfig = {
  enabled: true,
  message: '当前页面CSC|私有化部署教程已过期，需要私有化部署的企业用户请访问',
  linkText: 'https://costrict.ai/enterprise',
  linkUrl: 'https://costrict.ai/enterprise',
};

export function getSiteNoticeAnnouncementContent(): string {
  const {message, linkText, linkUrl} = SITE_NOTICE;

  return [
    '<div class="site-notice site-notice--banner">',
    `<span class="site-notice__message">${message}</span>`,
    `<a class="site-notice__link" href="${linkUrl}" target="_blank" rel="noopener noreferrer">${linkText}</a>`,
    '</div>',
  ].join('');
}
