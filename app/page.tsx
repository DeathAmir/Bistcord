"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity, AtSign, Bell, Bookmark, Check, ChevronDown, ChevronLeft, Code2,
  Compass, Crown, Gamepad2, Globe2, Hash, Headphones, Image as ImageIcon,
  Lock, LogOut, MessageCircle, Mic, Monitor, MoreHorizontal, Pin, Plus,
  Search, Send, Settings, Shield, ShieldCheck, Smile, Sun, Moon, User,
  UserPlus, Users, Volume2, X, Zap
} from "lucide-react";

type Status = "online" | "idle" | "busy" | "offline";
type Person = {
  id: string; name: string; handle: string; avatar: string; color: string;
  status: Status; activity: string; role: string; staff?: boolean;
};
type Msg = {
  id: number; personId: string; name: string; avatar: string; color: string;
  time: string; text: string; mine?: boolean;
};

const people: Person[] = [
  { id: "a", name: "DeathAmir", handle: "@deathamir", avatar: "DA", color: "#47b9ed", status: "online", activity: "در حال توسعه Bistcord", role: "بنیان‌گذار", staff: true },
  { id: "b", name: "سارا", handle: "@sara_dev", avatar: "س", color: "#a58bfa", status: "online", activity: "در حال گوش دادن به موسیقی", role: "مدیر", staff: true },
  { id: "c", name: "آرمین", handle: "@arminx", avatar: "آ", color: "#e5a15b", status: "online", activity: "در حال بازی Valorant", role: "توسعه‌دهنده" },
  { id: "d", name: "نیما", handle: "@nima", avatar: "ن", color: "#56c6a9", status: "idle", activity: "آخرین فعالیت: همین الان", role: "عضو" },
  { id: "e", name: "پارسا", handle: "@parsa_07", avatar: "پ", color: "#e17b9d", status: "busy", activity: "مزاحم نشوید", role: "عضو" },
  { id: "f", name: "محمد", handle: "@mmd", avatar: "م", color: "#8aa4d6", status: "offline", activity: "آفلاین", role: "عضو" }
];

const initialMessages: Msg[] = [
  { id: 1, personId: "b", name: "سارا", avatar: "س", color: "#a58bfa", time: "۱۰:۲۱", text: "سلام بچه‌ها 👋 نسخه جدید رو دیدین؟" },
  { id: 2, personId: "c", name: "آرمین", avatar: "آ", color: "#e5a15b", time: "۱۰:۲۳", text: "آره! تم جدید خیلی تمیزتر شده. مخصوصاً پنل پروفایل." },
  { id: 3, personId: "a", name: "DeathAmir", avatar: "DA", color: "#47b9ed", time: "۱۰:۲۵", text: "دارم بخش نقش‌ها و تنظیمات حساب رو هم کامل‌تر می‌کنم.", mine: true },
  { id: 4, personId: "d", name: "نیما", avatar: "ن", color: "#56c6a9", time: "۱۰:۲۷", text: "برای سرور گیمینگ هم کانال ویس می‌ذاریم؟ 🎮" },
  { id: 5, personId: "b", name: "سارا", avatar: "س", color: "#a58bfa", time: "۱۰:۲۹", text: "حتماً، چت صوتی و روم‌های گروهی جزو اولویت‌هاست." }
];

const roleMeta: Record<string, { color: string; label: string; icon: typeof Crown }> = {
  "بنیان‌گذار": { color: "#e6b45e", label: "بنیان‌گذار", icon: Crown },
  "مدیر": { color: "#e58aa5", label: "مدیر", icon: ShieldCheck },
  "توسعه‌دهنده": { color: "#61c5eb", label: "توسعه‌دهنده", icon: Code2 },
  "عضو": { color: "#8b9bad", label: "عضو", icon: User }
};

function BrandLogo({ size = 36 }: { size?: number }) {
  return (
    <svg className="brand-logo" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Bistcord">
      <path d="M25.94 6.5Q32 3 38.06 6.5L51.05 14Q57.11 17.5 57.11 24.5V39.5Q57.11 46.5 51.05 50L38.06 57.5Q32 61 25.94 57.5L12.95 50Q6.89 46.5 6.89 39.5V24.5Q6.89 17.5 12.95 14Z" fill="#55C7F2" />
      <path d="M22 18H37Q49 18 49 25Q49 30 42 31Q50 33 50 40Q50 47 37 47H22Z" fill="#fff" />
      <path d="M29 24H37Q41 24 41 26Q41 28 37 28H29ZM29 36H37Q42 36 42 39Q42 41 37 41H29Z" fill="#258bb8" />
    </svg>
  );
}

function StaffBadge() {
  return <span className="staff-badge" title="عضو رسمی تیم Bistcord"><BrandLogo size={17} /><span>STAFF</span></span>;
}

function Role({ name, compact = false }: { name: string; compact?: boolean }) {
  const role = roleMeta[name] ?? roleMeta["عضو"];
  const Icon = role.icon;
  return (
    <span className={"role-badge" + (compact ? " compact" : "")} style={{ "--role-color": role.color } as React.CSSProperties} title={role.label}>
      <Icon aria-hidden="true" />
      <span>{role.label}</span>
    </span>
  );
}

function Avatar({ person, size = 38 }: { person: Person; size?: number }) {
  return (
    <span className="avatar" style={{ width: size, height: size, background: person.color, fontSize: Math.max(10, size * .31) }}>
      {person.avatar}<i className={"presence " + person.status} />
    </span>
  );
}

function IconButton({ children, label, onClick, active = false }: { children: ReactNode; label: string; onClick: () => void; active?: boolean }) {
  return <button type="button" className={"icon-button" + (active ? " active" : "")} aria-label={label} title={label} onClick={onClick}>{children}</button>;
}

function SectionTitle({ children, action }: { children: ReactNode; action?: () => void }) {
  return <div className="section-title"><span>{children}</span>{action && <button type="button" onClick={action} aria-label="افزودن"><Plus /></button>}</div>;
}

export default function Home() {
  const [nav, setNav] = useState("chat");
  const [room, setRoom] = useState("گفتگوی آزاد");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState("");
  const [tab, setTab] = useState("حساب من");
  const [friendTab, setFriendTab] = useState("همه");
  const [displayName, setDisplayName] = useState("DeathAmir");
  const [tag, setTag] = useState("deathamir");
  const [bio, setBio] = useState("سازنده و توسعه‌دهنده؛ عاشق کدنویسی و ساختن چیزهای جدید. ⚡");
  const [customStatus, setCustomStatus] = useState("در حال توسعه Bistcord");
  const [status, setStatus] = useState<Status>("online");
  const [dark, setDark] = useState(true);
  const [notice, setNotice] = useState("");
  const [membersOpen, setMembersOpen] = useState(true);
  const [rooms, setRooms] = useState(["عمومی", "گفتگوی آزاد", "گیمینگ", "پروژه‌ها", "پشتیبانی"]);
  const [newRoom, setNewRoom] = useState("");
  const [muted, setMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("bistcord-profile") || "{}");
      if (saved.displayName) setDisplayName(saved.displayName);
      if (saved.tag) setTag(saved.tag);
      if (saved.bio) setBio(saved.bio);
      if (saved.customStatus) setCustomStatus(saved.customStatus);
      if (saved.status) setStatus(saved.status);
      if (saved.dark !== undefined) setDark(saved.dark);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("bistcord-profile", JSON.stringify({ displayName, tag, bio, customStatus, status, dark })); } catch {}
  }, [displayName, tag, bio, customStatus, status, dark]);

  const currentPeople = useMemo(() => people.map(p => p.id === "a" ? { ...p, name: displayName, handle: "@" + tag, status, activity: customStatus } : p), [displayName, tag, status, customStatus]);
  const online = currentPeople.filter(p => p.status === "online").length;
  const filtered = currentPeople.filter(p =>
    (p.name + p.handle).toLowerCase().includes(query.toLowerCase()) &&
    (friendTab === "همه" || (friendTab === "آنلاین" ? p.status === "online" : p.status !== "online"))
  );

  function toast(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages(list => [...list, { id: Date.now(), personId: "a", name: displayName, avatar: "DA", color: "#47b9ed", time: "اکنون", text: draft.trim(), mine: true }]);
    setDraft("");
  }

  function saveProfile() {
    setModal("");
    toast("تغییرات فقط روی همین دستگاه ذخیره شد.");
  }

  const navItems = [
    { id: "chat", label: "گفتگوها", icon: <MessageCircle /> },
    { id: "friends", label: "دوستان", icon: <Users /> },
    { id: "discover", label: "کشف فضاها", icon: <Compass /> },
    { id: "activity", label: "فعالیت‌ها", icon: <Activity /> }
  ];

  const settingItems = [
    { label: "حساب من", icon: <User /> },
    { label: "پروفایل", icon: <AtSign /> },
    { label: "حریم خصوصی", icon: <Lock /> },
    { label: "اعلان‌ها", icon: <Bell /> },
    { label: "ظاهر برنامه", icon: <Sun /> },
    { label: "صدا و تصویر", icon: <Headphones /> },
    { label: "امنیت حساب", icon: <Shield /> },
    { label: "نقش‌ها و مجوزها", icon: <Crown /> }
  ];

  return (
    <main className={"bist-app " + (dark ? "theme-dark" : "theme-light")}>
      <aside className="server-rail" aria-label="فضاها">
        <button className="rail-brand" onClick={() => setNav("chat")} aria-label="صفحه اصلی Bistcord"><BrandLogo size={42} /></button>
        <div className="rail-divider" />
        <button className="server-icon selected" onClick={() => setNav("chat")} aria-label="انجمن بیستکورد"><BrandLogo size={34} /><i /></button>
        <button className="server-icon" onClick={() => toast("فضای گیمینگ در نسخه نمایشی است.")} aria-label="فضای گیمینگ"><Gamepad2 /></button>
        <button className="server-icon" onClick={() => toast("فضای توسعه‌دهندگان در نسخه نمایشی است.")} aria-label="فضای توسعه‌دهندگان"><Code2 /></button>
        <button className="server-add" onClick={() => setModal("create")} aria-label="ساخت کانال"><Plus /></button>
        <button className="server-icon discover-shortcut" onClick={() => setNav("discover")} aria-label="کشف فضاها"><Compass /></button>
        <div className="rail-bottom">
          <IconButton label="تنظیمات" onClick={() => setModal("settings")}><Settings /></IconButton>
          <IconButton label="راهنما" onClick={() => toast("راهنمای Bistcord در نسخه بعدی اضافه می‌شود.")}><Zap /></IconButton>
        </div>
      </aside>

      <aside className="sidebar" dir="rtl">
        <div className="workspace-header">
          <button className="workspace-name" onClick={() => setModal("create")}>
            <BrandLogo size={30} /><span><b>انجمن بیستکورد</b><small>فضای اجتماعی شما</small></span><ChevronDown />
          </button>
          <IconButton label="دعوت عضو" onClick={() => setModal("invite")}><UserPlus /></IconButton>
        </div>

        <label className="search-box"><Search /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="جستجو در بیستکورد..." /></label>

        <nav className="primary-nav">
          {navItems.map(item => <button key={item.id} className={"nav-item" + (nav === item.id ? " active" : "")} onClick={() => setNav(item.id)}>
            {item.icon}<span>{item.label}</span>{item.id === "friends" && <small>{online}</small>}
          </button>)}
        </nav>

        <div className="channel-section">
          <SectionTitle action={() => setModal("create")}>کانال‌های گفتگو</SectionTitle>
          <div className="channel-category"><button className="category-name"><ChevronDown /> انجمن عمومی</button>
            {rooms.map((name, index) => <button key={name} className={"channel-link" + (room === name && nav === "chat" ? " active" : "")} onClick={() => { setRoom(name); setNav("chat"); }}>
              {index === 2 ? <Gamepad2 /> : <Hash />}<span>{name}</span>{room === name && nav === "chat" && <i />}
            </button>)}
          </div>
          <div className="channel-category"><button className="category-name" onClick={() => toast("اتاق‌های صوتی هنوز به سرور متصل نیستند.")}><ChevronDown /> اتاق‌های صوتی</button>
            <button className="channel-link" onClick={() => toast("اتصال صوتی در نسخه نمایشی فعال نیست.")}><Headphones /><span>دورهمی دوستانه</span></button>
            <button className="channel-link" onClick={() => toast("اتصال صوتی در نسخه نمایشی فعال نیست.")}><Gamepad2 /><span>گیم‌نایت</span></button>
          </div>
        </div>

        <div className="sidebar-promo"><span><Zap /></span><div><b>بیستکورد، برای همه</b><small>فضای خودت رو بساز.</small></div><ChevronLeft /></div>

        <div className="user-panel">
          <button className="user-identity" onClick={() => setModal("profile")}>
            <span className="user-avatar">DA<i className={"presence " + status} /></span>
            <span><b>{displayName}</b><small>@{tag}</small></span>
          </button>
          <IconButton label={muted ? "فعال کردن میکروفون" : "بی‌صدا کردن میکروفون"} active={muted} onClick={() => setMuted(v => !v)}><Mic /></IconButton>
          <IconButton label={deafened ? "فعال کردن صدا" : "قطع صدا"} active={deafened} onClick={() => setDeafened(v => !v)}><Headphones /></IconButton>
          <IconButton label="تنظیمات کاربر" onClick={() => setModal("settings")}><Settings /></IconButton>
        </div>
      </aside>

      <section className="main-panel" dir="rtl">
        <header className="topbar">
          <div className="breadcrumb"><span className="breadcrumb-icon">{nav === "friends" ? <Users /> : nav === "discover" ? <Compass /> : nav === "activity" ? <Activity /> : <Hash />}</span>
            <div><b>{nav === "friends" ? "دوستان" : nav === "discover" ? "کشف فضاها" : nav === "activity" ? "فعالیت‌ها" : room}</b><small>فضای اجتماعی بیستکورد</small></div>
          </div>
          <div className="topbar-actions"><span className="secure-label"><ShieldCheck /> فضای امن و دوستانه</span>
            <IconButton label="اعلان‌ها" onClick={() => toast("اعلان تازه‌ای وجود ندارد.")}><Bell /></IconButton>
            <IconButton label="نمایش اعضا" active={membersOpen} onClick={() => setMembersOpen(v => !v)}><Users /></IconButton>
            <IconButton label="تنظیمات" onClick={() => setModal("settings")}><Settings /></IconButton>
          </div>
        </header>

        {nav === "chat" ? (
          <div className="chat-layout">
            <section className="conversation" dir="rtl">
              <div className="channel-header"><div className="channel-symbol"><Hash /></div><div className="channel-heading"><h1>{room}</h1><p>جایی برای حرف زدن، ایده ساختن و کنار هم بودن.</p></div>
                <div className="channel-tools"><IconButton label="ذخیره پیام‌ها" onClick={() => toast("پیام ذخیره‌شده‌ای وجود ندارد.")}><Bookmark /></IconButton><IconButton label="نمایش اعضا" onClick={() => setMembersOpen(v => !v)}><Users /></IconButton><IconButton label="اشتراک‌گذاری کانال" onClick={() => toast("لینک کانال نمایشی کپی شد.")}><Zap /></IconButton></div>
              </div>
              <div className="pinned-message"><Pin /><span>پیام سنجاق‌شده</span><b>به انجمن بیستکورد خوش اومدی! قوانین رو فراموش نکن 🌱</b><button onClick={() => toast("این پیام از قبل در بالای کانال نمایش داده شده.")}>مشاهده</button></div>
              <div className="messages-scroll">
                <div className="channel-welcome"><div className="welcome-symbol"><MessageCircle /></div><h2>به #{room} خوش اومدی!</h2><p>این‌جا شروع یک گفتگوی تازه‌ست. اولین پیام رو تو بفرست.</p><span>امروز، ۱۵ دسامبر ۲۰۲۶</span></div>
                {messages.map(message => <article className={"message-row" + (message.mine ? " mine" : "")} key={message.id}>
                  <span className="message-avatar" style={{ background: message.color }}>{message.avatar}</span>
                  <div className="message-content"><div className="message-meta"><b>{message.name}</b>{message.personId === "a" && <Role name="بنیان‌گذار" compact />}<time>{message.time}</time></div><p>{message.text}</p></div>
                  <IconButton label="گزینه‌های پیام" onClick={() => toast("گزینه‌های پیام در نسخه نمایشی هستند.")}><MoreHorizontal /></IconButton>
                </article>)}
              </div>
              <form className="message-composer" onSubmit={sendMessage}>
                <IconButton label="افزودن فایل" onClick={() => toast("پیوست فایل در نسخه نمایشی فعال نیست.")}><Plus /></IconButton>
                <input value={draft} onChange={e => setDraft(e.target.value)} placeholder={"پیامت رو برای #" + room + " بنویس..."} />
                <IconButton label="انتخاب ایموجی" onClick={() => toast("انتخاب‌گر ایموجی در نسخه بعدی اضافه می‌شود.")}><Smile /></IconButton>
                <IconButton label="افزودن تصویر" onClick={() => toast("آپلود تصویر در نسخه نمایشی فعال نیست.")}><ImageIcon /></IconButton>
                <button className="send-button" disabled={!draft.trim()} aria-label="ارسال پیام"><Send /></button>
              </form>
              <div className="composer-caption">با احترام گفتگو کنیم <span>•</span> قوانین انجمن رو رعایت کنیم</div>
            </section>

            {membersOpen && <aside className="member-panel" dir="rtl">
              <div className="member-panel-header"><div><b>اعضای فضا</b><small>{currentPeople.length} عضو</small></div><IconButton label="مدیریت اعضا" onClick={() => setModal("members")}><MoreHorizontal /></IconButton></div>
              <div className="member-stats"><div><b>{online}</b><span>آنلاین</span></div><div><b>{currentPeople.length - online}</b><span>آفلاین</span></div><div><b>۴</b><span>نقش</span></div></div>
              <div className="member-group"><div className="member-group-title"><i className="status-dot online-dot" /> آنلاین — {online}</div>
                {currentPeople.filter(p => p.status === "online").map(person => <button className="member-item" key={person.id} onClick={() => setModal("profile")}><Avatar person={person} size={34} /><span className="member-info"><b>{person.name}{person.staff && <StaffBadge />}</b><small>{person.activity}</small></span><MoreHorizontal /></button>)}
              </div>
              <div className="member-group"><div className="member-group-title"><i className="status-dot idle-dot" /> بقیه اعضا — {currentPeople.length - online}</div>
                {currentPeople.filter(p => p.status !== "online").map(person => <button className="member-item offline" key={person.id} onClick={() => setModal("profile")}><Avatar person={person} size={34} /><span className="member-info"><b>{person.name}{person.staff && <StaffBadge />}</b><small>{person.activity}</small></span></button>)}
              </div>
            </aside>}
          </div>
        ) : nav === "friends" ? (
          <div className="directory-page"><div className="page-intro"><div><span className="eyebrow">ارتباطات شما</span><h1>آدم‌های خودت رو پیدا کن.</h1><p>دوستانت رو ببین، وضعیتشون رو دنبال کن و گفتگو رو شروع کن.</p></div><button className="primary-button" onClick={() => setModal("invite")}><UserPlus /> دعوت دوست</button></div>
            <div className="directory-tabs">{["همه", "آنلاین", "آفلاین"].map(value => <button key={value} className={friendTab === value ? "active" : ""} onClick={() => setFriendTab(value)}>{value}</button>)}</div>
            <div className="people-grid">{filtered.map(person => <article className="person-card" key={person.id}><div className="person-cover" style={{ "--person-color": person.color } as React.CSSProperties} /><Avatar person={person} size={56} /><h3>{person.name}{person.staff && <StaffBadge />}</h3><span className="person-handle">{person.handle}</span><Role name={person.role} /><p>{person.activity}</p><div className="person-actions"><button onClick={() => toast("گفتگو با " + person.name + " در نسخه نمایشی") }><MessageCircle /> پیام</button><button onClick={() => setModal("profile")}><User /> پروفایل</button></div></article>)}</div>
          </div>
        ) : nav === "discover" ? (
          <div className="directory-page"><div className="page-intro"><div><span className="eyebrow">جوامع تازه</span><h1>فضای بعدی تو منتظرته.</h1><p>انجمن‌هایی برای بازی، برنامه‌نویسی، هنر و گفتگو.</p></div></div>
            <div className="discover-grid">{[{ name: "گیمینگ فارسی", desc: "با هم بازی کنیم، تیم بسازیم و رقابت کنیم.", count: "۲٫۴ هزار عضو", color: "#6e8df0", icon: <Gamepad2 /> }, { name: "کدنویس‌ها", desc: "از اولین خط کد تا پروژه‌های بزرگ.", count: "۱٫۲ هزار عضو", color: "#47b9ed", icon: <Code2 /> }, { name: "کافه شبانه", desc: "گپ دوستانه، موسیقی و حال خوب.", count: "۸۶۰ عضو", color: "#b18af0", icon: <MessageCircle /> }].map(space => <article className="discover-card" key={space.name}><div className="discover-art" style={{ "--space-color": space.color } as React.CSSProperties}>{space.icon}</div><div className="discover-content"><h3>{space.name}</h3><p>{space.desc}</p><small>{space.count}</small><button className="primary-button" onClick={() => toast("پیوستن به انجمن در نسخه نمایشی است.")}>مشاهده انجمن <ChevronLeft /></button></div></article>)}</div>
          </div>
        ) : (
          <div className="directory-page"><div className="page-intro"><div><span className="eyebrow">حضور اجتماعی</span><h1>اتفاقات دنیای تو.</h1><p>بازی‌ها، گفتگوها و فعالیت‌های اخیر دوستانت.</p></div></div>
            <div className="activity-feed">{currentPeople.slice(1, 5).map((person, index) => <div className="activity-item" key={person.id}><Avatar person={person} /><div><b>{person.name}</b><p>{person.activity}</p><small>{index + 1} دقیقه پیش</small></div><Activity /></div>)}</div>
          </div>
        )}
      </section>

      {notice && <div className="toast"><Check />{notice}</div>}

      {modal && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModal(""); }}>
        <section className={"modal-card" + (modal === "settings" ? " settings-modal" : "")}>
          <IconButton label="بستن" onClick={() => setModal("")}><X /></IconButton>
          {modal === "profile" && <><div className="profile-cover"><span>پروفایل Bistcord</span></div><div className="profile-content"><div className="profile-avatar">DA<i className={"presence " + status} /></div>
            <div className="profile-title"><div><h2>{displayName}</h2><span>@{tag} · عضو از دسامبر ۲۰۲۶</span><div className="profile-badges"><StaffBadge /><span className="member-since">✦ عضو از دسامبر ۲۰۲۶</span></div></div><button className="primary-button" onClick={() => { setTab("پروفایل"); setModal("settings"); }}>ویرایش پروفایل</button></div>
            <div className="profile-status"><i className="status-dot online-dot" />{customStatus}</div><p className="profile-bio">{bio}</p>
            <div className="profile-stats"><div><b>۱۲</b><span>دوستان</span></div><div><b>۳</b><span>انجمن‌ها</span></div><div><b>۱۴</b><span>روز عضویت</span></div></div>
            <div className="profile-section"><h3>نقش‌ها</h3><div className="role-list"><Role name="بنیان‌گذار" /><Role name="توسعه‌دهنده" /></div></div>
            <div className="profile-section"><h3>درباره من</h3><p>علاقه‌مند به توسعه نرم‌افزار، بازی‌سازی و ساختن ابزارهای جدید.</p></div>
          </div></>}

          {modal === "settings" && <div className="settings-layout">
            <aside className="settings-nav"><div className="settings-brand"><BrandLogo size={34} /><div><b>تنظیمات بیستکورد</b><small>حساب و تجربه کاربری</small></div></div>
              {settingItems.map(item => <button key={item.label} className={tab === item.label ? "active" : ""} onClick={() => setTab(item.label)}>{item.icon}<span>{item.label}</span></button>)}
              <button className="logout-button" onClick={() => toast("خروج در نسخه نمایشی غیرفعال است.")}><LogOut /><span>خروج از حساب</span></button>
            </aside>
            <div className="settings-content"><div className="settings-heading"><span className="eyebrow">تنظیمات کاربری</span><h2>{tab}</h2><p>اطلاعات و تجربه حساب بیستکوردت رو مدیریت کن.</p></div>
              {(tab === "حساب من" || tab === "پروفایل") ? <>
                <div className="account-preview"><div className="profile-avatar small">DA</div><div><b>{displayName}</b><span>@{tag}</span><Role name="بنیان‌گذار" /></div><button className="outline-button" onClick={() => setModal("profile")}>نمایش پروفایل</button></div>
                <label className="field-label">نام نمایشی<input value={displayName} onChange={event => setDisplayName(event.target.value)} /></label>
                <label className="field-label">شناسه کاربری<input value={tag} onChange={event => setTag(event.target.value.replace(/[^a-zA-Z0-9_]/g, ""))} /></label>
                <label className="field-label">درباره من<textarea rows={3} value={bio} onChange={event => setBio(event.target.value)} /></label>
                <label className="field-label">وضعیت فعلی<input value={customStatus} onChange={event => setCustomStatus(event.target.value)} /></label>
                <div className="field-label">وضعیت حضور<div className="status-options">{(["online", "idle", "busy", "offline"] as Status[]).map(value => <button key={value} className={status === value ? "active" : ""} onClick={() => setStatus(value)}><i className={"presence " + value} />{value === "online" ? "آنلاین" : value === "idle" ? "بی‌کار" : value === "busy" ? "مزاحم نشو" : "نامرئی"}</button>)}</div></div>
                <button className="primary-button save-button" onClick={saveProfile}>ذخیره تغییرات <Check /></button>
              </> : tab === "ظاهر برنامه" ? <>
                <div className="setting-row"><div><b>پوسته برنامه</b><span>حالت نمایش دلخواهت رو انتخاب کن.</span></div><div className="theme-options"><button className={dark ? "active" : ""} onClick={() => setDark(true)}><Moon /> تیره</button><button className={!dark ? "active" : ""} onClick={() => setDark(false)}><Sun /> روشن</button></div></div>
                <div className="setting-row"><div><b>زبان برنامه</b><span>رابط کاربری فارسی و راست‌چین</span></div><span className="language-chip"><Globe2 /> فارسی (ایران)</span></div>
                <div className="setting-row"><div><b>چیدمان رابط</b><span>اندازه و فاصله اجزا</span></div><span className="language-chip">متعادل</span></div>
              </> : tab === "نقش‌ها و مجوزها" ? <div className="roles-editor"><h3>نقش‌های این انجمن</h3>{["بنیان‌گذار", "مدیر", "توسعه‌دهنده", "عضو"].map(role => <div className="role-editor-row" key={role}><Role name={role} /><span>{role === "بنیان‌گذار" ? "دسترسی کامل" : role === "مدیر" ? "مدیریت اعضا و کانال‌ها" : role === "توسعه‌دهنده" ? "مدیریت ابزارهای فنی" : "دسترسی پایه"}</span><button onClick={() => toast("ویرایش نقش در نسخه نمایشی فعال نیست.")}>•••</button></div>)}<button className="outline-button" onClick={() => toast("ساخت نقش جدید در نسخه نمایشی فعال نیست.")}><Plus /> ساخت نقش جدید</button></div>
              : <div className="settings-placeholder"><div><Shield /></div><h3>{tab}</h3><p>این بخش در نسخه نمایشی است و هنوز به سرور متصل نشده.</p></div>}
            </div>
          </div>}

          {modal === "members" && <><div className="simple-modal-head"><span className="eyebrow">مدیریت انجمن</span><h2>اعضای انجمن</h2><p>{currentPeople.length} عضو · {online} نفر آنلاین</p></div>{currentPeople.map(person => <div className="member-modal-row" key={person.id}><Avatar person={person} /><div><b>{person.name}{person.staff && <StaffBadge />}</b><small>{person.handle}</small></div><Role name={person.role} /><IconButton label="گزینه‌های عضو" onClick={() => toast("مدیریت عضو به سرور متصل نیست.")}><MoreHorizontal /></IconButton></div>)}</>}
          {modal === "invite" && <><div className="simple-modal-head"><span className="eyebrow">گسترش انجمن</span><h2>دوستاتو دعوت کن.</h2><p>لینک دعوت نمایشی انجمنت رو با بقیه به اشتراک بذار.</p></div><div className="invite-link"><span>bistcord.ir/invite/demo</span><button onClick={() => { navigator.clipboard?.writeText("https://bistcord.ir/invite/demo"); toast("لینک دعوت کپی شد."); }}>کپی لینک</button></div><div className="invite-foot"><Shield /> لینک دعوت نمایشی است و هنوز به سرور متصل نیست.</div></>}
          {modal === "create" && <><div className="simple-modal-head"><span className="eyebrow">فضای تازه</span><h2>کانال جدید بساز.</h2><p>یک نام برای کانال گفتگوی انجمن انتخاب کن.</p></div><label className="field-label modal-field">نام کانال<input value={newRoom} onChange={event => setNewRoom(event.target.value)} placeholder="مثلاً اخبار و اطلاعیه‌ها" /></label><button className="primary-button save-button" onClick={() => { if (newRoom.trim()) { setRooms(list => [...list, newRoom.trim()]); setRoom(newRoom.trim()); setNav("chat"); setNewRoom(""); setModal(""); toast("کانال به فهرست محلی اضافه شد."); } }}>ساخت کانال <Plus /></button></>}
        </section>
      </div>}
    </main>
  );
}
