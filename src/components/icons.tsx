import type { ReactElement, ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  BookOpenText,
  Brain,
  Briefcase,
  Calculator,
  Calendar,
  Camera,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleCheck,
  CircleHelp,
  ClipboardList,
  Clock,
  Coins,
  Compass,
  Copy,
  CreditCard,
  Eraser,
  ExternalLink,
  Eye,
  FileText,
  Flag,
  FlaskConical,
  Flame,
  Folder,
  Gamepad2,
  Gem,
  Gift,
  Globe,
  GraduationCap,
  Hand,
  Heart,
  House,
  Info,
  Keyboard,
  Landmark,
  Languages,
  Layers,
  LayoutGrid,
  Lightbulb,
  Link,
  Lock,
  LockOpen,
  Mail,
  Map as MapGlyph,
  Menu,
  MessageCircle,
  Mic,
  MicOff,
  Moon,
  Mountain,
  NotebookPen,
  Palette,
  PartyPopper,
  Pause,
  Pencil,
  PhoneOff,
  Presentation,
  PenTool,
  Play,
  Plus,
  RefreshCw,
  Rocket,
  School,
  Search,
  Save,
  Send,
  Settings,
  ShieldCheck,
  Share2,
  Shuffle,
  Sigma,
  SlidersHorizontal,
  Snowflake,
  Sparkle,
  Sprout,
  Star,
  Sun,
  Target,
  Timer,
  Trash2,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Users,
  Video,
  Volume2,
  VolumeX,
  Wallet,
  Wrench,
  X,
  Zap,
  Upload,
  ArrowUp,
  ArrowDown,
  ScanText,
  StickyNote,
  ImagePlus,
  Layers2,
  type LucideIcon,
} from "lucide-react";

/**
 * Setu's one icon set: Lucide (https://lucide.dev), 1.75 stroke, currentColor.
 * See DESIGN.md > Icons. Every export keeps the name and props it had when the
 * set was hand-drawn, so callers never changed — only the glyphs did.
 *
 * Icons are decorative (aria-hidden). Always pair one with visible text, or give
 * its button an aria-label.
 */

export type IconProps = { className?: string };

/** 18px is the default UI size; 16 for inline/dense, 20 for nav and empty states. */
const DEFAULT_SIZE = "h-[18px] w-[18px]";
const STROKE = 1.75;

function lucide(Glyph: LucideIcon) {
  const SetuIcon = ({ className = DEFAULT_SIZE }: IconProps) => (
    <Glyph className={className} strokeWidth={STROKE} aria-hidden="true" focusable="false" />
  );
  return SetuIcon;
}

/**
 * Escape hatch for a 24px-grid glyph Lucide does not have. Draw it in Lucide's
 * style (round caps and joins, 1.75 stroke, no fill) — and check lucide.dev first.
 */
export function Icon({ children, className = DEFAULT_SIZE }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = lucide(House);
export const CompassIcon = lucide(Compass);
export const MapIcon = lucide(MapGlyph);
export const MenuIcon = lucide(Menu);
export const LayersIcon = lucide(Layers);
export const BookIcon = lucide(BookOpen);
export const FileIcon = lucide(FileText);
export const GamepadIcon = lucide(Gamepad2);
export const VideoIcon = lucide(Video);
export const RefreshIcon = lucide(RefreshCw);
export const NotebookIcon = lucide(NotebookPen);
export const ChartIcon = lucide(ChartColumn);
export const GemIcon = lucide(Gem);
export const GearIcon = lucide(Settings);
export const ClipboardIcon = lucide(ClipboardList);
export const CardIcon = lucide(CreditCard);
export const UsersIcon = lucide(Users);
export const WalletIcon = lucide(Wallet);
export const ShieldIcon = lucide(ShieldCheck);
export const FlameIcon = lucide(Flame);
export const BoltIcon = lucide(Zap);
export const BellIcon = lucide(Bell);
export const MailIcon = lucide(Mail);
export const CheckIcon = lucide(Check);
export const CheckCircleIcon = lucide(CircleCheck);
export const LockIcon = lucide(Lock);
export const UnlockIcon = lucide(LockOpen);
export const ClockIcon = lucide(Clock);
export const CameraIcon = lucide(Camera);
export const InfoIcon = lucide(Info);
export const GiftIcon = lucide(Gift);
export const PlayIcon = lucide(Play);
export const SpeakerIcon = lucide(Volume2);
export const GraduationIcon = lucide(GraduationCap);
export const HeartIcon = lucide(Heart);
export const SearchIcon = lucide(Search);
export const SendIcon = lucide(Send);
export const MicIcon = lucide(Mic);
export const MicOffIcon = lucide(MicOff);
export const ClassroomIcon = lucide(Presentation);
export const EndCallIcon = lucide(PhoneOff);
export const SaveIcon = lucide(Save);
export const CopyIcon = lucide(Copy);
export const KeyboardIcon = lucide(Keyboard);
export const MuteIcon = lucide(VolumeX);
export const WarningIcon = lucide(TriangleAlert);
export const SproutIcon = lucide(Sprout);
export const RocketIcon = lucide(Rocket);
export const BrainIcon = lucide(Brain);
export const TargetIcon = lucide(Target);
export const LightbulbIcon = lucide(Lightbulb);
export const StarIcon = lucide(Star);
export const SparkIcon = lucide(Sparkle);
export const TrophyIcon = lucide(Trophy);
export const FlaskIcon = lucide(FlaskConical);
export const CalendarIcon = lucide(Calendar);
export const TimerIcon = lucide(Timer);
export const LinkIcon = lucide(Link);
export const ShareIcon = lucide(Share2);
export const ExternalIcon = lucide(ExternalLink);
export const PauseIcon = lucide(Pause);
export const TrashIcon = lucide(Trash2);
export const EraserIcon = lucide(Eraser);
export const HandIcon = lucide(Hand);
export const FlagIcon = lucide(Flag);
export const MountainIcon = lucide(Mountain);
export const WrenchIcon = lucide(Wrench);
export const FolderIcon = lucide(Folder);
export const PlusIcon = lucide(Plus);
export const CloseIcon = lucide(X);
export const ArrowRightIcon = lucide(ArrowRight);
export const ChevronDownIcon = lucide(ChevronDown);
export const ChevronLeftIcon = lucide(ChevronLeft);
export const ShuffleIcon = lucide(Shuffle);
export const PencilIcon = lucide(Pencil);
export const EyeIcon = lucide(Eye);
export const ChatIcon = lucide(MessageCircle);
export const QuestionIcon = lucide(CircleHelp);
export const ConfettiIcon = lucide(PartyPopper);
export const CoinsIcon = lucide(Coins);
export const GridIcon = lucide(LayoutGrid);
export const SlidersIcon = lucide(SlidersHorizontal);
export const SchoolIcon = lucide(School);
export const SunIcon = lucide(Sun);
export const MoonIcon = lucide(Moon);
export const SnowIcon = lucide(Snowflake);
// Notes and uploads
export const NotesIcon = lucide(StickyNote);
export const UploadIcon = lucide(Upload);
export const ImageAddIcon = lucide(ImagePlus);
export const ScanIcon = lucide(ScanText);
export const CardsIcon = lucide(Layers2);
export const ArrowUpIcon = lucide(ArrowUp);
export const ArrowDownIcon = lucide(ArrowDown);

// --- Subject icons ---
export const MathIcon = lucide(Sigma);
export const EnglishIcon = lucide(BookOpenText);
export const GlobeIcon = lucide(Globe);
export const SocietiesIcon = lucide(Landmark);
export const SpeechIcon = lucide(Languages);
export const PaletteIcon = lucide(Palette);
export const ActivityIcon = lucide(Activity);
export const DesignIcon = lucide(PenTool);
/** Accountancy. */
export const LedgerIcon = lucide(Calculator);
/** Business. */
export const BriefcaseIcon = lucide(Briefcase);
/** Economics. */
export const EconomicsIcon = lucide(TrendingUp);

/** Map a subject id to its icon. Falls back to a generic open book. */
const SUBJECT_ICONS: Record<string, (p: IconProps) => ReactElement> = {
  math: MathIcon,
  science: FlaskIcon,
  english: EnglishIcon,
  societies: SocietiesIcon,
  language: SpeechIcon,
  arts: PaletteIcon,
  phe: ActivityIcon,
  design: DesignIcon,
  accountancy: LedgerIcon,
  business: BriefcaseIcon,
  economics: EconomicsIcon,
};

export function SubjectIcon({ id, className }: { id: string; className?: string }) {
  const C = SUBJECT_ICONS[id] ?? BookIcon;
  return <C className={className} />;
}
