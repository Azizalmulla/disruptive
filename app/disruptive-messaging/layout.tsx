import Image from "next/image"
import type { ReactNode } from "react"
import { FooterSection } from "@/components/sections/footer-section"
import styles from "./legal.module.css"

export default function MessagingLegalLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className={styles.skip} href="#legal-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" aria-label="Disruptive Technologies home">
            <Image src="/brand/logo-header.svg" alt="disruptive technologies" width={940} height={271} className="logo-sage h-10 w-auto md:h-12" priority />
          </a>
          <a className={styles.home} href="/">Back to company website <span aria-hidden>↗</span></a>
        </div>
      </header>
      <main id="legal-content" className={styles.main}>
        <div className={styles.masthead}>
          <p className={styles.eyebrow}>Disruptive Messaging <span aria-hidden>/</span> Legal</p>
          <p className={styles.intro}>Disruptive Technologies <span aria-hidden>·</span> Kuwait</p>
          <nav className={styles.navigation} aria-label="Disruptive Messaging policies">
            <div>
              <a href="/disruptive-messaging/privacy">Privacy policy</a>
              <a href="/disruptive-messaging/data-deletion">Data deletion</a>
            </div>
            <div>
              <a href="#en" lang="en">English ↓</a>
              <a href="#ar" lang="ar" dir="rtl">العربية ↓</a>
            </div>
          </nav>
        </div>
        {children}
      </main>
      <FooterSection homeNavigation />
    </>
  )
}
