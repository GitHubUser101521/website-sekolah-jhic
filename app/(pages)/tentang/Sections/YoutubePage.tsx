import { Flex, Typography, Button } from "antd"
const { Paragraph, Title } = Typography
import global from '@/app/global.module.css'
import styles from '../Tentang.module.css'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

function YoutubePage() {
    return (
        <Flex vertical align="center" gap="2rem" className={`${global.widthFull} ${styles.container}`}>
            <Flex vertical align="center">
                <Paragraph className={global.paragraphBlue} style={{ marginBottom: 0 }}>SUBSCRIBE KE <span className={global.paragraphOrange}>YOUTUBE</span> CHANNEL KAMI</Paragraph>
                <Paragraph className={global.paragraphBlue} style={{ letterSpacing: '0.2rem' }}>@sekolahtriratna</Paragraph>
            </Flex>

            <Swiper
                modules={[Navigation]}
                slidesPerView={5}
                navigation={{
                    prevEl: '.button-prev',
                    nextEl: '.button-next',
                }}
                loop
                className={styles.swiperWrapper}
            >
            {
                [1, 2, 3, 4, 5, 6].map(arr => (
                    <SwiperSlide className="swiper-slide" key={arr}>
                        <div className="w-full h-20 bg-[#ff883f]"></div>
                        <Title level={4}>Judul Video { arr }</Title>
                        <Paragraph>Deskripsi video</Paragraph>
                    </SwiperSlide>
                ))
            }
            </Swiper>

            <Flex justify="space-between" className={styles.swiperNavigation}>
                <Button className="button-prev">Prev</Button>
                <Button className="button-next">Next</Button>
            </Flex>
        </Flex>
    )
}

export default YoutubePage
