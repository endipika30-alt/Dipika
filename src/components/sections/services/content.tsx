import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/lib/services";
import type { Item } from "../shared/Blocks";

type Content = {
  /** Title and description on Google. */
  meta: [title: string, description: string];
  headline: string;
  lead: string;
  included: { title: string; items: [name: string, text: string][] };
  /** "Is this right for you?", with a big picture. */
  fit: { art: "lens" | "shop" | "laptop" | "phone"; title: string; lead: string; chips: [Item[0], string][]; points: string[] };
  steps: { title: string; items: Item[] };
  about: { title: string; text: ReactNode };
  questions: [question: string, answer: string][];
};

/** The words on each service's own page. The key is the last part of the address. */
export const content: Record<Service["slug"], Content> = {
  "digital-marketing": {
    meta: ["Digital Marketing Services in Delhi | Dipika", "SEO, Social Media Marketing, Google Ads, and Facebook & Instagram Ads for businesses in Delhi, planned around your goal by Dipika, a Digital Marketer."],
    headline: "Digital Marketing Services in Delhi",
    lead: "I help your business get found on Google and noticed on social media, so that the right people can reach you.",
    included: {
      title: "What Digital Marketing Includes",
      items: [
        ["SEO", "I improve your page titles, content, and links so that your website can appear when people search for what you sell."],
        ["Social Media Marketing", "I plan topics, create posts, and keep your Facebook and Instagram pages active and consistent."],
        ["Google Ads", "Your ad appears when someone searches for your product or service. I choose the search words, area, and daily budget with you."],
        ["Facebook & Instagram Ads", "I select people by location, age, and interests, then test the ad text and design to see what works best."],
      ],
    },
    fit: {
      art: "lens",
      title: "Is Digital Marketing Right for You?",
      lead: "It can help almost any business, but it is most useful when one of these sounds familiar.",
      chips: [["search", "Google Search"], ["share", "Social Media"]],
      points: [
        "Customers say they could not find you online.",
        "Your social media pages have been quiet for a long time.",
        "You run ads, but you don’t know which ones bring enquiries.",
        "Most of your work comes from referrals, and you want new customers too.",
      ],
    },
    steps: {
      title: "How Your Marketing Comes Together",
      items: [
        ["search", "Check", "I look at your website, your Google presence, and your social media pages."],
        ["target", "Choose", "We pick the channels that suit your goal and your budget."],
        ["pen", "Create", "I prepare the content, posts, and ads, and share them with you."],
        ["star", "Improve", "We keep what works and change what does not."],
      ],
    },
    about: {
      title: "SEO or Ads: Where Should You Start?",
      text: (
        <>
          <p>Ads and SEO do different jobs. Ads can bring visitors soon after they go live, but the visits stop when the budget stops. SEO takes more time, and the pages you improve can keep bringing visitors without paying for each click.</p>
          <p>If you need enquiries for a new offer, ads are a practical start. If you want steady visits from Google, begin with SEO. Many businesses use a small ad budget while their SEO is still growing.</p>
          <p>Both need a clear website. If yours is slow or confusing, visitors leave before they contact you, so I may suggest <Link href="/services/website-designing">Website Designing</Link> first. You can also see <Link href="/process">how I plan each step of the work</Link>.</p>
        </>
      ),
    },
    questions: [
      ["How long does SEO take to show results?", "It usually takes a few months. The time depends on your website, your competition, and how often new content is added. Nobody can promise a fixed position on Google."],
      ["How much should I spend on ads?", "It depends on your area, your product, and your competition. You can start with a small daily budget, check which ads bring enquiries, and then decide whether to increase it."],
      ["Do I need a website for Digital Marketing?", "You can begin social media work without one. For SEO and most Google Ads, you need a website where visitors can read about your offer and contact you."],
    ],
  },
  "website-development": {
    meta: ["Website Development Services in Delhi | Dipika", "Business websites, online stores, WordPress, and custom websites that work well on phones. Website Development in Delhi by Dipika."],
    headline: "Website Development Services in Delhi",
    lead: "I build responsive, easy-to-use websites that explain your business clearly and make it simple for customers to contact you.",
    included: {
      title: "Websites I Can Build for You",
      items: [
        ["Business Websites", "Pages for your services, your story, and your contact details, so that customers can learn about you at any time."],
        ["E-Commerce", "An online store where customers can see your products, add them to a cart, and place an order."],
        ["WordPress", "A website with a simple dashboard, so that you can change text and photos or add blog posts yourself."],
        ["Custom Websites", "A website built around your own needs when a ready-made theme does not fit your business."],
      ],
    },
    fit: {
      art: "shop",
      title: "Your Business, Open at Any Hour",
      lead: "A website is like a shop that never closes. It is time to build one if any of these are true.",
      chips: [["globe", "Your Own Address"], ["cart", "Online Orders"]],
      points: [
        "Customers often ask for your website, and you don’t have one.",
        "You depend only on Instagram or Facebook to show your work.",
        "You want to sell products online.",
        "Your present website is slow or does not work well on phones.",
      ],
    },
    steps: {
      title: "How Your Website Is Built",
      items: [
        ["talk", "List the Pages", "We decide which pages you need and what each one should do."],
        ["pen", "Approve the Design", "You see how the website will look before it is built."],
        ["tools", "Build and Test", "I build the pages and check them on phones and computers."],
        ["rocket", "Go Live", "Your website opens on your own address, ready to share."],
      ],
    },
    about: {
      title: "What Makes a Website Work for Your Business",
      text: (
        <>
          <p>Many of your visitors will open your website on a phone. That is why the pages need to load quickly, the text should be easy to read, and the call and WhatsApp buttons should be easy to find.</p>
          <p>Google also needs to understand your website. Clear page titles, proper headings, and useful content on each page make a good base for <Link href="/services/digital-marketing">SEO and Digital Marketing</Link> later.</p>
          <p>Development comes after the design is decided. If you don&rsquo;t have a design yet, look at <Link href="/services/website-designing">Website Designing</Link>. I can plan both together, so the finished website matches the design you approved.</p>
        </>
      ),
    },
    questions: [
      ["What do you need from me to start?", "Your business name, logo, contact details, photos, and a short note about what you sell. If you have seen a website you like, share the link too."],
      ["Should I choose WordPress or a custom website?", "WordPress suits you if you want to update pages yourself from a dashboard. A custom website suits you if you need a special design or feature. Tell me your needs and I will suggest one."],
      ["Do I need to buy a domain and hosting?", "Yes, a business website needs a domain name, which is its address, and hosting, which keeps it online. It is best to register both in your own name so that you always own them."],
    ],
  },
  "website-designing": {
    meta: ["Website Designing Services in Delhi | Dipika", "UI/UX design, landing pages, responsive design, and website redesign for businesses in Delhi. Clean, attractive, and easy to use, by Dipika."],
    headline: "Website Designing Services in Delhi",
    lead: "I design attractive layouts that match your brand and help visitors find what they need without any confusion.",
    included: {
      title: "What Website Designing Includes",
      items: [
        ["UI/UX Design", "I plan how each page looks and how a visitor moves from the first screen to your contact button."],
        ["Landing Pages", "One focused page for one offer. It is useful when you run ads and want visitors to take a single action."],
        ["Responsive Design", "Your pages adjust to phones, tablets, and computers, so the text and buttons stay easy to use."],
        ["Website Redesign", "A fresh look for an old website, with clearer content, better spacing, and a layout that works on phones."],
      ],
    },
    fit: {
      art: "laptop",
      title: "A Design That Makes the Next Step Clear",
      lead: "Visitors decide quickly if they want to stay. A new design can help if you notice any of these.",
      chips: [["star", "Your Brand Look"], ["click", "Clear Buttons"]],
      points: [
        "Your website looks older than your business feels.",
        "People visit the website but don’t call or write.",
        "The text is hard to read on a phone.",
        "Your website, posts, and visiting card all look different.",
      ],
    },
    steps: {
      title: "How Your Design Takes Shape",
      items: [
        ["user", "Know the Visitor", "We talk about who visits your website and what they look for."],
        ["map", "Plan the Layout", "I decide the order of the sections and the place of each button."],
        ["pen", "Design the Look", "Colours, fonts, and pictures come together to match your brand."],
        ["check", "Refine", "You share your feedback, and I adjust the design."],
      ],
    },
    about: {
      title: "When Does Your Website Need a New Design?",
      text: (
        <>
          <p>Open your website on your phone and try to contact yourself. If you have to zoom in, scroll for a long time, or search for the phone number, your customers face the same problem.</p>
          <p>A good design is not only about colours. It decides what people read first, which photo builds trust, and where the button should be. I keep the pages open and simple, so that your message stays easy to notice.</p>
          <p>Once you approve the design, it is turned into a working website through <Link href="/services/website-development">Website Development</Link>. If you plan to run ads, I can design the landing page along with your <Link href="/services/digital-marketing">Digital Marketing</Link>.</p>
        </>
      ),
    },
    questions: [
      ["What is the difference between designing and development?", "Designing decides how the website looks and how people use it. Development turns that design into a real website that opens in a browser."],
      ["Can you redesign my existing website?", "Yes. Share the link and tell me what you don’t like about it. I will check what can stay and what should change."],
      ["Will a new design affect my Google ranking?", "It can. When page addresses or content change, the old links should be redirected and the important text should be kept. This needs to be planned before the new website goes live."],
    ],
  },
  "whatsapp-api-solutions": {
    meta: ["WhatsApp API Solutions in Delhi | Dipika", "WhatsApp automation, chatbots, bulk messaging, and automated notifications using the WhatsApp Business API, for businesses in Delhi. By Dipika."],
    headline: "WhatsApp API Solutions in Delhi",
    lead: "I help you reply faster, send updates automatically, and manage customer conversations with the WhatsApp Business API.",
    included: {
      title: "What You Can Do with WhatsApp API",
      items: [
        ["WhatsApp Automation", "Send a welcome message, share your price list, or collect basic details without typing the same reply every time."],
        ["Chatbots", "A chatbot answers common questions, such as timings and location, and passes the chat to a person when needed."],
        ["Bulk Messaging", "Share offers and news with many customers who have agreed to receive messages from you."],
        ["Automated Notifications", "Send order updates, appointment reminders, and payment confirmations at the right time."],
      ],
    },
    fit: {
      art: "phone",
      title: "When Your WhatsApp Gets Too Busy",
      lead: "Your customers already use WhatsApp. The API helps when replying by hand is no longer enough.",
      chips: [["chat", "Auto Replies"], ["clock", "Any Time"]],
      points: [
        "You answer the same questions many times a day.",
        "Messages stay unread after your working hours.",
        "More than one person needs to reply from the same number.",
        "You send order updates or reminders one by one.",
      ],
    },
    steps: {
      title: "How Your WhatsApp Setup Works",
      items: [
        ["talk", "List the Questions", "We note what your customers ask most often."],
        ["pen", "Write the Replies", "I prepare the messages and templates in your tone."],
        ["tools", "Set Up and Test", "The number is connected, and every reply is tested."],
        ["chat", "Start and Adjust", "You begin using it, and we improve the replies over time."],
      ],
    },
    about: {
      title: "WhatsApp Business App or WhatsApp API?",
      text: (
        <>
          <p>The WhatsApp Business app is free and suits a small shop where one or two people answer the chats. The API is for businesses that receive many messages, need a team to reply, or want to connect WhatsApp to a website or another system.</p>
          <p>The API has rules. Customers must agree to receive your messages, and WhatsApp reviews the message templates that you use to start a conversation. Following these rules helps protect your number from being blocked.</p>
          <p>WhatsApp works best when people can find you first. You can connect it to <Link href="/services/digital-marketing">Facebook and Instagram Ads</Link>, or add a chat button through <Link href="/services/website-development">Website Development</Link>.</p>
        </>
      ),
    },
    questions: [
      ["Is the WhatsApp Business API free?", "Not completely. Meta charges for certain types of messages, and the software you use with the API may have its own fee. Rates can change, so check the current ones before you plan your budget."],
      ["Can I send messages to any phone number?", "No. Send messages only to people who have agreed to receive them. If many people block or report you, WhatsApp can limit your number."],
      ["Can a person reply instead of the chatbot?", "Yes. The chatbot can handle simple questions and hand over the chat to you or your team when a customer needs more help."],
    ],
  },
};
