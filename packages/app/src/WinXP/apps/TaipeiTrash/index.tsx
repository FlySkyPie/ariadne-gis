import { useCallback, } from 'react';

import { WindowDropDowns } from '../../../components';

import styles from './styles.module.scss';

interface IProps {
  onClose: () => void;
};

const TaipeiTrash: React.FC<IProps> = ({ onClose }) => {
  const onClickOptionItem = useCallback((item: any) => {
    switch (item) {
      case 'Exit':
        break;
      case 'Word Wrap':
        break;
      case 'Time/Date':
        break;
      default:
    }
  }, []);


  return (
    <div className={styles.root}>
      <section className={styles["np__toolbar"]}>
        <WindowDropDowns items={{}} onClickItem={onClickOptionItem} />
      </section>

    </div>
  );
}

export default TaipeiTrash
