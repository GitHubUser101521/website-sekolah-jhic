"use client"
import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import styles from "./Profil.module.css"
import global from "@/app/global.module.css"

function Content() {
    return (
        <Flex>
            <Flex vertical className={global.widthHalf}>
                <img src="/gedung-img-profile.png" />

                <Flex className={styles.paddingThree}>
                    <Paragraph className={styles.header}>TUJUAN</Paragraph>

                    <ol type="1" className={styles.orderedList}>
                        <li className={global.content}>
                            Mengembangkan potensi <strong>akademik, kecerdasan, dan kecakapan intelektual, emosional, spiritual, dan sosial</strong>.
                        </li>
                        <li className={global.content}>
                            Memanusiakan individu berbudi pekerti luhur yang menghargai persamaan martabat serta mengaktualisasikan <strong>kebijaksanaan dan cinta kasih</strong>.
                        </li>
                        <li className={global.content}>
                            <strong>Mengembangkan kemampuan berpikir dan kecakapan</strong> menyelesaikan masalah sesuai dengan tahap perkembangan siswa.
                        </li>
                        <li className={global.content}>
                            Meningkatkan <strong>kualitas sumber daya manusia, organisasi, dan manajemen sekolah</strong>.
                        </li>
                        <li className={global.content}>
                            Meningkatkan <strong>kualitas dan kuantitas sarana dan prasarana pendidikan</strong>.
                        </li>
                    </ol>
                </Flex>
            </Flex>

            <Flex vertical className={global.widthHalf}>
                <Flex className={styles.paddingThree}>
                    <Paragraph className={styles.header}>VISI</Paragraph>

                    <Paragraph className={global.content}>
                        Menjadi Sekolah Buddhis unggulan yang <strong>inovatif dan adaptif</strong> berbasis pendidikan holistik dan mindfulness.
                    </Paragraph>
                </Flex>

                <Flex className={styles.paddingThree}>
                    <Paragraph className={styles.header}>MISI</Paragraph>

                    <Paragraph className={global.content}>
                        Mewujudkan masyarakat yang <strong>cerdas, mandiri, dan berbudi pekerti luhur</strong> yang mempraktikkan hidup berkesadaran melalui pendidikan berkualitas serta pemberdayaan masyarakat sekolah yang <strong>menguasai ilmu pengetahuan dan teknologi, bermoral, dan sejahtera</strong> berlandaskan keyakinan kepada Sanghyang Adi Buddha/ Tuhan Yang Maha Esa serta persaudaraan yang universal.
                    </Paragraph>
                </Flex>

                <Flex className={styles.paddingThree}>
                    <Paragraph className={styles.header}>NILAI - NILAI</Paragraph>

                    <Paragraph className={global.content}>
                        <strong>Kasih Sayang, Kebenaran, Kebajikan, Kedamaian Tanpa Kekerasan, Kebijaksanaan, Kesadaran.</strong>
                    </Paragraph>
                </Flex>

                <Flex className={styles.paddingThree}>
                    <Paragraph className={styles.header}>MOTTO</Paragraph>

                    <Paragraph className={global.paragraphOrange} style={{ color: '#ff883f' }}>"SMART, GOOD, and MINDFUL"</Paragraph>

                    <Paragraph className={global.content}>
                        Pendidikan di Sekolah Tri Ratna mengutamakan pendalaman <strong>pengetahuan (SMART)</strong>, kemudian pengokohan budi <strong>pekerti (GOOD)</strong> dengan dilandasi oleh <strong>meditasi terapan (MINDFUL)</strong>.
                    </Paragraph>
                </Flex>
            </Flex>
        </Flex>
    )
}

export default Content