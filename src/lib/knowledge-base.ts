import {
  BookOpen,
  Search,
  Brain,
  Target,
  Gift,
  type LucideIcon,
} from "lucide-react";

export type Article = {
  title: string;
  summary: string;
  points: string[];
};

export type Category = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  articles: Article[];
  tip: string;
};

export const KNOWLEDGE_CATEGORIES: Category[] = [
  {
    slug: "trade-co-ban-nang-cao",
    title: "Cách Trade Cơ Bản & Nâng Cao",
    shortTitle: "Trade Cơ Bản & Nâng Cao",
    description:
      "Hướng dẫn từ cơ bản đến nâng cao giúp bạn xây dựng nền tảng trading vững chắc.",
    icon: BookOpen,
    articles: [
      {
        title: "Phần 1: Trade Cơ Bản",
        summary:
          "Những kiến thức đầu tiên mọi trader cần nắm vững trước khi bước vào thị trường.",
        points: [
          "Hiểu về Order Types (Market, Limit, Stop-Limit)",
          "Cách đọc chart cơ bản (Candlestick, Support/Resistance)",
          "Quản lý vốn ban đầu (Position sizing 1–2%)",
          "Sử dụng sàn giao dịch (Binance, Bybit, MEXC…)",
        ],
      },
      {
        title: "Phần 2: Trade Nâng Cao",
        summary:
          "Các kỹ thuật phân tích và chiến lược giao dịch dành cho trader muốn nâng cấp kỹ năng.",
        points: [
          "Technical Analysis nâng cao (Fibonacci, RSI Divergence, Volume Profile)",
          "Multi-timeframe Analysis",
          "Scalping, Swing Trading, Position Trading",
          "Backtesting & Journaling trade",
        ],
      },
    ],
    tip: "Luôn bắt đầu với tài khoản demo trước khi dùng tiền thật.",
  },
  {
    slug: "research-du-an",
    title: "Cách Research Dự Án (On-chain, Narrative, Team)",
    shortTitle: "Research Dự Án",
    description:
      "Hướng dẫn nghiên cứu dự án để tránh scam và tìm alpha chất lượng.",
    icon: Search,
    articles: [
      {
        title: "On-chain Analysis",
        summary:
          "Phân tích dữ liệu on-chain để xác định dòng tiền thông minh và sức khỏe của dự án.",
        points: [
          "Công cụ: Dune Analytics, Nansen, Arkham, DefiLlama",
          "Xem TVL, Volume, Holder Distribution, Smart Money Flow",
        ],
      },
      {
        title: "Narrative Analysis",
        summary:
          "Đánh giá câu chuyện và xu hướng thị trường để tìm narrative đang được ưa chuộng.",
        points: [
          "Các narrative hot 2026 (RWA, AI Agent, DePIN, Memecoin…)",
          "Cách đánh giá trend narrative",
        ],
      },
      {
        title: "Team & Tokenomics",
        summary:
          "Kiểm tra con người đứng sau dự án và cơ chế kinh tế của token trước khi rót vốn.",
        points: [
          "Check team (Doxxed hay Anonymous?)",
          "Tokenomics (Vesting, Allocation, Utility)",
          "Audit & Security (Certik, PeckShield…)",
        ],
      },
    ],
    tip: "Kết hợp 3 yếu tố trên, chỉ đầu tư khi có ít nhất 2/3 tín hiệu mạnh.",
  },
  {
    slug: "risk-psychology",
    title: "Quản Trị Rủi Ro & Psychology Trading",
    shortTitle: "Risk & Psychology",
    description:
      "Phần quan trọng nhất để sống sót lâu dài trên thị trường.",
    icon: Brain,
    articles: [
      {
        title: "Quản Trị Rủi Ro",
        summary:
          "Các nguyên tắc bảo toàn vốn giúp bạn không bị đánh bật khỏi thị trường sau vài lệnh thua.",
        points: [
          "Rule 1–2% risk per trade",
          "Stop Loss & Take Profit",
          "Diversification (không all-in 1 coin)",
          "Risk/Reward Ratio tối thiểu 1:2",
        ],
      },
      {
        title: "Psychology Trading",
        summary:
          "Kiểm soát cảm xúc và xây dựng tâm lý của một trader chuyên nghiệp.",
        points: [
          "Kiểm soát FOMO & FUD",
          "Journaling cảm xúc",
          "Dealing with drawdown",
          "Mindset của trader chuyên nghiệp",
        ],
      },
    ],
    tip: "Trading 80% là tâm lý, 20% là kỹ thuật.",
  },
  {
    slug: "alpha-hunting",
    title: "Alpha Hunting Techniques",
    shortTitle: "Alpha Hunting",
    description:
      "Cách tìm alpha sớm trước khi pump.",
    icon: Target,
    articles: [
      {
        title: "Nguồn tìm alpha",
        summary:
          "Những kênh thông tin và công cụ giúp bạn phát hiện cơ hội trước đám đông.",
        points: [
          "Twitter, Telegram, Discord, On-chain tools",
          "Cách đọc Smart Money wallet",
          "Early signals (Twitter engagement, Dev activity, Volume spike)",
          "Công cụ hỗ trợ (Dexscreener, Birdeye, Bubble Maps…)",
        ],
      },
    ],
    tip: "Kết hợp narrative + on-chain + community sentiment.",
  },
  {
    slug: "airdrop-testnet",
    title: "Airdrop & Testnet Guide",
    shortTitle: "Airdrop & Testnet",
    description:
      "Hướng dẫn farm airdrop hiệu quả và an toàn.",
    icon: Gift,
    articles: [
      {
        title: "Farm Airdrop Hiệu Quả",
        summary:
          "Toàn bộ quy trình chọn lọc, bảo mật và tối ưu thời gian khi săn airdrop.",
        points: [
          "Cách chọn testnet chất lượng",
          "Wallet management & Security",
          "Các campaign airdrop hot hiện tại",
          "Mẹo farm không bị sybil",
          "Lịch sử airdrop thành công (Arbitrum, Celestia, zkSync…)",
        ],
      },
    ],
    tip: "Tập trung chất lượng thay vì farm số lượng.",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug);
}
