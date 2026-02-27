import './Heading.module.css'
import styles from './Heading.module.css'
export function Heading(){
    const classes = `${styles.fundo} ${styles.cor}`
    return (
        
        <div>
            <h1 className={classes}> Olá mundo </h1>
        </div>
      
    )
}
