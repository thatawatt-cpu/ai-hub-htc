import Image from "next/image";
import Link from "next/link";

const asset = (name: string) => `/figma-assets/${name}`;

const navItems = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Solution", href: "/#solution" },
  { label: "Contact", href: "#contact" },
];

const plans = [
  {
    name: "Starter",
    description: "เหมาะสำหรับทีมขนาดเล็ก ทดลองใช้งาน RAG",
    features: [
      "AI Chat Assistant",
      "Single Knowledge Base",
      "User Management (Up to 10)",
      "Cloud Deployment",
      "Standard Support",
    ],
  },
  {
    name: "Business",
    description: "เหมาะสำหรับบริษัทที่ต้องการจัดการหลายแผนก",
    features: [
      "Multi-Agent Knowledge Bases",
      "Team Access & Permissions",
      "Advanced Document Intelligence",
      "Usage Monitoring",
      "Custom AI Agent Creation",
    ],
  },
  {
    name: "Enterprise",
    description: "สำหรับองค์กรที่มีนโยบายความปลอดภัยสูง",
    features: [
      "All Business Features",
      "Cloud / Hybrid / On-Premise",
      "API & Advanced Security Policy",
      "Private / Custom Model",
      "Premium 24/7 SLA Support",
    ],
  },
  {
    name: "On-Premise",
    description: "สำหรับองค์กรที่ต้องรันระบบภายในเท่านั้น",
    features: [
      "Air-gapped Installation",
      "Local AI Model Hosting",
      "Full Ownership of Data",
      "Hardware Sizing Consultation",
      "Dedicated Implementation Team",
    ],
  },
];

const comparisonRows = [
  "การควบคุมและจัดการข้อมูลเต็มรูปแบบ",
  "จัดเก็บข้อมูลภายในองค์กร 100%",
  "มีระบบควบคุมสิทธิ์ Role-based Access",
  "พร้อมรองรับ Private/Hybrid Cloud",
  "ปรับแต่งระบบให้ตรงกับนโยบายภายในองค์กร",
  "เชื่อมต่อ LLM Model ได้หลากหลาย",
  "รองรับโมเดล Private Cloud / On-premise",
  "มีระบบตรวจสอบและ Audit Log",
];

const deploymentOptions = [
  {
    icon: "pricing-cloud.svg",
    title: "Cloud SaaS",
    description:
      "ระบบพร้อมใช้งานทันทีบน Public Cloud ของเรา (AWS/GCP) อัปเดตฟีเจอร์อัตโนมัติ เหมาะสำหรับองค์กรทั่วไป",
  },
  {
    icon: "pricing-hybrid.svg",
    title: "Hybrid Cloud",
    description:
      "รัน Application บน Cloud แต่เก็บเอกสาร Knowledge Base บน Storage ภายในองค์กร",
  },
  {
    icon: "pricing-local.svg",
    title: "Local Network",
    description:
      "ติดตั้งในเครือข่าย VPC หรือ Private Cloud ของคุณ ทราฟฟิกไม่วิ่งออกอินเทอร์เน็ตสาธารณะ",
  },
  {
    icon: "pricing-onprem.svg",
    title: "On-Premise (Air-gapped)",
    description:
      "ติดตั้งบน Server ในองค์กร 100% รวมถึงการรัน Local AI Model เหมาะสำหรับธนาคารและหน่วยงานรัฐ",
  },
];

function Button({
  children,
  href = "#contact",
  variant = "solid",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "glass";
}) {
  const className =
    variant === "solid"
      ? "bg-brand text-[#222223] shadow-[0_4px_4px_rgba(148,149,151,0.25)] hover:-translate-y-0.5"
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

function PriceCard({ plan }: { plan: (typeof plans)[number] }) {
  return (
    <article className="flex min-h-[354px] flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
      <div className="pb-4">
        <h3 className="text-[36px] font-black leading-[48px] text-[#0f172b]">
          {plan.name}
        </h3>
        <p className="text-[18px] leading-none text-[#62748e]">
          {plan.description}
        </p>
      </div>
      <ul className="grid gap-4 pt-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Image
              src={asset("pricing-check.svg")}
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <span className="text-[20px] leading-none text-[#314158]">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function HeroBand() {
  return (
    <section className="relative h-[210px] overflow-hidden bg-[#f5f5f5]">
      <div className="absolute inset-0 opacity-70 [background:linear-gradient(168deg,rgba(176,222,255,0.25)_0%,rgba(192,237,177,0.34)_54%,rgba(207,251,98,0.35)_100%)]" />
      <div className="absolute -left-20 top-20 h-48 w-[150%] rotate-[-8deg] bg-gradient-to-r from-sky-100/40 via-lime-100/45 to-brand/25 blur-2xl" />
    </section>
  );
}

function PackagesSection() {
  return (
    <section className="bg-[#f5f5f5] px-5 py-16">
      <div className="mx-auto flex max-w-[1216px] flex-col items-center">
        <div className="text-center">
          <h1 className="text-[56px] font-black leading-[48px] text-[#0f172b]">
            Packages & Plans
          </h1>
          <p className="mx-auto mt-4 max-w-[760px] text-[28px] font-medium leading-none text-[#45556c]">
            เลือกแผนบริการที่เหมาะสมกับขนาดและนโยบายความปลอดภัยขององค์กรคุณ
            โดยทีมวิศวกรผู้เชี่ยวชาญพร้อมให้คำปรึกษา
          </p>
        </div>
        <div className="mt-16 grid w-full gap-3 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <PriceCard key={plan.name} plan={plan} />
          ))}
        </div>
        <div className="mt-12">
          <Button>ขอใบเสนอราคาตามโปรเจกต์</Button>
        </div>
      </div>
    </section>
  );
}

function ComparisonSection() {
  return (
    <section className="bg-[#f5f5f5] px-5 py-24">
      <div className="mx-auto max-w-[896px]">
        <div className="text-center">
          <h2 className="text-[56px] font-black leading-[48px] text-[#0f172b]">
            ทำไมต้อง HectoSphere ?
          </h2>
          <p className="mt-4 text-[28px] font-medium leading-none text-[#45556c]">
            เปรียบเทียบความแตกต่างระหว่าง HectoSphere กับ AI Chat ทั่วไปในท้องตลาด
          </p>
        </div>
        <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_8px_rgba(148,149,151,0.25)]">
          <div className="grid grid-cols-[1.5fr_0.75fr_0.75fr] border-b border-slate-200 text-[20px] uppercase leading-none">
            <div className="p-6 text-[#62748e]">Features & Security</div>
            <div className="bg-brand/20 p-6 text-center font-bold text-brand-deep">
              HectoSphere
            </div>
            <div className="p-6 text-center text-[#62748e]">AI Chat ทั่วไป</div>
          </div>
          {comparisonRows.map((row) => (
            <div
              key={row}
              className="grid min-h-[69px] grid-cols-[1.5fr_0.75fr_0.75fr] border-b border-slate-100 last:border-b-0"
            >
              <div className="flex items-center px-6 text-[20px] leading-none text-[#314158]">
                {row}
              </div>
              <div className="grid place-items-center bg-brand/20 text-[20px] font-bold text-brand-deep">
                <Image
                  src={asset("pricing-compare-check.svg")}
                  alt="Included"
                  width={20}
                  height={20}
                />
              </div>
              <div className="grid place-items-center text-[20px] text-slate-300">
                <Image
                  src={asset("pricing-compare-x.svg")}
                  alt="Not included"
                  width={20}
                  height={20}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeploymentSection() {
  return (
    <section className="bg-[#f5f5f5] px-5 py-24">
      <div className="mx-auto max-w-[1216px]">
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="text-[56px] font-black leading-[48px] text-[#0f172b]">
            ติดตั้งได้ตามนโยบายขององค์กรของคุณ
          </h2>
          <p className="mt-4 text-[28px] font-medium leading-none text-[#45556c]">
            ยืดหยุ่นสูงสุด ตอบโจทย์ตั้งแต่การใช้งานบน Cloud ไปจนถึงระบบปิด
            สำหรับองค์กรที่ต้องการความเป็นส่วนตัวสูงสุด
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {deploymentOptions.map((option) => (
            <article
              key={option.title}
              className="flex min-h-[252px] flex-col items-center rounded-2xl border border-slate-200 bg-white px-8 py-8 text-center"
            >
              <Image
                src={asset(option.icon)}
                alt=""
                width={40}
                height={40}
                className="size-10"
              />
              <h3 className="mt-4 text-[24px] font-bold leading-none text-[#0f172b]">
                {option.title}
              </h3>
              <p className="mt-4 text-[20px] leading-tight text-[#45556c]">
                {option.description}
              </p>
            </article>
          ))}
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
      <div className="absolute inset-x-0 bottom-[-37px] top-[37px] -z-10 opacity-25 [background:radial-gradient(circle_at_25%_20%,white,transparent_28%),radial-gradient(circle_at_70%_80%,#5ea500,transparent_22%)] [clip-path:polygon(0_0,100%_9%,100%_100%,0_100%)]" />
      <div className="mx-auto flex max-w-[1024px] flex-col items-center pt-16 text-center">
        <h2 className="text-balance text-[40px] font-black leading-[0.9] tracking-tight text-[#111112] sm:text-[52px] lg:text-[64px]">
          เริ่มสร้าง AI ภายในองค์กรของคุณกับ HectoSphere วันนี้
          <span className="block">ปลอดภัย ควบคุมได้ พร้อมใช้งานจริง</span>
        </h2>
        <p className="mt-6 text-[28px] font-medium leading-none text-[#314158]">
          PDPA Compliant. | SOC 2 Ready. | On-Premise Available. | Enterprise SLA.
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
              <Link href="/#features" className="transition hover:text-white">
                Features
              </Link>
              <Link href="/pricing" className="transition hover:text-white">
                Pricing
              </Link>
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

export function PricingPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Navbar />
      <main>
        <HeroBand />
        <PackagesSection />
        <ComparisonSection />
        <DeploymentSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
