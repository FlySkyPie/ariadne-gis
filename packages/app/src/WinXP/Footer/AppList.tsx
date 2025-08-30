import type { AppManifest } from '../../interfaces/app-manifest';

import { appSettings } from '../apps/app-settings';

import styles from './footer.styles.module.scss';

interface IItemsProps {
  onClick: any;
};

export const AppList: React.FC<IItemsProps> = ({ onClick }) => {
  return <>
    {Object.values(appSettings).map((manifest, i) =>
      <Item key={i} manifest={manifest} onClick={onClick} />)}
  </>;
}


interface IItemProps {
  manifest: AppManifest;
  onClick?: any,
};

const Item: React.FC<IItemProps> = ({
  manifest,
  onClick,
}) => {
  function _onClick() {
    onClick(manifest.id);
  }

  return (
    <div
      className={styles["menu__item"]}
      // style={style}
      onClick={_onClick}
    >
      <img
        className={styles["menu__item__img"]}
        src={manifest.icon}
        alt={manifest.name} />
      <div className={styles["menu__item__texts"]}>
        <div className={styles["menu__item__text"]}>{manifest.name}</div>
      </div>
    </div>
  );
};
