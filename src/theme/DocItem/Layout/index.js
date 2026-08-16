import React, {useState} from 'react';
import clsx from 'clsx';
import {useWindowSize} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ContentVisibility from '@theme/ContentVisibility';

import styles from './styles.module.css';

function useDocTOC() {
  const {frontMatter, toc} = useDoc();
  const windowSize = useWindowSize();

  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;

  const mobile = canRender ? <DocItemTOCMobile /> : undefined;

  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;

  return {hidden, mobile, desktop};
}

export default function DocItemLayout({children}) {
  const docTOC = useDocTOC();
  const {metadata} = useDoc();
  const [tocCollapsed, setTocCollapsed] = useState(false);
  const hasDesktopToc = Boolean(docTOC.desktop);

  return (
    <div className="row">
      <div
        className={clsx(
          'col',
          !docTOC.hidden && hasDesktopToc && !tocCollapsed && styles.docItemCol,
        )}>
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article>
            <DocBreadcrumbs />
            <DocVersionBadge />
            {docTOC.mobile}
            <DocItemContent>{children}</DocItemContent>
            <DocItemFooter />
          </article>
          <DocItemPaginator />
        </div>
      </div>
      {hasDesktopToc && !tocCollapsed && (
        <div className="col col--3">
          <button
            type="button"
            className={styles.tocToggle}
            title="收起本页目录"
            aria-label="收起本页目录"
            onClick={() => setTocCollapsed(true)}>
            ›
          </button>
          {docTOC.desktop}
        </div>
      )}
      {hasDesktopToc && tocCollapsed && (
        <button
          type="button"
          className={clsx(styles.tocToggle, styles.tocToggleFixed)}
          title="展开本页目录"
          aria-label="展开本页目录"
          onClick={() => setTocCollapsed(false)}>
          ‹ 目录
        </button>
      )}
    </div>
  );
}
