import global from '@/app/global.module.css'
import styles from '../Tentang.module.css'


function Hero() {
    return (
        <div>
            <img src="/gedung-img-tentang.png" className={global.widthFull} />
            <div className={styles.heroBorder} />
        </div>
    )
}

export default Hero
