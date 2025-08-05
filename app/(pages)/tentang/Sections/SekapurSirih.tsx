import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import global from '@/app/global.module.css'
import styles from '../Tentang.module.css'
import Image from "next/image"

function SekapurSirih() {
    return (
        <Flex className={styles.backgroundSekapur} justify="space-around" align="center">
            <Flex vertical gap="2rem" align="center">
                <Image 
                    src="/bhante-nyanabhadra-tentang.png"
                    alt="Bhante Nyanabhadra"
                    width={366}
                    height={472}
                />

                <Paragraph className={global.paragraphOrange}>BHANTE NYANABHADARA</Paragraph>
            </Flex>

            <Flex className={global.widthHalf} vertical justify="center">
                <Paragraph className={global.paragraphOrange}>SEKAPUR SIRIH</Paragraph>

                <Paragraph className={global.content} style={{ color: "white" }}>
                    Namo Sanghyang Adi Buddhaya,
                    Sekolah Tri Ratna (STR), berdiri sejak 1982 berkat dermawan, <strong>mewujudkan nilai Buddha, Dharma, dan Sangha</strong>. Menawarkan jenjang TK-SMK dengan pengajar profesional, STR berfokus pada akademik dan mindful living.
                    <strong>Kami berpegang pada tiga pilar: Smart, Good, and Mindful</strong>, mengembangkan penguasaan akademik, budi pekerti, dan meditasi terapan. <strong>Tujuannya agar anak tumbuh brilian, kreatif, dan menjadi penerus bangsa yang sukses</strong>.
                    Sesuai pesan mendiang dr. Krishnanda Wijaya Mukti, STR berkomitmen menyediakan pendidikan bermutu tanpa terhalang finansial. Kami siap membimbing generasi muda secara holistik agar menjadi manusia seutuhnya.
                </Paragraph>
            </Flex>
        </Flex>
    )
}

export default SekapurSirih
