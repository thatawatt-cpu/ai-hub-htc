"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const asset = (name: string) => `/figma-assets/${name}`;

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Solution", href: "#solution" },
  { label: "Contact", href: "#contact" },
];

const trustBadges = [
  "PDPA Compliant.",
  "On-Premise Available.",
  "Enterprise SLA.",
];

const platformCards = [
  {
    icon: "home-solution-private.svg",
    title: "Private GPT สำหรับองค์กร",
    description:
      "AI Assistant ที่ทำงานบนข้อมูลภายในองค์กร 100% ไม่ส่งข้อมูลออกสู่ระบบภายนอก ตามมาตรฐานความปลอดภัยระดับ Enterprise",
  },
  {
    icon: "home-solution-kb.svg",
    title: "Knowledge Base + Tools",
    description:
      "เชื่อมต่อเอกสารองค์กรได้ไม่จำกัด และผสานเครื่องมือภายนอก เพื่อให้ AI ตอบจากข้อมูลจริงขององค์กรได้อย่างแม่นยำ",
  },
  {
    icon: "home-solution-models.svg",
    title: "300+ AI Models",
    description:
      "Multi-Model Gateway เลือกใช้โมเดลได้อิสระทั้ง GPT, Claude, Gemini หรือ Open-source ไม่ผูกขาดกับผู้ให้บริการรายใด",
  },
  {
    icon: "home-solution-security.svg",
    title: "Enterprise Security",
    description:
      "จัดการสิทธิ์ระดับ User / Team พร้อม Audit Log ครบทุกการใช้งาน และกำหนด Policy การเข้าถึงข้อมูลได้ตามนโยบายองค์กร",
  },
];

const features = [
  {
    icon: "home-feature-chat.svg",
    title: "AI Chat ภายในองค์กร",
    description:
      "ใช้งาน AI ภายในองค์กรผ่านหน้าต่างแชตที่คุ้นเคย ปลอดภัย และตั้งค่าสิทธิ์ได้",
    image: "feature-rag.png",
    wide: true,
  },
  {
    icon: "home-feature-document.svg",
    title: "Document Intelligence",
    description:
      "สรุป วิเคราะห์ และค้นหาข้อมูลจากเอกสารภายในองค์กรอย่างรวดเร็ว",
    image: "feature-assistant.png",
  },
  {
    icon: "home-feature-rag.svg",
    title: "RAG Search & Answering",
    description:
      "ดึงคำตอบจาก knowledge base ที่อัปเดตได้เอง พร้อม citation และ context",
    image: "feature-docs.png",
  },
  {
    icon: "home-feature-kb.svg",
    title: "Knowledge Base Management",
    description:
      "จัดการแหล่งข้อมูล เวอร์ชันเอกสาร และสิทธิ์การเข้าถึงในจุดเดียว",
    image: "feature-security.png",
    wide: true,
  },
  {
    icon: "home-feature-assistant.svg",
    title: "Custom AI Assistant",
    description:
      "สร้างผู้ช่วยเฉพาะทีม เช่น HR, Support, Sales หรือ Operations ได้ตาม workflow",
    image: "feature-kb.png",
    wide: true,
  },
  {
    icon: "home-feature-gateway.svg",
    title: "Multi-Model AI Gateway",
    description:
      "สลับโมเดลตามประเภทงาน ต้นทุน ความเร็ว และนโยบายความปลอดภัย",
    image: "usecase-dashboard.png",
  },
  {
    icon: "home-feature-security.svg",
    title: "Security & Access Control",
    description:
      "ข้อมูลไม่ออกนอกระบบ รองรับ on-premise, private cloud และ audit trail",
    image: "feature-admin.png",
  },
  {
    icon: "home-feature-admin.svg",
    title: "Admin Dashboard",
    description:
      "ติดตาม usage, cost, users, permissions และ performance ได้จาก dashboard เดียว",
    image: "feature-gateway.png",
    wide: true,
  },
];

const useCaseTabs = [
  {
    label: "HR",
    icon: "users",
    heading: "HR Use Case",
    prompt: "สรุปนโยบายการลาพักร้อนให้พนักงานใหม่เข้าใจง่าย",
    action: "อธิบายขั้นตอน, สิทธิ์การลา, และแนบลิงก์ไปยัง HR Portal อัตโนมัติ",
  },
  {
    label: "Sales",
    icon: "briefcase",
    heading: "Sales Use Case",
    prompt: "ช่วยสรุปข้อมูลลูกค้ารายนี้และเตรียม pitch สำหรับนำเสนอพรุ่งนี้",
    action: "ดึงข้อมูลจาก CRM, สรุป pain point, และสร้าง sales talking points ให้พร้อมใช้",
  },
  {
    label: "Operation",
    icon: "settings",
    heading: "Operation Use Case",
    prompt: "วิเคราะห์สาเหตุที่ SLA งานจัดส่งสัปดาห์นี้ล่าช้าและเสนอวิธีแก้",
    action: "ตรวจข้อมูล workflow, หา bottleneck, และสรุป action plan ให้ทีมปฏิบัติการ",
  },
  {
    label: "Legal",
    icon: "scale",
    heading: "Legal Use Case",
    prompt: "ตรวจสัญญาฉบับนี้ว่ามีเงื่อนไขเสี่ยงหรือข้อกำหนดที่ควรต่อรองไหม",
    action: "ไฮไลต์ clause สำคัญ, อธิบายความเสี่ยง, และเสนอคำถามสำหรับทีมกฎหมาย",
  },
  {
    label: "IT Helpdesk",
    icon: "monitor",
    heading: "IT Helpdesk Use Case",
    prompt: "ช่วยตอบวิธีตั้งค่า VPN สำหรับพนักงานใหม่ตาม policy ล่าสุด",
    action: "ค้นคู่มือ IT ภายใน, สรุปขั้นตอน, และแนบ checklist สำหรับแก้ปัญหาเบื้องต้น",
  },
  {
    label: "Support",
    icon: "headphones",
    heading: "Support Use Case",
    prompt: "สรุป ticket ลูกค้ารายนี้และแนะนำคำตอบที่เหมาะสมตามประวัติการใช้งาน",
    action: "รวมประวัติ ticket, วิเคราะห์ sentiment, และร่าง response ที่ตรง policy",
  },
  {
    label: "Management",
    icon: "chart",
    heading: "Management Use Case",
    prompt: "สรุปภาพรวมยอดใช้งาน AI และต้นทุนของเดือนนี้ให้ผู้บริหารดู",
    action: "ดึง dashboard usage, สรุป insight สำคัญ, และเสนอแนวทาง optimize cost",
  },
];

const modelTypes = [
  {
    icon: "home-model-fast.svg",
    title: "Fast & Economy",
    description: "สำหรับงานตอบคำถามทั่วไป เช่น GPT-4o-mini, Claude 3 Haiku",
  },
  {
    icon: "home-model-reasoning.svg",
    title: "Reasoning & Coding",
    description:
      "สำหรับงานวิเคราะห์และตรรกะซับซ้อน เช่น GPT-4o, Claude 3.5 Sonnet",
  },
  {
    icon: "home-model-local.svg",
    title: "Local / On-Prem Models",
    description: "สำหรับข้อมูลความลับสูงสุด รัน Llama 3 ภายใน Server บริษัท",
  },
  {
    icon: "home-model-specialized.svg",
    title: "Specialized Models",
    description:
      "เชื่อมต่อกับ Custom Model ที่เทรนเฉพาะทางสำหรับธุรกิจคุณ",
  },
];

function LineIcon({
  name,
  className = "size-5",
}: {
  name: string;
  className?: string;
}) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 2,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.4-2.8 8.4-7 10-4.2-1.6-7-5.6-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-5" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="7" ry="3" />
          <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
          <path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case "network":
      return (
        <svg {...common}>
          <path d="M12 4v5" />
          <path d="M6 20v-4" />
          <path d="M18 20v-4" />
          <path d="M12 9l-6 4 6 4 6-4-6-4z" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8 10V8a4 4 0 018 0v2" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <path d="M16 19c0-2.2-1.8-4-4-4H8c-2.2 0-4 1.8-4 4" />
          <circle cx="10" cy="8" r="3" />
          <path d="M20 19c0-1.8-1.2-3.3-3-3.8" />
          <path d="M17 5.2a3 3 0 010 5.6" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5h6v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19 12a7 7 0 00-.1-1l2-1.5-2-3.4-2.4 1a8 8 0 00-1.7-1L14.5 3h-5l-.4 3.1a8 8 0 00-1.7 1l-2.4-1-2 3.4L5.1 11a7 7 0 000 2l-2 1.5 2 3.4 2.4-1a8 8 0 001.7 1l.4 3.1h5l.4-3.1a8 8 0 001.7-1l2.4 1 2-3.4-2.1-1.5a7 7 0 00.1-1z" />
        </svg>
      );
    case "scale":
      return (
        <svg {...common}>
          <path d="M12 3v18" />
          <path d="M5 6h14" />
          <path d="M6 6l-3 7h6L6 6z" />
          <path d="M18 6l-3 7h6l-3-7z" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "headphones":
      return (
        <svg {...common}>
          <path d="M4 13a8 8 0 0116 0" />
          <path d="M4 13v4a2 2 0 002 2h1v-6H6a2 2 0 00-2 2" />
          <path d="M20 13v4a2 2 0 01-2 2h-1v-6h1a2 2 0 012 2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 18l6-6 4 4 6-8" />
          <path d="M14 8h6v6" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.4 5.2L18 10l-4.6 1.8L12 17l-1.4-5.2L6 10l4.6-1.8L12 3z" />
          <path d="M5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
  }
}

function Button({
  children,
  variant = "solid",
  href = "#contact",
}: {
  children: React.ReactNode;
  variant?: "solid" | "glass";
  href?: string;
}) {
  const className =
    variant === "solid"
      ? "bg-brand text-[#222223] shadow-[0_4px_4px_rgba(148,149,151,0.25)] hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(148,149,151,0.28)]"
      : "border border-white/80 bg-white/55 text-[#222223] shadow-[0_4px_8px_rgba(148,149,151,0.25)] hover:bg-white/75";

  return (
    <a
      href={href}
      className={`inline-flex h-11 items-center justify-center rounded-lg px-8 text-[24px] font-bold leading-none transition ${className}`}
    >
      {children}
    </a>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mx-auto flex max-w-[896px] flex-col items-center text-center">
      {eyebrow ? (
        <p className="mb-2 text-[20px] font-semibold uppercase leading-none tracking-[0.14em] text-brand-deep">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-[40px] font-black leading-[0.9] tracking-tight text-[#111112] sm:text-[52px] lg:text-[64px]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[768px] text-pretty text-[22px] font-medium leading-tight text-[#545558] sm:text-[28px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 shadow-[0_4px_8px_rgba(148,149,151,0.25)] backdrop-blur-md">
      <nav className="mx-auto flex h-[65px] max-w-[1216px] items-center justify-between px-5 xl:px-0">
        <Link href="/" className="relative h-14 w-[222px] max-w-[48vw]">
          <Image
            src={asset("logo-nav.png")}
            alt="Hectocornlabs"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>
        <div className="hidden items-center lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-lg px-9 py-1 text-[24px] leading-none text-[#545558] transition hover:bg-slate-100 hover:text-[#111112]"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:block">
          <Button>เริ่มต้นใช้งาน</Button>
        </div>
        <a
          href="#contact"
          className="rounded-lg bg-brand px-4 py-2 text-[20px] font-bold leading-none text-[#222223] shadow-sm lg:hidden"
        >
          Demo
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 opacity-50">
        <Image
          src={asset("hero-background.png")}
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[360px] bg-gradient-to-b from-transparent to-[#f0fffe]" />
      <div className="mx-auto flex min-h-[1030px] max-w-[1216px] flex-col items-center px-5 pb-20 pt-32 text-center">
        <div className="animate-float-in inline-flex max-w-[896px] items-center gap-2 rounded-full border border-brand bg-[rgba(182,255,0,0.15)] px-[25px] py-[9px] text-[22px] font-semibold uppercase leading-none text-brand-deep sm:text-[24px]">
          <span className="grid size-4 place-items-center rounded-full bg-brand text-[11px] text-[#111112]">
            +
          </span>
          AI ระดับ Enterprise สำหรับองค์กรที่ต้องการความปลอดภัยและควบคุมข้อมูลได้เอง
        </div>
        <h1 className="animate-float-in mt-8 max-w-[896px] text-balance text-[46px] font-black leading-[0.86] tracking-tight text-[#111112] [animation-delay:90ms] sm:text-[58px] lg:text-[64px]">
          AI Platform ที่องค์กรไว้วางใจ
          <span className="block bg-gradient-to-r from-brand-deep to-brand-emerald bg-clip-text text-transparent">
            ควบคุมข้อมูลได้ 100%
          </span>
          <span className="block bg-gradient-to-r from-brand-deep to-brand-emerald bg-clip-text text-transparent">
            ไม่รั่วไหลสู่ภายนอก
          </span>
        </h1>
        <p className="animate-float-in mt-6 max-w-[768px] text-balance text-[24px] font-medium leading-none text-[#545558] [animation-delay:160ms] sm:text-[28px]">
          ติดตั้ง Private AI บน Infrastructure ขององค์กรคุณ - ข้อมูลไม่ออกนอกระบบ รองรับ RAG,
          Private GPT, 300+ AI Models พร้อม deployment แบบ Cloud, Hybrid หรือ On-Premise
          ตามนโยบาย IT ขององค์กร
        </p>
        <div className="animate-float-in mt-6 [animation-delay:220ms]">
          <Button>Demo ฟรี ปรึกษาเลย</Button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[18px] leading-none text-[#949597]">
          {trustBadges.map((badge) => (
            <span key={badge} className="inline-flex items-center gap-1.5">
              <span className="grid size-4 place-items-center rounded-full bg-brand text-[#111112]">
                <LineIcon name="check" className="size-3" />
              </span>
              {badge}
            </span>
          ))}
        </div>
        <div className="animate-slow-drift relative mt-10 w-full max-w-[650px]">
          <div className="absolute inset-x-10 bottom-0 h-24 rounded-full bg-brand/20 blur-3xl" />
          <Image
            src={asset("hero-assistant.png")}
            alt="Enterprise AI assistant preview"
            width={780}
            height={392}
            className="relative mx-auto drop-shadow-[0_28px_55px_rgba(15,23,43,0.18)]"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function PlatformSection() {
  return (
    <section id="solution" className="relative overflow-hidden bg-[#f5f5f5] py-24">
      <div className="absolute inset-0 opacity-70">
        <Image
          src={asset("solution-background.png")}
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[58%] to-[#f5f5f5]" />
      <div className="relative mx-auto max-w-[1216px] px-5">
        <SectionHeader
          eyebrow="THE SOLUTION"
          title="HectoSphere แก้ปัญหาอะไรให้องค์กรคุณ?"
          description="แพลตฟอร์ม AI ที่ติดตั้งบนระบบขององค์กร เปลี่ยนคลังความรู้ภายในให้เป็นผู้ช่วยอัจฉริยะ โดยข้อมูลไม่ออกนอกองค์กร"
        />
        <div className="mt-14 grid gap-3 lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-[430px] overflow-hidden rounded-2xl">
            <Image
              src={asset("solution-illustration.png")}
              alt="HectoSphere AI platform connections"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {platformCards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-2xl border border-slate-100/50 bg-[#f8fafc] p-[25px] shadow-[0_4px_8px_rgba(148,149,151,0.25)]"
              >
                <div
                  className={`mb-6 grid size-12 place-items-center rounded-lg text-[18px] font-black leading-none shadow ${
                    index === 0
                      ? "bg-[#ecf8ef] text-[#16a34a]"
                      : index === 1
                        ? "bg-[#e6f4ff] text-[#2563eb]"
                        : index === 2
                          ? "bg-[#fff7e6] text-[#f59e0b]"
                          : "bg-[#ddd4f7] text-[#7c3aed]"
                  }`}
                >
                  <Image
                    src={asset(card.icon)}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6"
                  />
                </div>
                <h3 className="text-[24px] font-bold leading-none text-[#0f172b]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[20px] leading-tight text-[#45556c]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-[1216px] px-5">
        <SectionHeader
          title="Core Features"
          description="ฟีเจอร์หลักสำหรับองค์กรที่ต้องการใช้งาน AI อย่างปลอดภัยและควบคุมได้จริง"
        />
        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => (
            <article
              key={feature.title}
              className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_36px_rgba(148,149,151,0.12)] transition hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(148,149,151,0.18)] ${
                feature.wide ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <div className="grid h-full md:grid-cols-[0.95fr_1.05fr]">
                <div className="relative min-h-[160px] overflow-hidden bg-[#f8fbff]">
                  <Image
                    src={asset(feature.image)}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                  />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <Image
                    src={asset(feature.icon)}
                    alt=""
                    width={24}
                    height={24}
                    className="mb-4 size-6"
                  />
                  <h3 className="text-[24px] font-bold leading-none text-[#0f172b]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[20px] leading-tight text-[#45556c]">
                    {feature.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseSection() {
  const [activeTab, setActiveTab] = useState(useCaseTabs[0]);

  return (
    <section className="relative overflow-hidden bg-[#f5f5f5] py-24">
      <div className="absolute -left-60 top-16 size-[629px] rounded-full bg-slate-200/35 blur-[140px]" />
      <div className="relative mx-auto max-w-[1216px] px-5">
        <SectionHeader
          title="เพิ่มประสิทธิภาพการทำงานในทุกแผนก"
          description="AI ที่เชื่อมต่อกับข้อมูลและ workflow ขององค์กร ทำให้ทุกทีมทำงานเร็วขึ้นโดยไม่ลดทอนความปลอดภัย"
        />
        <div className="mt-14 flex flex-col gap-8 rounded-2xl bg-[#f5f5f5] p-6 shadow-[0_12px_8px_rgba(148,149,151,0.35)] lg:flex-row">
          <div className="grid gap-2 rounded-xl p-2 lg:h-[400px] lg:w-64 lg:grid-cols-1">
            {useCaseTabs.map((tab) => {
              const isActive = tab.label === activeTab.label;

              return (
              <button
                key={tab.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left text-[24px] leading-none text-[#0f172b] transition ${
                  isActive
                    ? "bg-[#b6ff00] font-bold shadow-[0_2px_2px_rgba(148,149,151,0.25)]"
                    : "hover:bg-white/70"
                }`}
              >
                <span className="grid size-5 place-items-center text-[#323335]">
                  <LineIcon name={tab.icon} className="size-5" />
                </span>
                {tab.label}
              </button>
              );
            })}
          </div>
          <div className="flex min-h-[396px] flex-1 flex-col gap-6 rounded-2xl border border-slate-200 bg-[#f8fafc] p-8">
            <div className="grid size-12 place-items-center rounded-xl bg-[#b6ff00] text-[24px] font-black leading-none shadow">
              <LineIcon name={activeTab.icon} className="size-7 text-[#0f172b]" />
            </div>
            <h3 className="text-[36px] font-black leading-[48px] text-[#0f172b]">
              {activeTab.heading}
            </h3>
            <div>
              <p className="mb-2 text-[24px] uppercase leading-none text-[#62748e]">
                User Prompt Example
              </p>
              <div className="rounded-lg border border-slate-200 bg-white p-4 text-[20px] leading-none text-[#1d293d] shadow-sm">
                &quot;{activeTab.prompt}&quot;
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center gap-2">
                <LineIcon name="spark" className="size-4 text-brand-deep" />
                <p className="text-[24px] font-bold uppercase leading-none text-[#0f172b]">
                  AI ACTION
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#1d293d] bg-[#0f172b] p-4 text-[20px] leading-none text-white shadow-sm">
                <span className="text-[24px] font-bold text-[#b6ff00]">
                  HectoSphere:
                </span>
                <span>{activeTab.action}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModelChoiceSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-slate-200 bg-white py-24"
    >
      <div className="absolute right-28 top-10 size-[477px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1216px] gap-10 px-5 lg:grid-cols-[576px_1fr] lg:items-center">
        <div>
          <h2 className="text-balance text-[40px] font-black leading-[0.9] tracking-tight text-[#111112] sm:text-[52px] lg:text-[64px]">
            เลือก AI Model
            <span className="block">ให้เหมาะกับงาน ลดต้นทุน</span>
            <span className="block">ไม่ผูกขาดกับ Provider รายเดียว</span>
          </h2>
          <p className="mt-6 max-w-[576px] text-[20px] leading-tight text-[#45556c]">
            เลือกโมเดลตามประเภทงาน ความเร็ว ต้นทุน และข้อกำหนดด้านข้อมูลขององค์กรได้อย่างยืดหยุ่น
          </p>
          <div className="mt-8 grid gap-6">
            {modelTypes.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="grid size-10 shrink-0 place-items-center rounded bg-brand/30">
                  <Image
                    src={asset(item.icon)}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5"
                  />
                </div>
                <div>
                  <h3 className="text-[24px] font-bold leading-none text-[#0f172b]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[20px] leading-none text-[#45556c]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-[0_22px_58px_rgba(148,149,151,0.18)]">
          <Image
            src={asset("model-choice.png")}
            alt="Team choosing AI models"
            width={630}
            height={496}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section
      id="contact"
      className="relative isolate h-[520px] overflow-hidden bg-[#f5f5f5] px-5 py-24"
    >
      <div className="absolute inset-x-0 bottom-[-37px] top-[37px] -z-10 bg-brand [clip-path:polygon(0_0,100%_9%,100%_100%,0_100%)]" />
      <div className="absolute inset-x-0 bottom-[-37px] top-[37px] -z-10 opacity-30 [background:radial-gradient(circle_at_25%_20%,white,transparent_28%),radial-gradient(circle_at_70%_80%,#5ea500,transparent_22%)] [clip-path:polygon(0_0,100%_9%,100%_100%,0_100%)]" />
      <div className="mx-auto flex max-w-[1024px] flex-col items-center pt-16 text-center">
        <h2 className="text-balance text-[40px] font-black leading-[0.9] tracking-tight text-[#111112] sm:text-[52px] lg:text-[64px]">
          เริ่มสร้าง AI ภายในองค์กรของคุณกับ HectoSphere วันนี้
          <span className="block">ปลอดภัย ควบคุมได้ พร้อมใช้งานจริง</span>
        </h2>
        <p className="mt-6 text-[28px] font-medium leading-none text-[#314158]">
          PDPA Compliant | On-Premise Available | Enterprise SLA
        </p>
        <div className="mt-8">
          <Button variant="glass">นัดปรึกษาผู้เชี่ยวชาญฟรี</Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0f172b] bg-[#020618] py-12 text-white">
      <div className="mx-auto max-w-[1216px] px-5">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="relative h-[60px] w-[222px]">
              <Image
                src={asset("logo-footer.png")}
                alt="Hectocornlabs"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="mt-2 max-w-sm text-[20px] leading-tight text-[#949597]">
              แพลตฟอร์ม AI สำหรับองค์กรจาก Hectocornlabs เปลี่ยนข้อมูลภายในองค์กรให้เป็นผู้ช่วยอัจฉริยะที่ปลอดภัยและควบคุมได้
            </p>
          </div>
          <div>
            <h3 className="text-[24px] font-bold leading-none">Quicklink</h3>
            <div className="mt-4 grid gap-2 text-[24px] leading-none text-[#949597]">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#pricing" className="transition hover:text-white">
                Pricing
              </a>
              <a href="#contact" className="transition hover:text-white">
                Contact
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-[24px] font-bold leading-none">Contact Info</h3>
            <div className="mt-4 grid gap-2 text-[24px] leading-none text-[#949597]">
              <p>contact@hectocornlabs.com</p>
              <p>06-5508-8351</p>
              <p className="leading-tight">
                304 อาคารวานิช เพลซ อารีย์ ห้องเลขที่ S-05 ชั้นที่ 23 ถนนพหลโยธิน แขวงสามเสนใน เขตพญาไท กรุงเทพมหานคร 10400
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-[#1d293d] pt-8 text-[24px] uppercase leading-none text-[#949597]">
          © 2026 Hectocornlabs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Navbar />
      <main>
        <HeroSection />
        <PlatformSection />
        <FeaturesSection />
        <UseCaseSection />
        <ModelChoiceSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
