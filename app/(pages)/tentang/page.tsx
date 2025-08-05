"use client"
import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import { YoutubePage, Quote, TentangKami, Hero, SekapurSirih } from './Sections/Sections'

function page() {
    return (
        <Flex vertical gap="4rem">
            <Hero />
            <TentangKami />
            <Quote />
            <SekapurSirih />
            <YoutubePage />
        </Flex>
    )
}

export default page
