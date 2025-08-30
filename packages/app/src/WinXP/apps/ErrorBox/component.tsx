import { useEffect } from 'react';

import type { AppProps } from '../../../interfaces/app-props';
import errorSoundSrc from '../../../assets/sounds/error.wav';

// import errorUrl from './assets/897(32x32).png?url';
import errorUrl from './assets/fxemoji--crossmark.svg?url';
import styles from './styles.module.scss';

function lineBreak(str: string) {
  return str.split('\n').map((s, i) => (
    <p key={i} className={styles["error__message"]}>
      {s}
    </p>
  ));
}

interface IProps extends AppProps {
  onClose: any;
  message?: string
};

const Error: React.FC<IProps> = ({ onClose, message = "Something's wrong!" }) => {
  useEffect(() => {
    try {
      new Audio(errorSoundSrc).play();
    } catch (e) {
      console.log(e);
    }
  }, []);
  return (
    <div className={styles.root}>
      <div className={styles["error__top"]}>
        <img src={errorUrl} alt="error" className={styles["error__img"]} />
        <div className={styles["error__messages"]}>{lineBreak(message)}</div>
      </div>
      <div className={styles["error__bottom"]}>
        <div onClick={onClose} className={styles["error__button"]}>
          <span className={styles["error__confirm"]}>OK</span>
        </div>
      </div>
    </div>
  );
}

export default Error;
