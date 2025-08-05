"use client"
import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import styles from "./Footer.module.css"

function Footer() {
    const contactUs = [
        {
            title: 'E-mail',
            content: 'contactus@triratnaschool.sch.id'
        },
        {
            title: 'WhatsApp',
            content: '+62 878 8043 1982'
        },
        {
            title: 'Customer Service',
            content: '+62 21 6385 4385'
        }
    ]

    return (
        <Flex className={styles.container} justify="space-between">
            <div>
                <img src="/landing-page-logo-sideway.png" alt="" />
            </div>

            <Flex gap="6rem" className={styles.widthHalf}>
                <Flex className={styles.widthHalf}>
                    <Flex vertical gap="1rem">
                        <Flex gap="0.5rem" align="center">
                            <div>
                                <img className={styles.pinIcon} src="/pin.png" />
                            </div>
                            <Paragraph className={styles.paragraph} style={{ fontSize: '1.1rem', marginBottom: '0' }}>ALAMAT: </Paragraph>
                        </Flex>

                        <Paragraph className={styles.paragraph}>Jl. Talib I No.35-37, Tamansari, Jakarta Barat, 11140 - Indonesia</Paragraph>
                    </Flex>
                </Flex>

                <Flex className={styles.widthHalf} vertical>
                    <Paragraph className={styles.paragraph} style={{ fontSize: '1.1rem' }}>HUBUNGI KAMI</Paragraph>

                    <Flex vertical>
                    {
                        contactUs.map(c => (
                            <div key={c.title} style={{ marginBottom: '1rem' }}>
                                <p className={styles.paragraph}>{ c.title }</p>
                                <p className={styles.paragraph}>{ c.content }</p>
                            </div>
                        ))
                    }
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    )
}

export default Footer
