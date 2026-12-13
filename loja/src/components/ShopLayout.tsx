import React from "react";
import { Helmet } from "react-helmet";
import { SiteHeader } from "./SiteHeader";
import { SITE_URL } from "../helpers/siteUrl";
import styles from "./ShopLayout.module.css";

export const ShopLayout = ({
  title,
  subtitle,
  wide,
  indexable = false,
  description,
  canonicalPath,
  children,
}: {
  title: string;
  subtitle?: string;
  wide?: boolean;
  indexable?: boolean;
  description?: string;
  canonicalPath?: string;
  children: React.ReactNode;
}) => (
  <div className={styles.page}>
    <Helmet>
      <title>{title} | Desejo de Intimidade</title>
      <meta name="robots" content={indexable ? "index,follow" : "noindex"} />
      {description ? <meta name="description" content={description} /> : null}
      {indexable && canonicalPath ? (
        <link rel="canonical" href={`${SITE_URL}${canonicalPath}`} />
      ) : null}
    </Helmet>
    <SiteHeader />
    <main className={`${styles.main} ${wide ? styles.wide : ""}`}>
      <h1 className={styles.title}>{title}</h1>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      {children}
    </main>
  </div>
);
