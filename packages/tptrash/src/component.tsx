import type { AppProps } from '@ariadne/sdk';
import { MapIn } from '@ariadne/sdk';

import { SiteOverviewLayer } from './layers/site-overview';
import styles from './styles.module.scss';

const TaipeiTrash: React.FC<AppProps> = ({ onClose }) => {

  return (
    <>
      <div className={styles.root}>
        台北垃圾車
      </div>
      <MapIn>
        <SiteOverviewLayer />
      </MapIn>
    </>
  );
}

export default TaipeiTrash
