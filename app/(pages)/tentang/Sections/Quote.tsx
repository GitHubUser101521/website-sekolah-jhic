import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import styles from '../Tentang.module.css'

function Quote() {
    return (
        <Flex vertical gap="1rem" className={styles.container} align="center">
            <Flex gap="2rem">
                <Flex>
                    <div>
                        <img src="/quotation-mark.png" alt='"' />
                    </div>
                </Flex>
                <Flex>
                    <Paragraph style={{ fontSize: '1.25rem', margin: '1rem 0' }}>
                        Kita mendidik anak untuk menjadi dirinya sendiri, bisa menerima perbedaan dan memiliki jiwa pemimpin.
                    </Paragraph>
                </Flex>
                <Flex>
                    <div className="rotate-180">
                        <img src="/quotation-mark.png" alt='"' />
                    </div>
                </Flex>
            </Flex>

            <div className={styles.quoter}>
                <p>-Krishnanda Wijaya Mukti-</p>
            </div>
        </Flex>
    )
}

export default Quote
