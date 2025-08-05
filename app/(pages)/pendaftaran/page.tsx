import { Flex, Typography, Button } from "antd"
const { Paragraph, Title } = Typography
import global from '@/app/global.module.css'
import styles from './Pendaftaran.module.css'
import Image from "next/image"

export const metadata = {
  title: 'PENDAFTARAN | Sekolah Tri Ratna',
}

function page() {
    return (
        <Flex className={styles.container} justify="center" gap="1rem">
            <Image
                src="/flyer-pendaftaran.avif"
                alt="Flyer pendaftaran"
                width="353"
                height="441"
            />

            <Flex>
                <div className="p-12 space-y-4">
                    <p className={global.paragraphGray}>Penerimaan Siswa Baru Tahun Ajaran 2025-2026 <br />telah dibuka.</p>
                    <p className={global.paragraphGray}>Daftarkan segera!</p>

                    <Button className={styles.registerButton}>
                        REGISTRASI ONLINE
                    </Button>
                </div>
            </Flex>
        </Flex>
    )
}

export default page
