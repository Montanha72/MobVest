import { type ReactNode } from "react"
import { Container } from '@mui/material';
import styles from "./style.module.scss"

interface containerProps {
  children: ReactNode
}

function container( {children} : containerProps) {
    return(
        <Container maxWidth="sm" className={styles.container}
            {children}
        </Container>
    )
}

export default container