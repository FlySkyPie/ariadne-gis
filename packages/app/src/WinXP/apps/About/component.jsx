import React, { } from 'react';

import imageUrl from './Ariadne.webp?url';
import styles from './styles.module.scss';

export default function About() {

  return (
    <div className={styles.root}>
      <div className={styles.imgCover}>
        <a
          target="_blank" rel="noopener noreferrer"
          href='https://wallacelive.wallacecollection.org/eMP/eMuseumPlus?service=ExternalInterface&module=collection&objectId=65355&viewType=detailView'>
          <img src={imageUrl} />
        </a>
      </div>
      <h1 className={styles.title}>Project: Ariadne</h1>
      <div className={styles.content}>
        <p>這是一個 POC (Proof of Concept)，概念很簡單：</p>
        <p>「Windows UX 的 GIS」</p>
        <p>一個「應用程式」可以提供多個圖層並且控制它們。</p>
        <p></p>
      </div>





    </div>
  );
}
