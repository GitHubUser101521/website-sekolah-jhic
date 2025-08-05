"use client"
import { Flex, Typography } from "antd"
const { Paragraph } = Typography
import styles from "./Header.module.css"
import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"

type NavType = {
    name: string,
    href: string
}

function Header() {
    const pathname = usePathname()
    const router = useRouter()
    const navigation = {
        left: [
            {
                name: "Tentang Kami",
                href: "/tentang"
            },
            {
                name: "Profil",
                href: "/profil"
            },
            {
                name: "Kelas",
                href: "/kelas"
            },
            {
                name: "Fasilitas",
                href: "/fasilitas"
            }
        ],
        right: [
            {
                name: "Pendaftaran",
                href: "/pendaftaran"
            },
            {
                name: "Berita",
                href: "/berita"
            },
            {
                name: "Alumni",
                href: "/alumni"
            },
            {
                name: "Karir",
                href: "/karir"
            }
        ]
    }

    useEffect(() => {
        if(pathname === '/') {
            router.push('/tentang')
        }
    }, [])

    function renderNav(arr: NavType[]) {
        return (
            <Flex align="center" justify="space-between" style={{ width: "100%" }}>
            {
                arr.map(a => {
                    const isActive = pathname === a.href && pathname !== '/'
                    return (
                        <Link key={a.name} href={a.href}>
                            <Paragraph className={isActive ? styles.navigationActive : styles.navigationBtn} key={a.name} style={{ marginBottom: '0' }}>{ a.name.toUpperCase() }</Paragraph>
                        </Link>
                    )
                })
            }
            </Flex>
        )
    }

    return (
        <Flex className={styles.container} justify="center" align="center" gap="4rem">
            { renderNav(navigation.left) }
            <img src="/landing-page-logo.png" alt="" className={styles.logo} />
            { renderNav(navigation.right) }
        </Flex>
    )
}

export default Header
