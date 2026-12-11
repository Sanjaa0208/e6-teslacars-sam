/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import ProductHero from "@/components/ProductHero";
import SpecTable from "@/components/SpecTable";
import Stats from "@/components/Stats";
import WideBanner from "@/components/WideBanner";
import FadeReplay from "@/components/styleguide/MotionDemo";
import StyleguideShell, { type TocItem } from "@/components/styleguide/StyleguideShell";
import TypeSpec from "@/components/styleguide/TypeSpec";
import { products } from "@/data/products";
import {
  brandTokens,
  contrast,
  displaySizes,
  fontSizes,
  layout,
  photoTokens,
  radii,
  semanticTokens,
  spacing,
  type FixedToken,
} from "@/lib/design-tokens";

export const metadata: Metadata = {
  title: "Styleguide — Tesla Cars",
  description: "Tesla Cars-ийн дизайн систем: токен, компонент, хөдөлгөөн.",
  robots: { index: false, follow: true },
};

const toc: TocItem[] = [
  { id: "principles", num: "01", title: "Зарчим" },
  { id: "brand", num: "02", title: "Брэнд" },
  { id: "color", num: "03", title: "Өнгө" },
  { id: "type", num: "04", title: "Үсэг" },
  { id: "space", num: "05", title: "Зай" },
  { id: "shape", num: "06", title: "Хэлбэр" },
  { id: "line", num: "07", title: "Шугам" },
  { id: "overlay", num: "08", title: "Сүүдэр, бүрхүүл" },
  { id: "image", num: "09", title: "Зураг" },
  { id: "components", num: "10", title: "Компонент" },
  { id: "sections", num: "11", title: "Хэсгүүд" },
  { id: "motion", num: "12", title: "Хөдөлгөөн" },
];

const [model3, , cybertruck] = products;
const sampleCard = model3.sections[0].cards![0];
const photo = model3.heroImage;

export default function StyleguidePage() {
  return (
    <StyleguideShell toc={toc}>
      <header className="pt-14 pb-4">
        <h1 className="text-[clamp(36px,5vw,56px)] font-semibold tracking-[-0.01em]">Tesla Cars дизайн систем</h1>
        <p className="mt-4 max-w-[640px] text-[16px] text-muted">
          Сайтын токен, компонент, хөдөлгөөний сан. Өнгө нь <Code>app/globals.css</Code>-ийн токенууд бөгөөд доорх
          компонентууд нь сайт дээр ашиглагдаж буй яг тэр компонентууд. Дээд талын сэлгүүрээр бүх жишээг цайвар эсвэл
          бараан палитраар харна.
        </p>
      </header>

      {/* 01 ---------------------------------------------------------------- */}
      <Section id="principles" num="01" title="Зарчим">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4">
          <Principle title="Цагаан цаас, бараан бэх">
            Дэвсгэр цагаан, бичвэр бараан. Өнгийг зөвхөн гол үйлдэлд (<Code>brand-blue</Code>) хэрэглэнэ.
          </Principle>
          <Principle title="Зураг тэргүүлнэ">
            Машины зураг бүтэн дэлгэцээр. Бичвэр зураг дээр gradient бүрхүүлийн ачаар уншигдана.
          </Principle>
          <Principle title="Нэг үсгийн гэр бүл">
            Системийн sans үсэг. Гарчиг 600, бичвэр 400, бүх мөрийн өндөр 1.6.
          </Principle>
          <Principle title="Тайван хөдөлгөөн">
            0.2–0.5 сек, <Code>ease</Code>. Reduced motion үед бүх хөдөлгөөн зогсоно.
          </Principle>
        </div>
      </Section>

      {/* 02 ---------------------------------------------------------------- */}
      <Section id="brand" num="02" title="Брэнд">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
          <BrandTile className="bg-panel text-ink" caption="Цаасан дээр · ink" />
          <BrandTile className="bg-[#171a20] text-white" caption="Бараан дээр · white" />
          <BrandTile className="bg-brand-blue text-white" caption="Цэнхэр дээр · brand-blue" />
        </div>
        <Note>
          Wordmark нь зураг биш бичвэр: <Code>font-bold text-[15px] tracking-[0.32em]</Code>, өнгийг эцгээс авна.
          Header болон footer-т ашиглана. Header-ийн өндөр 64px.
        </Note>
      </Section>

      {/* 03 ---------------------------------------------------------------- */}
      <Section id="color" num="03" title="Өнгө">
        <Sub title="Семантик токен" code="globals.css · @theme static" />
        <div data-theme="light">
        <Panel>
          {semanticTokens.map((t) => (
            <Swatch key={t.token} token={t.token} value={t.light} ratio={contrast(t.light, "#ffffff")} use={t.use} />
          ))}
        </Panel>
        </div>

        <Sub title="Бараан палитр" code="[data-theme='dark']" />
        <div data-theme="dark">
          <Panel>
            {semanticTokens.map((t) => (
              <Swatch key={t.token} token={t.token} value={t.dark} ratio={contrast(t.dark, "#0b0b0c")} use={t.use} />
            ))}
          </Panel>
        </div>

        <Sub title="Брэнд" code="бүх горимд ижил" />
        <Panel>
          {brandTokens.map((t) => (
            <FixedSwatch key={t.token} t={t} />
          ))}
        </Panel>

        <Sub title="Зураг дээрх бичвэр" code="хар бүрхүүл дээр хэмжсэн" />
        <div className="rounded-xl bg-[#111] p-5">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4 text-white">
            {photoTokens.map((t) => (
              <div key={t.token}>
                <p className="text-[22px] font-semibold" style={{ color: t.value }}>
                  Model 3
                </p>
                <p className="font-mono text-[11px] font-semibold">--color-{t.token}</p>
                <p className="font-mono text-[11px] text-[#a3a3a8]">
                  {t.value} · {contrast(t.value, t.against!)}
                </p>
                <p className="text-[12px] text-[#a3a3a8]">{t.use}</p>
              </div>
            ))}
          </div>
        </div>

        <Sub title="Семантик токен горим бүрээр" />
        <p className="mb-5 max-w-[640px] text-[15px] text-muted">
          Компонентууд зөвхөн семантик токен (<Code>bg-surface</Code>, <Code>text-ink</Code>…) хэрэглэнэ.{" "}
          <Code>[data-theme]</Code> wrapper тэдгээрийг өөр палитраар солино.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="text-left">
                <th className="border-b border-line px-3 py-2.5 font-semibold">Токен</th>
                <th className="border-b border-line px-3 py-2.5 font-semibold">Цайвар</th>
                <th data-theme="dark" className="border-b border-line bg-surface px-3 py-2.5 font-semibold text-ink">
                  Бараан
                </th>
                <th className="border-b border-line px-3 py-2.5 font-semibold">Хэрэглээ</th>
              </tr>
            </thead>
            <tbody>
              {semanticTokens.map((t) => (
                <tr key={t.token}>
                  <td className="border-b border-line px-3 py-2.5 font-mono font-semibold">--color-{t.token}</td>
                  <td className="border-b border-line px-3 py-2.5">
                    <Dot color={t.light} />
                  </td>
                  <td data-theme="dark" className="border-b border-line bg-surface px-3 py-2.5 text-ink">
                    <Dot color={t.dark} />
                  </td>
                  <td className="border-b border-line px-3 py-2.5 text-muted">{t.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 04 ---------------------------------------------------------------- */}
      <Section id="type" num="04" title="Үсэг">
        <Sub title="Үсгийн гэр бүл" />
        <div className="rounded-xl border border-line p-6">
          <p className="text-[40px] leading-tight font-semibold">Аа Өө Үү 0123</p>
          <p className="mt-2 text-[15px]">
            <strong>Sans</strong> · <Code>--font-sans</Code>: Segoe UI → system-ui → Roboto → Helvetica → Arial. Гарчиг,
            бичвэр, товч бүгд. Нэмэлт вэб фонт татахгүй.
          </p>
        </div>

        <Sub title="Хэмжээний шатлал" code="px, arbitrary value" />
        <ul>
          {fontSizes.map((f) => (
            <li key={f.size} className="grid grid-cols-[200px_minmax(0,1fr)] items-baseline gap-4 border-b border-line py-3 max-[640px]:grid-cols-1">
              <span className="font-mono text-[12px] text-muted">
                {f.size}
                <br />
                <span className="font-sans">{f.use}</span>
              </span>
              <span className="truncate" style={{ fontSize: f.size }}>
                Цахилгаан машин, ирээдүйн зам
              </span>
            </li>
          ))}
        </ul>

        <Sub title="Display · уян хатан" code="clamp()" />
        <ul>
          {displaySizes.map((f) => (
            <li key={f.size} className="border-b border-line py-4">
              <p className="font-mono text-[12px] text-muted">
                {f.size} · <span className="font-sans">{f.use}</span>
              </p>
              <p className="font-semibold tracking-[-0.01em]" style={{ fontSize: f.size }}>
                Cybertruck
              </p>
            </li>
          ))}
        </ul>

        <Sub title="Мөрийн өндөр ба зай" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <Spec name="leading-[1.6]" value="1.6">
            Бүх бичвэр body-оос 1.6-г өвлөнө. Гарчгууд ч мөн адил.
          </Spec>
          <Spec name="tracking-[0.32em]" value=".32em">
            <span className="font-bold tracking-[0.32em]">T E S L A</span> wordmark
          </Spec>
          <Spec name="tracking-[-0.01em]" value="-.01em">
            <span className="font-semibold tracking-[-0.01em]">Model Y</span> hero h1
          </Spec>
          <Spec name="font-weight" value="400 · 500 · 600 · 700">
            Бичвэр · цэс · гарчиг, товч · wordmark, tile
          </Spec>
        </div>

        <Sub title="Бичвэрийн хэв маяг" code="хөтчөөс хэмжсэн" />
        <TypeSpec label="Hero h1">
          <p className="text-[clamp(36px,6vw,64px)] font-semibold tracking-[-0.01em]">Model 3</p>
        </TypeSpec>
        <TypeSpec label="Section h2">
          <p className="text-[clamp(28px,4vw,40px)] font-semibold">Уран хийцтэй гадна төрх</p>
        </TypeSpec>
        <TypeSpec label="Card h3">
          <p className="text-[18px] font-semibold">Төвлөрсөн дизайн</p>
        </TypeSpec>
        <TypeSpec label="Lead">
          <p className="max-w-[760px] text-[17px] text-muted">
            Гадна талын өнцөг бүрийг гоо зүй, аэродинамикийн үүднээс нарийн тооцоолон бүтээсэн.
          </p>
        </TypeSpec>
        <TypeSpec label="Card p">
          <p className="text-[15px] text-muted">Tesla машинууд бензин хөдөлгүүрийн оронд цахилгаан мотортой.</p>
        </TypeSpec>
        <TypeSpec label="Stat">
          <p className="text-[30px] font-semibold">363 миль</p>
        </TypeSpec>
        <TypeSpec label="Nav link">
          <p className="text-[14px] font-medium text-muted">Cybertruck</p>
        </TypeSpec>
        <TypeSpec label="Footer">
          <p className="text-[12px] text-muted">Сургалтын төсөл.</p>
        </TypeSpec>
      </Section>

      {/* 05 ---------------------------------------------------------------- */}
      <Section id="space" num="05" title="Зай">
        <Sub title="4px шатлал" code="Tailwind spacing" />
        <ul className="space-y-2">
          {spacing.map((s) => (
            <li key={s} className="flex items-center gap-4">
              <span className="w-14 font-mono text-[12px] text-muted">{s}px</span>
              <span className="h-3 rounded-sm bg-brand-blue" style={{ width: s * 2 }} />
            </li>
          ))}
        </ul>

        <Sub title="Байршил" />
        <ul>
          {layout.map((l) => (
            <li key={l.token} className="grid grid-cols-[220px_120px_minmax(0,1fr)] gap-4 border-b border-line py-3 text-[14px] max-[640px]:grid-cols-1">
              <Code>{l.token}</Code>
              <span className="font-mono text-[13px]">{l.value}</span>
              <span className="text-muted">{l.use}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 06 ---------------------------------------------------------------- */}
      <Section id="shape" num="06" title="Хэлбэр">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-4">
          {radii.map((r) => (
            <div key={r.cls}>
              <div className={`h-24 border border-line bg-panel ${r.cls}`} />
              <p className="mt-2 font-mono text-[12px] font-semibold">{r.cls}</p>
              <p className="font-mono text-[12px] text-muted">{r.value}</p>
              <p className="text-[12px] text-muted">{r.use}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 07 ---------------------------------------------------------------- */}
      <Section id="line" num="07" title="Шугам">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          <LineSample title="Hairline" note="1px line · header, footer, хүснэгт, карт">
            <div className="h-px w-full bg-line" />
          </LineSample>
          <LineSample title="Outline товч" note="1px line · утасны цэсний товч">
            <span className="rounded-md border border-line px-3 py-1.5 text-[14px]">Цэс</span>
          </LineSample>
          <LineSample title="Идэвхтэй цэс" note="Дүүргэлт ink · хүрээгүй">
            <span className="rounded-md bg-ink px-4 py-2 text-[14px] font-medium text-surface">Model 3</span>
          </LineSample>
          <LineSample title="Focus ring" note="2px currentColor, offset 3px · :focus-visible">
            <span className="rounded-md px-3 py-1.5 text-[14px] outline-2 outline-offset-3 outline-ink outline-solid">Focus</span>
          </LineSample>
        </div>
      </Section>

      {/* 08 ---------------------------------------------------------------- */}
      <Section id="overlay" num="08" title="Сүүдэр, бүрхүүл">
        <p className="mb-6 max-w-[640px] text-[15px] text-muted">
          Сайт drop shadow ашигладаггүй. Гүнзгий байдлыг зураг дээрх хар gradient болон тунгалаг header өгнө.
        </p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
          <OverlaySample cls="bg-hero-fade" note="Hero: дээр 55%, дунд тунгалаг, доор 80%" />
          <OverlaySample cls="bg-fade-up" note="Wide banner: доороос 85% → тунгалаг" />
          <OverlaySample cls="bg-fade-up-strong" note="Нүүрний tile: доороос 90% → тунгалаг" />
          <div>
            <div className="relative h-48 overflow-hidden rounded-xl bg-cover bg-center" style={{ backgroundImage: `url('${photo}')` }}>
              <div className="absolute inset-x-0 top-0 flex h-12 items-center border-b border-line bg-surface/88 px-4 text-[13px] font-bold tracking-[0.32em] backdrop-blur-md">
                T E S L A
              </div>
            </div>
            <p className="mt-2 font-mono text-[12px] font-semibold">bg-surface/88 backdrop-blur-md</p>
            <p className="text-[12px] text-muted">Header: 88% дэвсгэр, 12px blur</p>
          </div>
        </div>
      </Section>

      {/* 09 ---------------------------------------------------------------- */}
      <Section id="image" num="09" title="Зураг">
        <p className="mb-6 max-w-[640px] text-[15px] text-muted">
          Дүрс (icon) ашигладаггүй: машины зураг өөрөө гол дүрслэл. Бүх зураг tesla.com-ийн CDN-ээс,{" "}
          <Code>object-cover</Code>-оор, хуудасны доод хэсэгт <Code>loading=&quot;lazy&quot;</Code>.
        </p>
        <div className="grid grid-cols-[2fr_1fr] items-start gap-4 max-[640px]:grid-cols-1">
          <figure>
            <img src={sampleCard.image} alt="" className="aspect-[16/10] w-full rounded-xl bg-placeholder object-cover" />
            <figcaption className="mt-2 font-mono text-[12px] text-muted">aspect-[16/10] · карт</figcaption>
          </figure>
          <figure>
            <img src={cybertruck.tileImage} alt="" className="aspect-[3/4] w-full rounded-xl bg-placeholder object-cover" />
            <figcaption className="mt-2 font-mono text-[12px] text-muted">aspect-[3/4] · нүүрний tile</figcaption>
          </figure>
        </div>
        <Note>
          Hero: <Code>bg-cover bg-center</Code>, өндөр <Code>calc(100vh - 64px)</Code>. Wide banner: өргөн бүтэн,{" "}
          <Code>max-h-[560px]</Code>.
        </Note>
      </Section>

      {/* 10 ---------------------------------------------------------------- */}
      <Section id="components" num="10" title="Компонент">
        <Component name="Button" file="components/Button.tsx" desc="Шинэ табд нээгддэг холбоос-товч. min-w 220px, 11×20 padding, 14px 600, radius 6px. Зураг дээр хэрэглэнэ.">
          <div className="flex flex-wrap gap-3.5 rounded-xl bg-cover bg-center p-8" style={{ backgroundImage: `url('${photo}')` }}>
            <Button href="#components">Захиалах</Button>
            <Button href="#components" variant="ghost">
              Загваруудыг харьцуулах
            </Button>
          </div>
          <Variants
            items={[
              ["variant=\"primary\"", "Гол үйлдэл. brand-blue, цагаан бичвэр."],
              ["variant=\"ghost\"", "Хоёрдогч. ghost дэвсгэр, on-ghost бичвэр."],
            ]}
          />
        </Component>

        <Component name="Nav link" file="components/Navbar.tsx" desc="Header-ийн голд байрлах цэс. 14px 500, radius 6px, өнгө 200ms шилжинэ. 820px-ээс доош «Цэс» товч болж эвхэгдэнэ.">
          <div className="flex flex-wrap gap-1 rounded-xl border border-line p-4">
            <span className="rounded-md px-4 py-2 text-[14px] font-medium text-muted">Энгийн</span>
            <span className="rounded-md bg-hover px-4 py-2 text-[14px] font-medium text-ink">Hover</span>
            <span className="rounded-md bg-ink px-4 py-2 text-[14px] font-medium text-surface">Идэвхтэй</span>
          </div>
        </Component>

        <Component name="ProductCard" file="components/ProductCard.tsx" desc="Зураг 16:10, гарчиг 18px, бичвэр 15px muted. bg-panel, 1px хүрээ, radius 12px. Grid: minmax(260px, 1fr).">
          <div className="max-w-[340px]">
            <ProductCard card={sampleCard} />
          </div>
        </Component>

        <Component name="Stats" file="components/Stats.tsx" desc="Hero-ийн гол үзүүлэлт: тоо 30px 600, label 13px on-photo-muted. Зураг дээр хэрэглэнэ.">
          <div className="rounded-xl bg-[#111] p-8 text-white">
            <Stats stats={model3.stats} />
          </div>
        </Component>

        <Component name="SpecTable" file="components/SpecTable.tsx" desc="Техникийн үзүүлэлт: зүүн багана 45% muted, мөр бүр hairline-аар тусгаарлагдана.">
          <SpecTable specs={model3.sections[1].specs!.slice(0, 4)} />
        </Component>

        <Component name="WideBanner" file="components/WideBanner.tsx" desc="Бүтэн өргөнтэй зураг, доод талд bg-fade-up бүрхүүлтэй гарчиг, тайлбар. radius 14px.">
          <WideBanner wide={cybertruck.sections[0].wide!} className="" />
        </Component>

        <Sub title="Бүтцийн компонентууд" />
        <ul>
          {[
            ["components/Navbar.tsx", "Тогтмол header: 88% тунгалаг, blur. Зүүн талд wordmark, голд цэс. Утсан дээр dropdown."],
            ["components/Footer.tsx", "bg-panel, гурван багана: wordmark, машинууд, эх сурвалж. Доор нь зохиогчийн тэмдэглэл."],
            ["components/ProductHero.tsx", "Бүтэн дэлгэцийн зураг, hero-fade, нэр, tagline, Stats, хоёр товч."],
            ["app/layout.tsx", "Navbar, Footer-ийг нэг удаа байрлуулна. main нь pt-nav."],
          ].map(([file, desc]) => (
            <li key={file} className="grid grid-cols-[240px_minmax(0,1fr)] gap-4 border-b border-line py-3 text-[14px] max-[640px]:grid-cols-1">
              <Code>{file}</Code>
              <span className="text-muted">{desc}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11 ---------------------------------------------------------------- */}
      <Section id="sections" num="11" title="Хэсгүүд">
        <p className="mb-6 max-w-[640px] text-[15px] text-muted">
          Бүтээгдэхүүний хуудас бүр <Code>data/products.ts</Code>-ийн өгөгдлөөс нэг загвараар үүснэ: Hero → хэсэг (карт,
          banner, хүснэгт) → эх сурвалж.
        </p>
        <div className="overflow-hidden rounded-xl">
          <ProductHero product={model3} className="min-h-[520px]" />
        </div>
        <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="block rounded-xl border border-line p-4 no-underline hover:bg-hover">
                <p className="text-[15px] font-semibold">{p.name}</p>
                <p className="font-mono text-[12px] text-muted">/products/{p.slug}</p>
                <p className="mt-1 text-[12px] text-muted">Hero · {p.sections.length} хэсэг · эх сурвалж</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 12 ---------------------------------------------------------------- */}
      <Section id="motion" num="12" title="Хөдөлгөөн">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          <div>
            <Sub title="Хуудас нээгдэх" code="animate-fade · 0.45s ease" />
            <FadeReplay />
          </div>
          <div>
            <Sub title="Tile hover" code="scale-105 · 500ms ease" />
            <div className="group relative aspect-[4/3] max-w-[280px] overflow-hidden rounded-xl border border-line">
              <img
                src={cybertruck.tileImage}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 ease-[ease] group-hover:scale-105"
              />
            </div>
            <p className="mt-2 text-[12px] text-muted">Хулганаа зураг дээр аваачаарай.</p>
          </div>
        </div>
        <ul className="mt-8">
          {[
            ["transition-colors duration-200", "Цэс, footer-ийн холбоосын өнгө"],
            ["scroll-smooth", "Хуудас доторх холбоос зөөлөн гүйлгэнэ"],
            ["prefers-reduced-motion", "Хэрэглэгч хүсвэл бүх анимэйшн, transition зогсоно (globals.css)"],
          ].map(([cls, use]) => (
            <li key={cls} className="grid grid-cols-[260px_minmax(0,1fr)] gap-4 border-b border-line py-3 text-[14px] max-[640px]:grid-cols-1">
              <Code>{cls}</Code>
              <span className="text-muted">{use}</span>
            </li>
          ))}
        </ul>
      </Section>
    </StyleguideShell>
  );
}

/* ---------- Page-local helpers ---------- */

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[136px] pt-20">
      <div className="mb-8 flex items-baseline gap-3 border-b border-line pb-4">
        <span className="font-mono text-[12px] text-muted">{num}</span>
        <h2 className="text-[28px] font-semibold tracking-[-0.01em]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Sub({ title, code }: { title: string; code?: string }) {
  return (
    <h3 className="mt-10 mb-4 text-[16px] font-semibold first:mt-0">
      {title}
      {code && (
        <>
          {" · "}
          <span className="font-mono text-[13px] font-semibold">{code}</span>
        </>
      )}
    </h3>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="h-fit w-fit rounded bg-panel px-1 py-0.5 font-mono text-[0.85em]">{children}</code>;
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 max-w-[640px] text-[13px] text-muted">{children}</p>;
}

function Principle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-panel p-5">
      <h3 className="mb-2 text-[15px] font-semibold">{title}</h3>
      <p className="text-[13px] text-muted">{children}</p>
    </div>
  );
}

function BrandTile({ className, caption }: { className: string; caption: string }) {
  return (
    <div className={`flex aspect-[4/3] flex-col items-center justify-center gap-6 rounded-xl ${className}`}>
      <span className="text-[22px] font-bold tracking-[0.32em]">T E S L A</span>
      <span className="font-mono text-[11px] opacity-70">{caption}</span>
    </div>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-4 rounded-xl border border-line bg-surface p-5 text-ink">
      {children}
    </div>
  );
}

function Swatch({ token, value, ratio, use }: { token: string; value: string; ratio: string | null; use: string }) {
  return (
    <div>
      <div className="h-14 rounded-md border border-line" style={{ background: value }} />
      <p className="mt-2 font-mono text-[11px] font-semibold">--color-{token}</p>
      <p className="font-mono text-[11px] text-muted">
        {value}
        {ratio && ` · ${ratio}`}
      </p>
      <p className="text-[12px] text-muted">{use}</p>
    </div>
  );
}

function FixedSwatch({ t }: { t: FixedToken }) {
  return <Swatch token={t.token} value={t.value} ratio={t.against ? contrast(t.value, t.against) : null} use={t.use} />;
}

function Dot({ color }: { color: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono">
      <span className="size-5 rounded-full border border-line" style={{ background: color }} />
      {color}
    </span>
  );
}

function Spec({ name, value, children }: { name: string; value: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line p-5">
      <p className="font-mono text-[12px] font-semibold">{name}</p>
      <p className="mb-3 font-mono text-[12px] text-muted">{value}</p>
      <p className="text-[15px]">{children}</p>
    </div>
  );
}

function LineSample({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line p-5">
      <div className="flex h-14 items-center">{children}</div>
      <p className="mt-3 text-[14px] font-semibold">{title}</p>
      <p className="text-[12px] text-muted">{note}</p>
    </div>
  );
}

function OverlaySample({ cls, note }: { cls: string; note: string }) {
  return (
    <div>
      <div className="relative h-48 overflow-hidden rounded-xl bg-cover bg-center" style={{ backgroundImage: `url('${photo}')` }}>
        <div className={`absolute inset-0 ${cls}`} />
        <p className="absolute bottom-3 left-4 text-[15px] font-semibold text-on-photo">Model 3</p>
      </div>
      <p className="mt-2 font-mono text-[12px] font-semibold">{cls}</p>
      <p className="text-[12px] text-muted">{note}</p>
    </div>
  );
}

function Component({ name, file, desc, children }: { name: string; file: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h3 className="text-[16px] font-semibold">
        {name} · <span className="font-mono text-[13px]">{file}</span>
      </h3>
      <p className="mt-1 mb-4 max-w-[640px] text-[14px] text-muted">{desc}</p>
      {children}
    </div>
  );
}

function Variants({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-4">
      {items.map(([code, desc]) => (
        <li key={code} className="flex gap-3 py-1 text-[13px]">
          <Code>{code}</Code>
          <span className="text-muted">{desc}</span>
        </li>
      ))}
    </ul>
  );
}
