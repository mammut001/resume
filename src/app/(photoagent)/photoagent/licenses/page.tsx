import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/components/photoagent/site";
import {
  AppDocPage,
  ExternalLink,
  List,
  Section,
} from "@/components/app-docs";

const UPDATED_DATE = "2026-12-31";

const DESCRIPTION =
  "The open-source models and data in PhotoAgent for iPhone, with their credits and license texts.";

export const metadata: Metadata = {
  title: "PhotoAgent Open-Source Licenses",
  description: DESCRIPTION,
  alternates: {
    canonical: "/photoagent/licenses",
  },
  openGraph: {
    type: "website",
    siteName: "PhotoAgent",
    url: "/photoagent/licenses",
    title: "PhotoAgent Open-Source Licenses",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhotoAgent Open-Source Licenses",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const siglipUrl = "https://huggingface.co/google/siglip2-base-patch16-224";
const sfaceUrl =
  "https://github.com/opencv/opencv_zoo/tree/main/models/face_recognition_sface";
const apacheUrl = "https://www.apache.org/licenses/LICENSE-2.0";
const apacheTextPath = "/photoagent/licenses/apache-2.0.txt";
const geonamesUrl = "https://www.geonames.org";
const ccByUrl = "https://creativecommons.org/licenses/by/4.0/";

// The Apache License 2.0 as published at apache.org, shipped next to this page.
const apacheText = readFileSync(
  path.join(process.cwd(), "public", apacheTextPath),
  "utf8",
);

function LicenseText({ label }: { label: string }) {
  return (
    <pre
      aria-label={label}
      className="max-h-96 overflow-auto rounded-md border border-border/60 bg-muted/40 p-4 text-xs leading-relaxed whitespace-pre-wrap"
    >
      {apacheText}
    </pre>
  );
}

export default function PhotoAgentLicensesPage() {
  return (
    <AppDocPage
      date={UPDATED_DATE}
      dateLabel="Updated"
      zhDateLabel="更新日期"
      title="PhotoAgent Open-Source Licenses"
      intro="PhotoAgent uses the open-source models and data below. This page gives the credit and the license text that each one asks for."
      zhTitle="PhotoAgent 开源许可（中文）"
      zhIntro="PhotoAgent 使用了下列开源模型和数据。本页按各自许可的要求，列出署名和许可文本。"
      zhChildren={
        <>
          <Section title="SigLIP 2（图像和文字模型）">
            <List
              items={[
                <>
                  Google 发布的 SigLIP 2 模型，检查点{" "}
                  <ExternalLink href={siglipUrl}>
                    google/siglip2-base-patch16-224
                  </ExternalLink>
                  ，包括其分词器。“画面理解”使用其中的图像编码器，可选的“精准描述”使用其中的文字编码器和分词器。
                </>,
                <>
                  许可：
                  <ExternalLink href={apacheUrl}>
                    Apache License 2.0
                  </ExternalLink>
                  ，全文见本页下方。
                </>,
                "修改：为在设备上运行，模型被转换为 Core ML 格式，文字编码器的权重被量化为 8 位；应用内的短语向量表也由同一模型计算得到。模型没有重新训练。",
              ]}
            />
          </Section>

          <Section title="SFace（人脸模型）">
            <List
              items={[
                <>
                  OpenCV Zoo 发布的 SFace 模型{" "}
                  <ExternalLink href={sfaceUrl}>
                    face_recognition_sface_2021dec
                  </ExternalLink>
                  ，由 Yaoyao Zhong 贡献。1.3.0
                  之后的版本用它在设备上“按人脸找”照片。
                </>,
                <>
                  许可：
                  <ExternalLink href={apacheUrl}>
                    Apache License 2.0
                  </ExternalLink>
                  ，全文见本页下方。
                </>,
                "修改：为在设备上运行，模型被转换为 Core ML 格式，权重被量化为 8 位。模型没有重新训练。",
              ]}
            />
          </Section>

          <Section title="GeoNames（地名数据）">
            <List
              items={[
                <>
                  照片所在的国家、省或州、城市名称来自{" "}
                  <ExternalLink href={geonamesUrl}>GeoNames</ExternalLink>{" "}
                  的数据，许可为{" "}
                  <ExternalLink href={ccByUrl}>
                    知识共享署名 4.0 国际许可协议（CC BY 4.0）
                  </ExternalLink>
                  。
                </>,
                "修改：只保留人口 15,000 以上的城市，以及中国和加拿大人口 5,000 以上的城镇，并由开发者补充了部分中文名称。",
              ]}
            />
          </Section>

          <Section title="Apple 系统功能">
            <p>
              照片识别标签、Apple Intelligence、语音听写和 Apple
              地图属于 iOS 的系统功能，适用 Apple 的条款，不是开源组件，因此不在此列出。
            </p>
          </Section>

          <Section title="Apache License 2.0 全文">
            <p>
              许可文本以英文原文为准，也可{" "}
              <ExternalLink href={apacheTextPath}>打开纯文本版本</ExternalLink>。
            </p>
            <LicenseText label="Apache License 2.0 全文" />
          </Section>
        </>
      }
    >
      <Section title="SigLIP 2 (image and text models)">
        <List
          items={[
            <>
              {"Google's SigLIP 2 model, checkpoint "}
              <ExternalLink href={siglipUrl}>
                google/siglip2-base-patch16-224
              </ExternalLink>
              {
                ', with its tokenizer. "Image understanding" uses its image encoder, and the optional "Precise descriptions" uses its text encoder and tokenizer.'
              }
            </>,
            <>
              {"License: "}
              <ExternalLink href={apacheUrl}>Apache License 2.0</ExternalLink>
              {". The full text is at the end of this page."}
            </>,
            "Changes: the model is converted to Core ML to run on the device, and the text encoder's weights are quantized to 8 bits. A table of phrase vectors in the app is computed with the same model. The model is not retrained.",
          ]}
        />
      </Section>

      <Section title="SFace (face model)">
        <List
          items={[
            <>
              {"The SFace model from OpenCV Zoo, "}
              <ExternalLink href={sfaceUrl}>
                face_recognition_sface_2021dec
              </ExternalLink>
              {
                ', contributed by Yaoyao Zhong. Versions after 1.3.0 use it for "Find by Face", on the device.'
              }
            </>,
            <>
              {"License: "}
              <ExternalLink href={apacheUrl}>Apache License 2.0</ExternalLink>
              {". The full text is at the end of this page."}
            </>,
            "Changes: the model is converted to Core ML to run on the device, and its weights are quantized to 8 bits. The model is not retrained.",
          ]}
        />
      </Section>

      <Section title="GeoNames (place names)">
        <List
          items={[
            <>
              {
                "The names of the country, province or state, and city for each photo's location come from "
              }
              <ExternalLink href={geonamesUrl}>GeoNames</ExternalLink>
              {" data, licensed under "}
              <ExternalLink href={ccByUrl}>
                Creative Commons Attribution 4.0 International (CC BY 4.0)
              </ExternalLink>
              .
            </>,
            "Changes: only cities of 15,000 people or more, and towns of 5,000 or more in China and Canada, are kept, and the developer added some Chinese names.",
          ]}
        />
      </Section>

      <Section title="Apple frameworks">
        <p>
          Photo labels, Apple Intelligence, dictation and Apple Maps are part of
          iOS and covered by Apple&apos;s terms. They are not open source, so
          they are not listed here.
        </p>
      </Section>

      <Section title="Apache License 2.0">
        <p>
          The full license text follows. It is also available as{" "}
          <ExternalLink href={apacheTextPath}>a plain text file</ExternalLink>.
        </p>
        <LicenseText label="Apache License 2.0 full text" />
      </Section>
    </AppDocPage>
  );
}
