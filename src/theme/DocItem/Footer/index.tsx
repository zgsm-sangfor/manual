import React from 'react';
import type {WrapperProps} from '@docusaurus/types';
import DocItemFooter from '@theme-original/DocItem/Footer';
import type DocItemFooterType from '@theme/DocItem/Footer';
import SiteNotice from '@site/src/components/SiteNotice';

type Props = WrapperProps<typeof DocItemFooterType>;

export default function DocItemFooterWrapper(props: Props): React.ReactNode {
  return (
    <>
      <SiteNotice variant="document" />
      <DocItemFooter {...props} />
    </>
  );
}
