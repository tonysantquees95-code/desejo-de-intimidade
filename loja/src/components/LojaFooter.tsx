import React from "react";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { InstalarApp } from "./InstalarApp";
import styles from "./LojaFooter.module.css";

const INSTAGRAM_HANDLE = "desejodeintimidade";
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
const payments = ["Pix", "Visa", "Mastercard", "Elo"];

/** Rodapé público completo, reutilizado na home, categorias e produtos. */
export const LojaFooter = ({ whatsappUrl }: { whatsappUrl?: string }) => (
  <footer id="contato" className={styles.footer}>
    <div className={styles.footerInner}>
      <div className={styles.footerCol}>
        <span className={styles.logoText}>
          Desejo <em>de</em> Intimidade
        </span>
        <p className={styles.footerText}>
          Sex shop online com elegância, respeito e discrição. Venda exclusiva
          para maiores de 18 anos.
        </p>
      </div>

      <div className={styles.footerCol}>
        <h2 className={styles.footerTitle}>Redes sociais</h2>
        <div className={styles.socials}>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @desejodeintimidade"
            className={styles.instaPill}
          >
            <Instagram size={20} /> @{INSTAGRAM_HANDLE}
          </a>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          ) : null}
        </div>
      </div>

      <div className={styles.footerCol}>
        <h2 className={styles.footerTitle}>Formas de pagamento</h2>
        <div className={styles.payments}>
          {payments.map((p) => (
            <span key={p} className={styles.payChip}>
              {p}
            </span>
          ))}
        </div>
        <p className={styles.footerText}>
          Pagamentos processados com segurança pela InfinitePay.
        </p>
      </div>

      <div className={styles.footerCol}>
        <h2 className={styles.footerTitle}>Fale conosco</h2>
        {whatsappUrl ? (
          <Button asChild size="lg" className={styles.glowBtn}>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Chamar no WhatsApp
            </a>
          </Button>
        ) : null}
        <InstalarApp />
      </div>
    </div>
    <div className={styles.copy}>
      © {new Date().getFullYear()} Desejo de Intimidade. Todos os direitos
      reservados.{" "}
      <Link to="/trocas" className={styles.adminLink}>
        Trocas e devoluções
      </Link>{" "}
      <Link to="/privacidade" className={styles.adminLink}>
        Privacidade
      </Link>{" "}
      <Link to="/login" className={styles.adminLink}>
        Área da loja
      </Link>
    </div>
  </footer>
);
