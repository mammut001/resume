import type { Metadata } from "next";
import { OG_IMAGE, pageUrl, privacyUrl } from "@/components/photoagent/site";
import {
  AppDocPage,
  List,
  MailLink,
  Question,
  Section,
  TextLink,
} from "@/components/app-docs";
import { RESUME_DATA } from "@/data/resume-data";

const UPDATED = "2027-01-02";

const DESCRIPTION =
  "PhotoAgent support for iPhone and iPad. Find photos by month and location, create albums with limited access, recover deleted photos or restore a purchase. 含中文说明。";

export const metadata: Metadata = {
  title: "PhotoAgent Support",
  description: DESCRIPTION,
  alternates: {
    canonical: "/photoagent/support",
  },
  openGraph: {
    type: "website",
    siteName: "PhotoAgent",
    url: "/photoagent/support",
    title: "PhotoAgent Support",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhotoAgent Support",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function PhotoAgentSupportPage() {
  const email = RESUME_DATA.contact.email;

  return (
    <AppDocPage
      date={UPDATED}
      dateLabel="Updated"
      zhDateLabel="更新日期"
      title="PhotoAgent Support"
      intro={
        <>
          <TextLink href={pageUrl("en")}>PhotoAgent</TextLink> for iPhone and iPad finds photos from a typed or spoken request and helps you delete, save to albums, favorite or hide the ones you confirm, with all photo analysis running on your device.
        </>
      }
      zhTitle="PhotoAgent 支持（中文）"
      zhIntro={
        <>
          <TextLink href={pageUrl("zh")}>PhotoAgent</TextLink> 支持 iPhone 和 iPad，可根据输入或语音请求查找照片，并协助你删除、存入相册、收藏或隐藏经你确认的照片，所有照片分析均在设备本地完成。
        </>
      }
      zhChildren={
        <>
          <Section title="联系方式">
            <p>
              如有问题、反馈或错误报告，请发邮件至 <MailLink email={email} />。
            </p>
          </Section>

          <Section title="常见问题">
            <List
              items={[
                <Question key="upload" q="PhotoAgent 会上传我的照片吗？">
                  不会。照片内容、缩略图和分析结果都保留在你的设备上，绝不会上传。
                </Question>,
                <Question key="undo" q="删除后可以撤销吗？">
                  可以。被删除的照片会移入系统“照片”应用的“最近删除”相簿，在 30
                  天内可以恢复。
                </Question>,
                <Question key="access" q="可以只让 PhotoAgent 搜索我选的照片吗？">
                  可以。授权时只选想搜索的照片即可。要调整范围，在首页的受限访问提示中点“选择照片”。
                  如果想搜索整个图库，再授予完整访问权限。
                </Question>,
                <Question key="albums" id="limited-albums-zh" q="只授权几张照片，能把搜索结果存到苹果「照片」的相册里吗？">
                  可以。选中搜索结果，加入一个新相册，再打开系统「照片」查看。
                  在受限访问下，PhotoAgent 可以更新自己创建的相册，但可能看不到你在其他应用里创建的同名相册。
                  第一次试用时，建议起个新名字，例如“东京旅行精选”，以免建出两个同名相册。{" "}
                  <TextLink href="https://developer.apple.com/cn/videos/play/wwdc2021/10046/">
                    Apple 对受限访问和相册的说明
                  </TextLink>
                </Question>,
                <Question key="free" q="免费版每天只能搜索 5 张照片吗？">
                  搜索、查看和查重不限次数。加入相册、收藏、取消收藏、隐藏和删除共用每天 5 张的额度，
                  只计算实际改动的照片。例如，今天第一次操作把 3 张照片加入相册，还可以改动 2 张。
                  额度按设备当地日期每天重置。
                </Question>,
                <Question key="pending" q="为什么有些照片还没有被匹配到？">
                  本地分析仍在进行中。分析会在应用打开期间继续运行，也会在
                  iPhone 充电时于后台继续进行。
                </Question>,
                <Question key="search" q="按月份和地点找旅行照，为什么有些照片搜不到？">
                  例如，先搜“东京的照片”，再搜“2016 年 3 月在东京拍的照片”。
                  如果少了某张照片，先确认 PhotoAgent 有权读取它，并等本机索引完成。
                  再到系统“照片”里核对拍摄日期和位置。没有位置信息时，可以只搜月份和年份。
                  <TextLink href={pageUrl("zh", "/demo")}>
                    用 8 张样片对照两次搜索结果
                  </TextLink>
                </Question>,
                <Question key="names" q="家里有两只猫，怎么按名字找其中一只的照片？">
                  在 PhotoAgent 的「图库」里长按一张只拍到这只猫的照片，点「这是…」，
                  输入名字（比如「豆豆」），点「保存名字」。如果出现相似照片，只确认拍到豆豆的那几张。
                  以后在 PhotoAgent 里搜「豆豆」，结果只包含你确认过的照片。其他相似照片会单独列出，等你确认。
                  名字保存在这台设备上。你也可以用同样的方法给自己的车或手办起名。
                </Question>,
                <Question key="model" q="如何下载图像模型？">
                  在“设置”中保持“画面理解”开启。如果模型还没有下载，下方会出现“下载模型”按钮，点按即可（约
                  172 MB，来自 Apple
                  的服务器）。使用蜂窝网络或开启了“低数据模式”时，应用会先询问你。
                </Question>,
                <Question key="streets" q="PhotoAgent 会把哪些信息发给 Apple 地图？">
                  “显示街道和地标名称”会从每个约 200 米范围的区域选取一张照片，将其坐标发送给 Apple 地图以查询地址。
                  “搜索你输入的地点”在内置列表找不到地点时只发送地名。两项默认开启，都可以在“设置”中单独关闭。
                  关闭前一项还会删除已保存的地址。照片本身不会发送。
                </Question>,
                <Question key="restore" q="如何恢复购买或管理订阅？">
                  在“设置”的 PhotoAgent Pro 部分点按“恢复购买”，并使用购买时的
                  Apple 账户登录。订阅可以在同一部分点按“管理订阅”，或在
                  iOS“设置”中你的 Apple 账户下的“订阅”里管理或取消。
                </Question>,
              ]}
            />
          </Section>

          <Section title="隐私政策">
            <p>
              请查看{" "}
              <TextLink href={privacyUrl("zh")}>
                PhotoAgent 隐私政策
              </TextLink>{" "}
              了解应用如何在设备本地处理数据。
            </p>
          </Section>
        </>
      }
    >
      <Section title="Contact">
        <p>
          For questions, bug reports or feedback, email{" "}
          <MailLink email={email} />.
        </p>
      </Section>

      <Section title="Frequently Asked Questions">
        <List
          items={[
            <Question key="upload" q="Does PhotoAgent upload my photos?">
              No. Photo content, thumbnails and analysis results stay on your
              device and are never uploaded.
            </Question>,
            <Question key="undo" q="Can I undo a deletion?">
              Yes. Deleted photos move to Recently Deleted in the Photos app,
              where you can recover them for up to 30 days.
            </Question>,
            <Question key="access" q="Can I search only the photos I choose?">
              Yes. Grant limited access and select the photos you want to search.
              To change the selection, tap Choose Photos in the limited access
              banner on the Home screen. Grant full access to search your entire library.
            </Question>,
            <Question key="albums" id="limited-albums" q="Can I create an Apple Photos album with limited photo access?">
              Yes. Select your search results in PhotoAgent, add them to a new
              album, then open Apple Photos to see it. With limited access,
              PhotoAgent can update albums it created. It may not see an album
              you created in another app, even if the name matches. Try a
              unique name like “Tokyo trip picks” to avoid a duplicate album.{" "}
              <TextLink href="https://developer.apple.com/videos/play/wwdc2021/10046/?time=626">
                How Apple handles albums with limited access
              </TextLink>
            </Question>,
            <Question key="free" q="Does the free version limit searches to five photos a day?">
              You can search, view photos and check for duplicates as often as you like.
              Adding to albums, marking or unmarking favorites, hiding and deleting
              share a daily allowance of five photos. Only actual changes count.
              If you start the day by adding three new photos to an album, you can
              still change two more. The allowance resets each day in your local time zone.
            </Question>,
            <Question key="pending" q="Why are some photos not matched yet?">
              On-device analysis is still running. It continues while the app is
              open, and in the background while your iPhone charges.
            </Question>,
            <Question key="search" q="Why are photos missing when I search by month and place?">
              Try “photos in Tokyo” and then “photos in Tokyo in March 2016”.
              If a photo you expect is missing, check that PhotoAgent can access
              it and let on-device indexing finish. Check the date and location
              in Apple Photos. If the photo has no location, try just the month
              and year.{" "}
              <TextLink href={pageUrl("en", "/demo")}>
                Compare both searches with eight sample photos
              </TextLink>
            </Question>,
            <Question key="names" q="I have two cats. How do I find photos of just one by name?">
              In PhotoAgent’s Library, touch and hold a photo of just that cat.
              Choose “This is…”, enter a name like Mochi and tap Save Name.
              If similar photos appear, confirm only the ones that show Mochi.
              When you search for Mochi in PhotoAgent, only confirmed photos
              appear in the results. Other possible matches stay separate for
              you to review. Names stay on this device. You can also name
              things like your car or a figurine.
            </Question>,
            <Question key="model" q="How do I download the image model?">
              In Settings, keep Image understanding on. If the model is not
              downloaded yet, a Download Model button appears under it: tap it
              (about 172 MB, from Apple&apos;s servers). On cellular or with Low
              Data Mode on, the app asks first.
            </Question>,
            <Question
              key="streets"
              q="What does PhotoAgent send to Apple Maps?"
            >
              Show street and landmark names sends the coordinates of one photo
              per area of about 200 meters to look up an address. Search places
              you type sends only the place name when it is missing from the
              built-in lists. Neither sends photos. Both are on by default.
              You can turn them off separately in Settings. Turning off street
              and landmark names also removes saved addresses.
            </Question>,
            <Question
              key="restore"
              q="How do I restore a purchase or manage my subscription?"
            >
              In Settings, under PhotoAgent Pro, tap Restore Purchases while
              signed in with the Apple Account that made the purchase. Manage
              Subscription in the same section, or Subscriptions under your
              Apple Account in iOS Settings, lets you change or cancel it.
            </Question>,
          ]}
        />
      </Section>

      <Section title="Privacy">
        <p>
          Read the{" "}
          <TextLink href="/photoagent/privacy">
            PhotoAgent Privacy Policy
          </TextLink>{" "}
          for details on how PhotoAgent handles data on your device.
        </p>
      </Section>
    </AppDocPage>
  );
}
