import styles from "./style.module.scss";

interface Props {
    src: string;
}

function imgTag({ src }: Props) {
    return (
        <img className={styles.img} src={src} alt="Imagem" />
    )
}

export default imgTag;