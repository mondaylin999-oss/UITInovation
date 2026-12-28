import type { Project, Screenshot, TimelineEvent } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

type ProjectCopy = {
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solutionStatement: string;
  award: string;
  achievementTitle: string;
  achievementDetail: string;
  achievementEvent: string;
  achievementDate: string;
  objectives: string[];
  keyFeatures: string[];
  teamNote?: string;
  demoNote: string;
  demoTitle: string;
  timeline: TimelineEvent[];
  screenshots: Screenshot[];
};

const unpublishedRoleMy = "အခန်းကဏ္ဍ မဖော်ပြထားပါ";

const myanmarCopy: Record<string, ProjectCopy> = {
  chainsa: {
    tagline: "မြန်မာနိုင်ငံအတွက် NASA ကမ္ဘာလေ့လာရေး ဒေတာကို ရှင်းလင်းသော လမ်းကြောင်းများအဖြစ် ပြောင်းသည်။",
    shortDescription:
      "မြန်မာတစ်ဝန်း မိုးရေချိန်၊ အပူချိန်၊ မြေဆီအစိုဓာတ်နှင့် ဆက်စပ် NASA လေ့လာချက်များကို လေ့လာနိုင်အောင် ကူညီသော နှစ်ဘာသာ ပလက်ဖောင်း။",
    fullDescription:
      "ChainSa ကို Myanmar EarthLens အဖြစ်လည်း တင်ပြထားပြီး NASA Space Apps Challenge Yangon 2026 မှ အဖွဲ့ပရောဂျက် ဖြစ်သည်။ မြန်မာနိုင်ငံရှိ ပတ်ဝန်းကျင်အခြေအနေများကို လေ့လာနိုင်ရန် NASA ကမ္ဘာလေ့လာရေး ဒေတာကို သုံးသည်။ တိုက်ရိုက်အက်ပ်တွင် ဒေသမြေပုံ၊ လေ့လာချက်ဇယားများနှင့် NASA အချက်အလက်မှ ဖြေသော လက်ထောက် ပါသည်။",
    problemStatement:
      "NASA ရာသီဥတုနှင့် ကမ္ဘာလေ့လာရေး မှတ်တမ်းများသည် တန်ဖိုးရှိသော်လည်း ကျောင်းသား၊ ရပ်ရွာနှင့် ဒေသဆိုင်ရာ ဆုံးဖြတ်သူများအတွက် တိုက်ရိုက် ကြည့်ရှုရန် ခက်ခဲသည်။",
    solutionStatement:
      "ChainSa သည် ထိုမှတ်တမ်းများကို တိုက်ရိုက် အလုပ်ခွင်အဖြစ် ပြောင်းသည်။ မြန်မာမြေပုံကို ဖွင့်၊ NASA POWER လေ့လာချက်များကို ကြည့်၊ လမ်းကြောင်းစစ်ဆေးမှုများကို ဖတ်ပြီး အင်္ဂလိပ် သို့မဟုတ် မြန်မာဖြင့် မေးနိုင်သည်။",
    award: "Best Innovation Award",
    achievementTitle: "Best Innovation Award",
    achievementDetail:
      "Team DUWIN သည် ChainSa အတွက် Best Innovation Award ရရှိခဲ့သည်။ ဒေသဆိုင်ရာ အခမ်းအနားကို မြန်မာအာကာသအေဂျင်စီနှင့်အတူ တင်ပြခဲ့သည်။",
    achievementEvent: "NASA Space Apps Challenge Yangon 2026",
    achievementDate: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
    objectives: [
      "မြန်မာနိုင်ငံအတွက် NASA ကမ္ဘာလေ့လာရေး ဒေတာကို ရှင်းလင်းပြီး လေ့လာနိုင်သော မျက်နှာပြင်ဖြင့် တင်ပြရန်။",
      "နေရာအလိုက် မိုးရေချိန်၊ အပူချိန်၊ မြေဆီအစိုဓာတ်နှင့် ဆက်စပ်အခြေအနေများကို ကြည့်ရှုနိုင်ရန်။",
      "မရရှိသော သို့မဟုတ် မပြည့်စုံသော လေ့လာချက်များကို တီထွင်တန်ဖိုး မဟုတ်ဘဲ ပျောက်ဆုံးဒေတာအဖြစ် ပြရန်။",
      "ပရောဂျက်အတွေ့အကြုံတွင် အင်္ဂလိပ်နှင့် မြန်မာ နှစ်ဘာသာကို ပံ့ပိုးရန်။",
    ],
    keyFeatures: [
      "မြန်မာပြည်နယ်နှင့် တိုင်းဒေသကြီး မြေပုံ၊ မြို့နယ် ရွေးချယ်မှုနှင့်အတူ။",
      "မိုးရေချိန်၊ လေထုအပူချိန်၊ မြေဆီစိုထိုင်းမှု၊ နေရောင်ခြည်နှင့် လေအတွက် NASA POWER လေ့လာချက်များ။",
      "ရွေးထားသော နေရာနှင့် ရက်အပိုင်းအခြားအတွက် ဇယား၊ စာရင်းအင်းနှင့် လေ့လာထားသော လမ်းကြောင်းများ။",
      "NASA အချက်အလက်မှ ဖြေသော စကားပြော။",
      "အင်္ဂလိပ်နှင့် မြန်မာ နှစ်ဘာသာ မျက်နှာပြင်။",
    ],
    teamNote:
      "ဤအမည်များသည် Team DUWIN နှင့် ChainSa အကြောင်း အများပြည်သူ ပို့စ်များတွင် ပေါ်သည်။ အဖွဲ့စာရင်းအပြည့်နှင့် တစ်ဦးချင်း အခန်းကဏ္ဍများကို မဖော်ပြထားပါ။",
    demoNote: "အဖွဲ့က ထုတ်ပြန်သော သရုပ်ပြဗီဒီယို မတွေ့ပါ။ ဤအသံမပါ လမ်းညွှန်ကို တိုက်ရိုက် ChainSa ဝဘ်ဆိုက်မှ မှတ်တမ်းတင်ထားသည်။",
    demoTitle: "ChainSa တိုက်ရိုက် လမ်းညွှန်",
    timeline: [
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "UIT တွင် ပြိုင်ပွဲ စတင်",
        detail:
          "NASA Space Apps Challenge Yangon 2026 သည် မြန်မာအာကာသအေဂျင်စီ၏ ပံ့ပိုးမှုဖြင့် သတင်းအချက်အလက်နည်းပညာ တက္ကသိုလ်တွင် စတင်ခဲ့သည်။",
      },
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "အများပြည်သူ သိုလှောင်ရုံ ဖန်တီး",
        detail: "ChainSa GitHub သိုလှောင်ရုံကို ပြိုင်ပွဲအတွင်း ဖန်တီးခဲ့သည်။",
      },
      {
        date: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
        title: "Best Innovation Award",
        detail: "Team DUWIN က ChainSa သည် ရန်ကုန်ဒေသပွဲတွင် Best Innovation Award ရရှိကြောင်း အများပြည်သူသို့ မျှဝေခဲ့သည်။",
      },
      {
        date: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
        title: "ရန်ကုန် ဆုပေးပွဲ",
        detail: "မြန်မာအာကာသအေဂျင်စီက NASA Space Apps Challenge Yangon 2026 အတွက် ဒေသဆိုင်ရာ ဆုပေးပွဲကို ကျင်းပခဲ့သည်။",
      },
      {
        date: "၂၃ ဒီဇင်ဘာ ၂၀၂၆",
        title: "နောက်ဆုံး အများပြည်သူ ကုဒ်အပ်ဒိတ်",
        detail: "အများပြည်သူ ChainSa သိုလှောင်ရုံတွင် ပြိုင်ပွဲအပြီး နောက်ထပ် ကုဒ်တင်မှု ရှိသည်။",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/chainsa/screens/01-home.png",
        alt: "မြန်မာရှုခင်း ဟီးရိုးနှင့် Explore Live Trends ခလုတ်ပါသော ChainSa ပင်မမျက်နှာပြင်",
        caption: "chainsa.vercel.app မှ တိုက်ရိုက် ပင်မမျက်နှာပြင်။",
      },
      {
        src: "/images/projects/chainsa/screens/03-trends.png",
        alt: "မြန်မာတစ်ဝန်း NASA POWER လေထုအပူချိန်ကို စစ်ဆေးသော ChainSa Significant Trends စာမျက်နှာ",
        caption: "လေ့လာချက် စစ်ဆေးမှု ပြီးနောက် Significant Trends စာမျက်နှာ။",
      },
    ],
  },
  moonbound: {
    tagline: "လသို့ ခရီးအတွက် အငယ်တန်း အာကာသယာဉ်မှူး မစ်ရှင် လေ့ကျင့်ရေး။",
    shortDescription:
      "Team Star Devs ၏ အပြန်အလှန် အငယ်တန်း အာကာသယာဉ်မှူး လေ့ကျင့်ရေး။ လွှတ်တင်မှု၊ လခရီး၊ အခြေစခန်း မစ်ရှင်နှင့် ကမ္ဘာသို့ ပြန်လာမှုကို လမ်းညွှန်သည်။",
    fullDescription:
      "Mission: Moonbound သည် Team Star Devs ၏ အငယ်တန်း အာကာသယာဉ်မှူး မစ်ရှင် လေ့ကျင့်ရေး ဖြစ်ပြီး NASA Space Apps Challenge 2026 ၏ “Build a Junior Astronaut Mission Trainer” အတွက် တည်ဆောက်ခဲ့သည်။ တိုက်ရိုက်ဆိုက်သည် ကမ္ဘာမှ လသို့ ၃D ခရီးဖြင့် စတင်သည်။",
    problemStatement:
      "ငယ်ရွယ်သူများသည် အာကာသခရီးကို ဆုံးဖြတ်ချက် အစဉ်အတိုင်း မဟုတ်ဘဲ အချက်အလက်များအဖြစ်သာ မကြာခဏ တွေ့ရသည်။",
    solutionStatement:
      "တိုက်ရိုက် လေ့ကျင့်ရေးသည် ထိုခရီးကို ကစားနိုင်သော အစဉ်အတိုင်း ပြောင်းသည်။ ကစားသူများသည် ကမ္ဘာမှ လသို့ သွား၊ ဦးတည်ရာ ရွေး၊ အခြေစခန်း ဆုံးဖြတ်ချက်များကို လေ့ကျင့်ပြီး အိမ်ပြန်သည်။",
    award: "NASA Space Apps Challenge 2026",
    achievementTitle: "NASA Space Apps Challenge 2026",
    achievementDetail:
      "တိုက်ရိုက်ပရောဂျက်နှင့် သိုလှောင်ရုံသည် Mission: Moonbound ကို NASA Space Apps Challenge 2026 ဝင်ရောက်မှုအဖြစ် တင်ပြသည်။ ဤအဖွဲ့အတွက် ရန်ကုန် ဒေသဆိုင်ရာ ဆုကို အများပြည်သူ ရင်းမြစ်များတွင် မအတည်ပြုနိုင်ပါ။",
    achievementEvent: "Build a Junior Astronaut Mission Trainer",
    achievementDate: "နိုဝင်ဘာ ၂၀၂၆",
    objectives: [
      "ငယ်ရွယ်သော ကစားသူများ လခရီး၊ အခြေစခန်းနေထိုင်မှုနှင့် ပြန်လာမှုကို ဆက်စပ်ခရီးအဖြစ် တွေ့ကြုံနိုင်ရန်။",
      "ကမ္ဘာ-လ အကွာအဝေးနှင့် NASA နေရောင် လေ့လာချက်များ အပါအဝင် အစစ်အမှန် အာကာသအခြေအနေကို ပညာရေး ပုံစံတူတွင် သုံးရန်။",
      "ပါဝါ၊ အသက်ကယ်စနစ်၊ ပစ္စည်းနှင့် အဖွဲ့လုံခြုံရေး ကဲ့သို့ မစ်ရှင်ရွေးချယ်မှုများကို လေ့ကျင့်နိုင်ရန်။",
    ],
    keyFeatures: [
      "လွှတ်တင်မှု ရေတွက်ခြင်းနှင့် ဦးတည်ရာ ရွေးချယ်မှုပါသော ကမ္ဘာမှ လသို့ ဖွင့်ပွဲခရီး။",
      "ပါဝါ၊ အသက်ကယ်စနစ်၊ ပစ္စည်း၊ ဓာတ်ရောင်ခြည်နှင့် မစ်ရှင်နေ့ တိုင်းတာမှုများပါသော ၃D လအခြေစခန်း ဂိမ်း။",
      "အဖွဲ့အခန်းကဏ္ဍ၊ မစ်ရှင်အလုပ်၊ နေမုန်တိုင်း တုံ့ပြန်မှုနှင့် ပြန်ဝင်ခြင်း၊ ရေပေါ်ဆင်းခြင်းပါသော ပြန်ခရီး။",
      "Cadet နှင့် Commander လမ်းညွှန်၊ NASA အချက်အလက်နှင့် မစ်ရှင်တိုးတက်မှု သိမ်း/ပြန်ဖွင့်ခြင်း။",
    ],
    teamNote: "တိုက်ရိုက်ဆိုက်နှင့် သိုလှောင်ရုံသည် Team Star Devs ကို ဂုဏ်ပြုထားသည်။ ကျောင်းသားအမည်နှင့် အခန်းကဏ္ဍများကို မဖော်ပြထားပါ။",
    demoNote:
      "အဖွဲ့က ထုတ်ပြန်သော သရုပ်ပြဗီဒီယို မတွေ့ပါ။ ဤအသံမပါ လမ်းညွှန်ကို တိုက်ရိုက် Mission: Moonbound ဝဘ်ဆိုက်မှ မှတ်တမ်းတင်ထားသည်။",
    demoTitle: "Mission: Moonbound တိုက်ရိုက် လမ်းညွှန်",
    timeline: [
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "UIT တွင် ပြိုင်ပွဲ စတင်",
        detail:
          "NASA Space Apps Challenge Yangon 2026 သည် မြန်မာအာကာသအေဂျင်စီ၏ ပံ့ပိုးမှုဖြင့် သတင်းအချက်အလက်နည်းပညာ တက္ကသိုလ်တွင် စတင်ခဲ့သည်။",
      },
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "အများပြည်သူ သိုလှောင်ရုံ ဖန်တီး",
        detail: "Mission: Moonbound GitHub သိုလှောင်ရုံကို ပြိုင်ပွဲအတွင်း ဖန်တီးခဲ့သည်။",
      },
      {
        date: "၁၅ နိုဝင်ဘာ ၂၀၂၆",
        title: "ပြိုင်ပွဲ တည်ဆောက်မှု ထုတ်ပြန်",
        detail: "ပြိုင်ပွဲအပတ်ကုန်အတွင်း အများပြည်သူ သိုလှောင်ရုံ၏ နောက်ဆုံး မှတ်တမ်းတင် ကုဒ်တင်မှုသည် ၁၅ နိုဝင်ဘာ ၂၀၂၆ ဖြစ်သည်။",
      },
      {
        date: "တိုက်ရိုက်ဆိုက်",
        title: "မစ်ရှင် လေ့ကျင့်ရေး ထုတ်ပြန်",
        detail: "Team Star Devs သည် ကစားနိုင်သော လေ့ကျင့်ရေးကို stardevsnasa.vercel.app တွင် ထုတ်ပြန်ခဲ့သည်။",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/moonbound/screens/01-launch.png",
        alt: "ကမ္ဘာခရီးအပြီး လသို့ ရောက်ရှိမှုကို ပြသော Mission: Moonbound မျက်နှာပြင်",
        caption: "ကမ္ဘာမှ လသို့ ခရီးအပြီး ရောက်ရှိမှု မျက်နှာပြင်။",
      },
      {
        src: "/images/projects/moonbound/screens/02-title.png",
        alt: "Team Star Devs က တင်ပြသော Mission: Moonbound ခေါင်းစဉ်မျက်နှာပြင်",
        caption: "တိုက်ရိုက် မစ်ရှင် လေ့ကျင့်ရေးမှ ခေါင်းစဉ်မျက်နှာပြင်။",
      },
      {
        src: "/images/projects/moonbound/screens/03-mission.png",
        alt: "လ ရနိုင်ပြီး အင်္ဂါဂြိုဟ် သော့ခတ်ထားသော Mission: Moonbound ဦးတည်ရာ မျက်နှာပြင်",
        caption: "ဦးတည်ရာ ရွေးချယ်မှု- လ ကစားနိုင်ပြီး အင်္ဂါဂြိုဟ် သော့ခတ်ထားသည်။",
      },
    ],
  },
  anyar: {
    tagline: "သင့်မြေကို သိပါ။ သင့်အနာဂတ်ကို စီမံပါ။",
    shortDescription:
      "လယ်ကွက်ကို မြေပုံဆွဲ၊ NASA ရာသီဥတု အချက်ပြများကို ပြ၊ သီးနှံပြက္ခဒိန်၊ ဈေးနှုန်းနှင့် နောက်ထပ် လယ်စစ်ဆေးမှုများကို နှိုင်းယှဉ်ရန် ကူညီသော လယ်စီမံ ပလက်ဖောင်း။",
    fullDescription:
      "Anyar သည် NASA Space Apps Challenge 2026 မကွေးအတွက် တင်ပြထားသော လယ်ဆုံးဖြတ်ချက် အထောက်အကူ အက်ပ် ဖြစ်သည်။ ဧည့်သည်များသည် ဂြိုဟ်တုပုံပေါ်တွင် လယ်နယ်နိမိတ် ဆွဲ၊ NASA ရာသီဥတု အခြေအနေကို ကြည့်၊ သီးနှံပြက္ခဒိန် ရွေးချယ်မှုများကို နှိုင်းယှဉ်နိုင်သည်။ တိုက်ရိုက်ဆိုက်သည် လမ်းညွှန်ကို စူးစမ်းလေ့လာမှုအဖြစ် ဖော်ပြပြီး လယ်စစ်ဆေးမှု သို့မဟုတ် စိုက်ပျိုးရေး အကြံဉာဏ်ကို အစားမထိုးပါ။",
    problemStatement:
      "တောင်သူများသည် သီးခြားလယ်ကွက်ကို ရာသီဥတု မှတ်တမ်း၊ သီးနှံပြက္ခဒိန်နှင့် ဈေးကွက် အချက်အလက်နှင့် ချိတ်ဆက်ရန် လက်တွေ့နည်း လိုအပ်သည်။",
    solutionStatement:
      "Anyar သည် မြေပုံဆွဲထားသော လယ်မှ စတင်ပြီး NASA မိုးရေချိန်၊ အပူချိန်နှင့် ဆက်စပ် အချက်ပြများကို သီးနှံပြက္ခဒိန်၊ ဈေးနှုန်းနှင့် အများပြည်သူ အကြံပေးနှင့်အတူ ပြသည်။",
    award: "NASA Space Apps Challenge 2026",
    achievementTitle: "NASA Space Apps Challenge 2026",
    achievementDetail:
      "တိုက်ရိုက်ဆိုက်သည် Anyar ကို NASA Space Apps Challenge 2026 · မကွေး အဖြစ် တံဆိပ်တပ်ထားသည်။ ဤအဖွဲ့အတွက် အမည်ရှိ ဒေသဆိုင်ရာ ဆုကို အများပြည်သူ ရင်းမြစ်များတွင် မအတည်ပြုနိုင်ပါ။",
    achievementEvent: "မကွေး တင်ပြမှု",
    achievementDate: "နိုဝင်ဘာ ၂၀၂၆",
    objectives: [
      "ဧည့်သည်က ဂြိုဟ်တုပုံပေါ်တွင် လယ်နယ်နိမိတ်ကို မြေပုံဆွဲပြီး သိမ်းနိုင်ရန်။",
      "ထိုလယ်အတွက် NASA မိုးရေချိန်၊ အပူချိန်နှင့် ဆက်စပ် ကမ္ဘာလေ့လာရေး အချက်ပြများကို တင်ပြရန်။",
      "သီးနှံပြက္ခဒိန် နှိုင်းယှဉ်မှု၊ သီးနှံဈေး ရှာဖွေမှုနှင့် အများပြည်သူ စိုက်ပျိုးရေး အကြံပေးကို ပံ့ပိုးရန်။",
    ],
    keyFeatures: [
      "စမတ် လယ်မြေပုံ- ဂြိုဟ်တုပုံပေါ်တွင် လယ်နယ်နိမိတ် ဆွဲပြီး သိမ်းခြင်း။",
      "POWER ရာသီဥတု မှတ်တမ်း၊ GPM မိုးရေချိန်နှင့် တံဆိပ်တပ် MODIS၊ SMAP အလွှာများ အပါအဝင် NASA ကမ္ဘာလေ့လာချက်များ။",
      "ဒေသသီးနှံပြက္ခဒိန် ရွေးချယ်မှုများနှင့် ရာသီအစီအစဉ်များဖြင့် သီးနှံစီမံခြင်း။",
      "သီးနှံ၊ ဒေသနှင့် ဈေးကွက်အလိုက် သီးနှံဈေးနှုန်းများ။",
      "အကောင့် မလိုသော သီးနှံ၊ ပိုးမွှား၊ ရာသီဥတုနှင့် အပင်ဓာတ်ပုံအတွက် အများပြည်သူ AI အကြံပေး။",
    ],
    teamNote:
      "တိုက်ရိုက်ဆိုက်သည် ပရောဂျက်ကို NASA Space Apps Challenge 2026 · မကွေး အဖြစ် တံဆိပ်တပ်ထားသည်။ အဖွဲ့အမည်၊ ကျောင်းသားအမည်နှင့် အခန်းကဏ္ဍများကို မဖော်ပြထားပါ။",
    demoNote: "အဖွဲ့က ထုတ်ပြန်သော သရုပ်ပြဗီဒီယို မတွေ့ပါ။ ဤအသံမပါ လမ်းညွှန်ကို တိုက်ရိုက် Anyar ဝဘ်ဆိုက်မှ မှတ်တမ်းတင်ထားသည်။",
    demoTitle: "Anyar တိုက်ရိုက် လမ်းညွှန်",
    timeline: [
      {
        date: "၁၅ နိုဝင်ဘာ ၂၀၂၆",
        title: "အများပြည်သူ သိုလှောင်ရုံ ဖန်တီး",
        detail: "Anyar GitHub သိုလှောင်ရုံကို ၁၅ နိုဝင်ဘာ ၂၀၂၆ တွင် ဖန်တီးခဲ့သည်။",
      },
      {
        date: "တိုက်ရိုက်ဆိုက်",
        title: "မကွေး လယ်စီမံကိရိယာ ထုတ်ပြန်",
        detail: "တိုက်ရိုက်ဆိုက်သည် Anyar ကို NASA Space Apps Challenge 2026 · မကွေး အဖြစ် တင်ပြသည်။",
      },
      {
        date: "၁ ဒီဇင်ဘာ ၂၀၂၆",
        title: "နောက်ဆုံး အများပြည်သူ ကုဒ်အပ်ဒိတ်",
        detail: "အများပြည်သူ Anyar သိုလှောင်ရုံတွင် ပြိုင်ပွဲအပြီး နောက်ထပ် ကုဒ်တင်မှု ရှိသည်။",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/anyar/screens/01-home.png",
        alt: "မကွေးလယ်များပေါ်တွင် Know your land. Plan your future. ခေါင်းစဉ်ပါသော Anyar ပင်မမျက်နှာပြင်",
        caption: "anyar-eta.vercel.app မှ တိုက်ရိုက် ပင်မမျက်နှာပြင်။",
      },
      {
        src: "/images/projects/anyar/screens/02-draw.png",
        alt: "မကွေး ဂြိုဟ်တုပုံကို ဗဟိုပြုသော Anyar လယ်ဆွဲမြေပုံ",
        caption: "လယ်နယ်နိမိတ် ဆွဲရန် လယ်မြေပုံ မျက်နှာပြင်။",
      },
      {
        src: "/images/projects/anyar/screens/03-results.png",
        alt: "သီးနှံအကြံပြုချက်များပါသော Anyar မကွေး နမူနာလယ် ရလဒ်များ",
        caption: "မကွေး နမူနာလယ် ရလဒ်များနှင့် သီးနှံရွေးချယ်မှုများ။",
      },
      {
        src: "/images/projects/anyar/screens/04-crops.png",
        alt: "မကွေး နမူနာလယ် အခြေခံအတွက် Anyar သီးနှံစီမံ စာမျက်နှာ",
        caption: "နမူနာလယ် အခြေခံအတွက် သီးနှံစီမံ စာမျက်နှာ။",
      },
      {
        src: "/images/projects/anyar/screens/05-prices.png",
        alt: "ရန်ကုန်တိုင်းအတွက် ဆန်ဈေးကို ပြသော Anyar သီးနှံဈေး စာမျက်နှာ",
        caption: "ရန်ကုန်တိုင်း ဆန်ဈေး စာမျက်နှာ။",
      },
      {
        src: "/images/projects/anyar/screens/06-advisor.png",
        alt: "အပင်ကျန်းမာရေး၊ ပိုးမွှားနှင့် ရာသီဥတု မေးခွန်းများပါသော Anyar အများပြည်သူ AI စိုက်ပျိုးရေး အကြံပေး",
        caption: "သီးနှံ၊ ပိုးမွှားနှင့် ရာသီဥတုအတွက် အများပြည်သူ AI အကြံပေး။",
      },
      {
        src: "/images/projects/anyar/screens/07-explore.png",
        alt: "မကွေး မိုးရေချိန် ရာသီဥတု အခြေအနေကို ပြသော Anyar Explore Myanmar ၃D အက်တလပ်",
        caption: "မကွေး ရာသီဥတု အခြေအနေပါသော Explore Myanmar အက်တလပ်။",
      },
    ],
  },
  lunaspis: {
    tagline: "ပတ်လမ်းကူးပြောင်းမှုနှင့် အပြည်ပြည်ဆိုင်ရာ အာကာသစခန်း ပုံစံတူ။",
    shortDescription:
      "Team INTERFELLAS ၏ ပူးပေါင်း ၃D အာကာသစခန်း ပုံစံတူ။ ကမ္ဘာနှင့် အာကာသ အဖွဲ့များသည် အချိန်နှင့်တပြေးညီ အခန်းများတွင် အလုပ်လုပ်နိုင်သည်။",
    fullDescription:
      "Lunaspis ကို Team INTERFELLAS က တည်ဆောက်ခဲ့ပြီး NASA Space Apps Challenge Yangon 2026 တွင် မြန်မာအာကာသအေဂျင်စီက ချီးမြှင့်သော Youth Scientific Excellence Award ရရှိခဲ့သည်။ တိုက်ရိုက်ပရောဂျက်သည် ကစားသူ ခြောက်ဦးအတွက် ပူးပေါင်း ၃D ပုံစံတူ ဖြစ်သည်။",
    problemStatement:
      "ပတ်လမ်းရွေ့လျားမှုနှင့် အာကာသစခန်း လည်ပတ်မှုများကို ဖတ်စာအုပ် ဖော်ပြချက်များမှ မြင်ယောင်ရန် ခက်ခဲသည်။",
    solutionStatement:
      "Lunaspis သည် ထိုလုပ်ငန်းများကို တိုက်ရိုက် ပူးပေါင်း ပုံစံတူအဖြစ် ပြောင်းသည်။ ဧည့်သည်များသည် ပျံသန်းရေး ကုန်းပတ်ကို ဖွင့်၊ မစ်ရှင်လမ်းညွှန်ကို လိုက်၊ အဖွဲ့ဝင်ပြီး ဘရောက်ဇာထဲတွင် လေ့လာနိုင်သည်။",
    award: "Youth Scientific Excellence Award",
    achievementTitle: "Youth Scientific Excellence Award",
    achievementDetail:
      "Team INTERFELLAS သည် Lunaspis အတွက် Youth Scientific Excellence Award ရရှိခဲ့ပြီး မြန်မာအာကာသအေဂျင်စီက ချီးမြှင့်ခဲ့သည်။",
    achievementEvent: "NASA Space Apps Challenge Yangon 2026",
    achievementDate: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
    objectives: [
      "ပတ်လမ်းကူးပြောင်းမှုနှင့် ISS အယူအဆများကို အပြန်အလှန် ၃D ပုံစံတူဖြင့် တင်ပြရန်။",
      "ဧည့်သည်များ ဖွင့်၊ သူငယ်ချင်းများနှင့် ဝင်၊ တိုက်ရိုက် လေ့လာနိုင်သော ပရောဂျက် ပေးရန်။",
      "ရန်ကုန်ဒေသပွဲအတွက် ကျောင်းသားများ တည်ဆောက်ခဲ့သော အာကာသသိပ္ပံ အတွေ့အကြုံကို မျှဝေရန်။",
    ],
    keyFeatures: [
      "လမ်းလျှောက်နိုင်သော အာကာသစခန်း အတွင်းပိုင်းနှင့် ပတ်လမ်းကူးပြောင်းမှု ပုံစံတူ။",
      "ကစားသူ ခြောက်ဦးအထိ အဖွဲ့အခန်းများ၊ ကမ္ဘာနှင့် အာကာသ အဖွဲ့များအတွက် အဖွဲ့အခန်းကဏ္ဍများ။",
      "အကျဉ်းချုပ်၊ အဖွဲ့ပြင်ဆင်မှုနှင့် လွှတ်တင်မှု ပါသော မစ်ရှင်စီးဆင်းမှု။",
      "အဖွဲ့တစ်ခုလုံးအတွက် အသံဆက်သွယ်မှုနှင့် ပရောဂျက်ကို လေ့လာရန် အများပြည်သူ တိုက်ရိုက်ဝဘ်ဆိုက်။",
    ],
    teamNote: "ဤအမည်များကို Team INTERFELLAS က ထုတ်ပြန်ခဲ့သည်။ တစ်ဦးချင်း ပရောဂျက် အခန်းကဏ္ဍများကို မဖော်ပြထားပါ။",
    demoNote: "အဖွဲ့က ထုတ်ပြန်သော သရုပ်ပြဗီဒီယို မတွေ့ပါ။ ဤအသံမပါ လမ်းညွှန်ကို တိုက်ရိုက် Lunaspis ဝဘ်ဆိုက်မှ မှတ်တမ်းတင်ထားသည်။",
    demoTitle: "Lunaspis တိုက်ရိုက် လမ်းညွှန်",
    timeline: [
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "UIT တွင် ပြိုင်ပွဲ စတင်",
        detail:
          "NASA Space Apps Challenge Yangon 2026 သည် မြန်မာအာကာသအေဂျင်စီ၏ ပံ့ပိုးမှုဖြင့် သတင်းအချက်အလက်နည်းပညာ တက္ကသိုလ်တွင် စတင်ခဲ့သည်။",
      },
      {
        date: "၁၄ နိုဝင်ဘာ ၂၀၂၆",
        title: "အများပြည်သူ သိုလှောင်ရုံ ဖန်တီး",
        detail: "Lunaspis GitHub သိုလှောင်ရုံကို ပြိုင်ပွဲအတွင်း ဖန်တီးခဲ့သည်။",
      },
      {
        date: "၁၅ နိုဝင်ဘာ ၂၀၂၆",
        title: "ပြိုင်ပွဲ တည်ဆောက်မှု ထုတ်ပြန်",
        detail: "ပြိုင်ပွဲအပတ်ကုန်အတွင်း အများပြည်သူ သိုလှောင်ရုံ၏ နောက်ဆုံး မှတ်တမ်းတင် ကုဒ်တင်မှုသည် ၁၅ နိုဝင်ဘာ ၂၀၂၆ ဖြစ်သည်။",
      },
      {
        date: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
        title: "Youth Scientific Excellence Award",
        detail: "Team INTERFELLAS က Lunaspis သည် Youth Scientific Excellence Award ရရှိကြောင်း အများပြည်သူသို့ မျှဝေခဲ့သည်။",
      },
      {
        date: "၁၉ နိုဝင်ဘာ ၂၀၂၆",
        title: "ရန်ကုန် ဆုပေးပွဲ",
        detail: "မြန်မာအာကာသအေဂျင်စီက NASA Space Apps Challenge Yangon 2026 အတွက် ဒေသဆိုင်ရာ ဆုပေးပွဲကို ကျင်းပခဲ့သည်။",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/lunaspis/screens/01-flight-deck.png",
        alt: "မစ်ရှင်ထိန်းချုပ်မှုများနောက်တွင် ကမ္ဘာနှင့် စခန်းဖွဲ့စည်းပုံ ရှိသော Lunaspis ပျံသန်းရေး ကုန်းပတ်",
        caption: "lunaspis.com မှ တိုက်ရိုက် ပျံသန်းရေး ကုန်းပတ်။",
      },
      {
        src: "/images/projects/lunaspis/screens/02-guide.png",
        alt: "မစ်ရှင်စားပွဲ ခုနစ်ခုကို ပြသော Lunaspis ကစားနည်း လမ်းညွှန်",
        caption: "မစ်ရှင်စားပွဲ ခုနစ်ခုအတွက် ကစားနည်း လမ်းညွှန်။",
      },
    ],
  },
};

export function localizeProject(project: Project, lang: Lang): Project {
  if (lang !== "my") return project;
  const copy = myanmarCopy[project.slug];
  if (!copy) return project;
  return {
    ...project,
    tagline: copy.tagline,
    shortDescription: copy.shortDescription,
    fullDescription: copy.fullDescription,
    problemStatement: copy.problemStatement,
    solutionStatement: copy.solutionStatement,
    award: copy.award,
    objectives: copy.objectives,
    keyFeatures: copy.keyFeatures,
    teamNote: copy.teamNote ?? project.teamNote,
    teamMembers: project.teamMembers?.map((member) => ({
      ...member,
      role: member.role === "Role not published" ? unpublishedRoleMy : member.role,
    })),
    screenshots: copy.screenshots,
    demoVideo: {
      ...project.demoVideo,
      title: copy.demoTitle,
      note: copy.demoNote,
    },
    timeline: copy.timeline,
    achievement: {
      ...project.achievement,
      title: copy.achievementTitle,
      detail: copy.achievementDetail,
      event: copy.achievementEvent,
      date: copy.achievementDate,
    },
  };
}
