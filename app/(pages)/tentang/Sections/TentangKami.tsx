import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import global from '@/app/global.module.css'
import styles from '../Tentang.module.css'
import Image from "next/image"

function TentangKami() {
    return (
        <Flex className={styles.container} gap="6rem">
            <Flex className={global.widthHalf}>
                <Image 
                    src="/img-group-tentang.png"
                    alt="Aktivitas Kelas Sekolah Tri Ratna"
                    width={500}
                    height={538}
                    className={global.widthFull}
                />
            </Flex>

            <Flex vertical gap="1.5rem" className={global.widthHalf}>
                <Flex align="center" gap="1rem">
                    <Paragraph style={{ marginBottom: 0 }} className={global.paragraphBlue}>TENTANG <span className={global.paragraphOrange}>KAMI</span></Paragraph>
                    <div className={styles.orangeStripe} />
                </Flex>

                <Paragraph className={global.content}>
                    Sekolah Tri Ratna, Sekolah Buddhis terakreditasi A di Jakarta Barat dengan motto <strong>"SMART, GOOD, dan MINDFUL"</strong>, berupaya menghadirkan kedamaian dan sukacita melalui Seni Hidup Berkesadaran.
                    <br />
                    <br />
                    Kami fokus pada pengembangan <strong>karakter dan budi pekerti siswa melalui pembelajaran yang menyenangkan</strong>, menstimulasi perkembangan kognitif, afektif, dan psikomotorik. Sebagai "taman bermain dan belajar", <strong>kami menumbuhkembangkan potensi anak, melatih berpikir kritis (HOTS), dan menanamkan nilai cinta kasih, welas asih, empati, dan non-diskriminasi.</strong>
                </Paragraph>
            </Flex>
        </Flex>
    )
}

export default TentangKami
