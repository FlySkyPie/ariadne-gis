import type { AppProps } from '@ariadne/sdk';
import { MapIn } from '@ariadne/sdk';

import { SiteOverviewLayer } from './layers/site-overview';
import { UiProvider } from './components/ui/provider';
import { QueryProvider } from './providers/query';
import styles from './styles.module.scss';

const TaipeiTrash: React.FC<AppProps> = ({ onClose }) => {

  return (

    <>
      <div className={styles.root}>
        台北市垃圾車
      </div>
      <MapIn>
        <QueryProvider>
          <UiProvider>
            <SiteOverviewLayer />
          </UiProvider>
        </QueryProvider>
      </MapIn>
    </>

  );
}

export default TaipeiTrash
