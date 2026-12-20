"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiCheck, FiCopy, FiCreditCard, FiFileText, FiShoppingBag } from "react-icons/fi";
import { LuBanknote, LuLandmark } from "react-icons/lu";
import { HandwrittenLabel } from "@/components/ui/HandwrittenLabel";
import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import { inView, rise, stagger } from "@/components/home/reveal";
import styles from "./PaymentMethods.module.css";

const accounts = {
  enrollment: {
    transfer: [
      { bank: "Santander", value: "5579 0701 3248 7862" },
      { bank: "BBVA", value: "4152 3145 1858 8309" },
    ],
    deposit: [
      { bank: "", value: "4217 4700 5699 6313" },
      { bank: "", value: "4152 3145 1858 8309" },
      { bank: "Santander", value: "5579 0701 3248 7862" },
    ],
  },
  tuition: {
    transfer: [
      { bank: "BBVA", value: "4152 3139 2660 4773" },
      { bank: "BBVA", value: "4152 3145 1858 8309" },
    ],
    deposit: [
      { bank: "", value: "4152 3145 1858 8309" },
      { bank: "", value: "4217 4700 5699 6313" },
    ],
  },
} as const;

const billing = [
  { label: "Número de tarjeta", value: "4555 1130 1272 2452" },
  { label: "Número de cuenta", value: "0121644904" },
  { label: "CLABE interbancaria", value: "012700001216449043" },
] as const;

const paypalUrl = "https://paypal.me/cfamexico?country.x=MX&locale.x=es_XC";
type PaymentType = keyof typeof accounts;

function BankName({ name }: { name: "BBVA" | "Santander" }) {
  return (
    <Image
      className={styles.bankLogo}
      src={`/images/payments/${name.toLowerCase()}.svg`}
      alt={name}
      width={name === "BBVA" ? 73 : 121}
      height={22}
    />
  );
}

export function PaymentMethods() {
  const [type, setType] = useState<PaymentType>("enrollment");
  const [copied, setCopied] = useState("");
  const [message, setMessage] = useState("");
  const reduce = useReducedMotion();
  const reveal = reduce ? { initial: false as const } : inView;
  const selected = accounts[type];

  function select(next: PaymentType) {
    setType(next);
    setCopied("");
    setMessage("");
  }

  async function copy(value: string, id: string, label: string) {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ""));
      setCopied(id);
      setMessage(`${label} copiado correctamente.`);
    } catch {
      setCopied("");
      setMessage("No se pudo copiar automáticamente. Selecciona el número para copiarlo.");
    }
  }

  function copyRow(id: string, value: string, label: string) {
    return (
      <div className={styles.numberRow}>
        <span className={styles.number}>{value}</span>
        <button type="button" className={styles.copyButton} onClick={() => copy(value, id, label)} aria-label={`Copiar ${label} ${value}`} title={copied === id ? "Copiado" : "Copiar número"}>
          {copied === id ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        </button>
      </div>
    );
  }

  return (
    <section className={styles.section} id="metodos-de-pago" aria-labelledby="payment-title">
      <motion.header className={styles.header} {...reveal} variants={stagger}>
        <motion.div variants={rise}><HandwrittenLabel>Formas de pago</HandwrittenLabel></motion.div>
        <motion.h2 id="payment-title" variants={rise}>Paga de forma <span className="hero-dreams">sencilla<MarkerUnderline className="hero-marker" /></span></motion.h2>
        <motion.p variants={rise}>Selecciona el concepto de tu pago y elige el método que más te convenga.</motion.p>
      </motion.header>
      <div className={styles.content}>
        <div className={styles.switcher} role="group" aria-label="Concepto de pago">
          <button type="button" aria-pressed={type === "enrollment"} onClick={() => select("enrollment")}><FiFileText aria-hidden="true" /> Inscripciones</button>
          <button type="button" aria-pressed={type === "tuition"} onClick={() => select("tuition")}><FiCreditCard aria-hidden="true" /> Colegiaturas</button>
        </div>
        <motion.div key={type} className={styles.cards} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }} aria-label={type === "enrollment" ? "Métodos para inscripciones" : "Métodos para colegiaturas"}>
          <article className={styles.card}>
            <div className={styles.cardHeading}><span className={styles.icon}><LuLandmark aria-hidden="true" /></span><h3>Transferencia bancaria</h3></div>
            <p className={styles.cardDescription}>Número de tarjeta</p>
            <div className={styles.accountList}>
              {selected.transfer.map(({ bank, value }, index) => (
                <div className={styles.account} key={value}>
                  {(index === 0 || bank !== selected.transfer[index - 1].bank) && <BankName name={bank} />}
                  {copyRow(`transfer-${index}`, value, `tarjeta ${bank}`)}
                </div>
              ))}
            </div>
          </article>
          <article className={styles.card}>
            <div className={styles.cardHeading}><span className={styles.icon}><FiFileText aria-hidden="true" /></span><h3>Facturación</h3></div>
            <BankName name="BBVA" />
            <div className={styles.accountList}>
              {billing.map(({ label, value }) => (
                <div className={styles.account} key={label}>
                  <span className={styles.accountLabel}>{label}</span>
                  {copyRow(`billing-${label}`, value, label)}
                </div>
              ))}
            </div>
          </article>
          <article className={styles.card}>
            <div className={styles.cardHeading}><span className={styles.icon}><FiShoppingBag aria-hidden="true" /></span><h3>Depósitos en OXXO</h3></div>
            <Image className={styles.oxxo} src="/images/payments/oxxo.svg" alt="OXXO" width={74} height={46} />
            <p className={styles.cardDescription}>Número de tarjeta</p>
            <div className={styles.accountList}>
              {selected.deposit.map(({ bank, value }, index) => (
                <div className={styles.account} key={value}>
                  {bank && <BankName name={bank} />}
                  {copyRow(`deposit-${index}`, value, `tarjeta ${bank || "para depósito"}`)}
                </div>
              ))}
            </div>
          </article>
          <article className={`${styles.card} ${styles.paypal}`}>
            <div className={styles.paypalBrand}><Image src="/images/payments/paypal.svg" alt="PayPal" width={104} height={66} /><div><h3>Pago por PayPal</h3><p>Realiza tu pago en línea.</p></div></div>
            <a className="hero-cta hero-cta-primary btn-soft" href={paypalUrl} target="_blank" rel="noopener noreferrer">Ir a PayPal <FiArrowUpRight className="hero-icon" aria-hidden="true" /></a>
          </article>
        </motion.div>
        <p className={styles.feedback} role="status">{message}</p>
        <motion.div className={styles.installments} {...reveal} variants={rise}>
          <div className={styles.installmentCopy}>
            <span className={styles.installmentIcon}><FiCreditCard aria-hidden="true" /></span>
            <h3>Paga a <span>3 meses sin intereses</span></h3>
            <p>Con tarjetas de crédito participantes. También puedes pagar en una sola exhibición con tarjeta de débito o crédito.</p>
            <div className={styles.providers} aria-label="Procesadores de pago">
              <span className={styles.openpay}>Open<span>pay</span><small>by BBVA</small></span>
              <span className={styles.clip}>clip</span>
              <Image src="/images/payments/visa.svg" alt="Visa" width={57} height={36} />
              <Image src="/images/payments/master.svg" alt="Mastercard" width={57} height={36} />
            </div>
          </div>
          <div className={styles.storePanel}>
            <span className={styles.storeIcon}><LuBanknote aria-hidden="true" /></span>
            <h3>Pago en establecimientos</h3>
            <p>Consulta las opciones de pago en efectivo con control escolar.</p>
            <div className={styles.stores}>
              <span className={styles.pharmacy}>Farmacias del <strong>Ahorro</strong></span>
              <span className={styles.walmart}>Walmart <b aria-hidden="true">✳</b></span>
            </div>
            <a href="mailto:controlescolar@cfamex.com?subject=Consulta%20sobre%20formas%20de%20pago">Consultar opciones <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
