"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import {
  Activity, AtSign, Bell, Bookmark, Bot, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Compass, Copy, Download, File, Gift, Hash,
  Headphones, Image, Inbox, Link2, Menu, MessageCircle, Mic, MoreHorizontal,
  Paperclip, Plus, Search, Send, Settings, Shield, Smile, Sparkles, Sticker,
  Users, Video, Volume2, Wifi, X, Phone, Pin, UserPlus, Gamepad2, Moon,
  Sun, Monitor, LogOut, CircleDot, Circle, Pencil, Trash2, SmilePlus
} from "lucide-react";

type Message = { id: number; name: string; avatar: string; color: string; time: string; text: string; own?: boolean };
type Channel = { id: string; name: string; type: "text" | "voice" };
type Server = { id: string; name: string; short: string; color: string };

const servers: Server[] = [
  { id: "home", name: "Direct Messages", short: "B", color: "#55c8f5" },
  { id: "design", name: "Design Lounge", short: "D", color: "#e5a65b" },
  { id: "gaming", name: "Gaming Hub", short: "G", color: "#8c78d8" },
  { id: "dev", name: "Developers", short: "⌘", color: "#55a98a" },
  { id: "music", name: "Music Room", short: "♫", color: "#d879a5" }
];

const initialMessages: Message[] = [
  { id: 1, name: "mika", avatar: "M", color: "#d58bba", time: "Today at 10:42 AM", text: "morning everyone! ☀️" },
  { id: 2, name: "Alex", avatar: "A", color: "#5b9bd5", time: "Today at 10:43 AM", text: "Hey hey! How's everyone doing?" },
  { id: 3, name: "you", avatar: "B", color: "#55c8f5", time: "Today at 10:45 AM", text: "Pretty good! Just checking out the new Bistcord space.", own: true },
  { id: 4, name: "mika", avatar: "M", color: "#d58bba", time: "Today at 10:47 AM", text: "The sky blue theme is actually so clean ✨" },
  { id: 5, name: "Jordan", avatar: "J", color: "#70a77a", time: "Today at 10:49 AM", text: "Agreed. Feels like a fresh breeze in here." },
  { id: 6, name: "Alex", avatar: "A", color: "#5b9bd5", time: "Today at 10:51 AM", text: "Anyone up for a game later? 🎮" }
];

const people = [
  { name: "Alex Morgan", status: "Playing Valorant", state: "online", avatar: "A", color: "#5b9bd5" },
  { name: "mika", status: "Listening to Spotify", state: "online", avatar: "M", color: "#d58bba" },
  { name: "Jordan", status: "Chilling", state: "idle", avatar: "J", color: "#70a77a" },
  { name: "Sam Rivera", status: "Do not disturb", state: "dnd", avatar: "S", color: "#c47b68" },
  { name: "Taylor", status: "Away", state: "idle", avatar: "T", color: "#9b88cf" }
];

const channelsByServer: Record<string, Channel[]> = {
  design: [{ id: "welcome", name: "welcome", type: "text" }, { id: "general", name: "general", type: "text" }, { id: "showcase", name: "showcase", type: "text" }, { id: "feedback", name: "feedback", type: "text" }, { id: "Lounge", name: "Lounge", type: "voice" }, { id: "Focus room", name: "Focus room", type: "voice" }],
  gaming: [{ id: "general", name: "general", type: "text" }, { id: "looking-for-group", name: "looking-for-group", type: "text" }, { id: "clips", name: "clips", type: "text" }, { id: "Squad voice", name: "Squad voice", type: "voice" }],
  dev: [{ id: "general", name: "general", type: "text" }, { id: "help", name: "help", type: "text" }, { id: "projects", name: "projects", type: "text" }, { id: "Code lounge", name: "Code lounge", type: "voice" }],
  music: [{ id: "general", name: "general", type: "text" }, { id: "now-playing", name: "now-playing", type: "text" }, { id: "Listening room", name: "Listening room", type: "voice" }]
};

function Avatar({ label, color, size = 38, online = false }: { label: string; color: string; size?: number; online?: boolean }) {
  return <span className="relative shrink-0 inline-flex items-center justify-center rounded-full font-semibold text-white" style={{ width: size, height: size, background: color, fontSize: size * .39 }}>
    {label}
    {online && <i className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-[3px] border-[#2b2d31] bg-[#23a55a]" />}
  </span>;
}

export default function Home() {
  const [serverId, setServerId] = useState("home");
  const [channel, setChannel] = useState("general");
  const [section, setSection] = useState("friends");
  const [friendTab, setFriendTab] = useState("Online");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState("");
  const [profile, setProfile] = useState("you");
  const [showMembers, setShowMembers] = useState(true);
  const [muted, setMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [settingsTab, setSettingsTab] = useState("My Account");
  const [darkMode, setDarkMode] = useState(true);
  const [requests, setRequests] = useState(["Morgan", "Chris"]);

  const currentServer = servers.find(s => s.id === serverId) || servers[0];
  const channels = channelsByServer[serverId] || [];
  const isHome = serverId === "home";
  const currentChannel = channels.find(c => c.id === channel);
  const filteredPeople = useMemo(() => people.filter(p => p.name.toLowerCase().includes(search.toLowerCase())), [search]);

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function sendMessage() {
    const value = draft.trim();
    if (!value) return;
    setMessages(old => [...old, { id: Date.now(), name: "you", avatar: "B", color: "#55c8f5", time: "Just now", text: value, own: true }]);
    setDraft("");
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  function changeServer(id: string) {
    setServerId(id);
    setSection(id === "home" ? "friends" : "channel");
    setChannel((channelsByServer[id] || [])[0]?.id || "general");
    setMobileMenu(false);
  }

  const navButton = (id: string, label: string, icon: React.ReactNode) => (
    <button onClick={() => { setSection(id); setMobileMenu(false); }} className={`nav-item flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left font-medium ${section === id ? "selected text-white" : "text-[#b5bac1]"}`}>
      {icon}<span>{label}</span>
    </button>
  );

  return (
    <main className={`flex h-[100dvh] w-full overflow-hidden ${darkMode ? "bg-[#313338] text-[#f2f3f5]" : "bg-[#f2f3f5] text-[#303338]"}`}>
      <aside className="z-30 flex w-[72px] shrink-0 flex-col items-center gap-2 overflow-y-auto bg-[#1e1f22] py-3">
        <button title="Direct messages" onClick={() => changeServer("home")} className={`server-icon relative flex h-12 w-12 items-center justify-center rounded-[17px] font-black text-[#102b39] ${serverId === "home" ? "active" : ""}`} style={{ background: "#55c8f5" }}>
          <MessageCircle size={25} strokeWidth={2.8} />
        </button>
        <div className="mx-auto h-[2px] w-8 rounded-full bg-[#35363c]" />
        {servers.slice(1).map(s => <button key={s.id} title={s.name} onClick={() => changeServer(s.id)} className={`server-icon relative flex h-12 w-12 items-center justify-center rounded-[17px] text-lg font-bold text-white ${serverId === s.id ? "active" : ""}`} style={{ background: s.color }}>{s.short}</button>)}
        <button onClick={() => setModal("Add a Server")} title="Add a server" className="server-icon flex h-12 w-12 items-center justify-center rounded-full bg-[#2b2d31] text-[#23a55a] hover:bg-[#23a55a] hover:text-white"><Plus size={25} /></button>
        <button onClick={() => setModal("Explore Discoverable Servers")} title="Explore servers" className="server-icon flex h-12 w-12 items-center justify-center rounded-full bg-[#2b2d31] text-[#23a55a] hover:bg-[#23a55a] hover:text-white"><Compass size={23} /></button>
        <div className="mt-auto flex flex-col gap-3 pb-1">
          <button onClick={() => setModal("Download Apps")} className="text-[#23a55a] hover:text-white" title="Download apps"><Download size={21} /></button>
        </div>
      </aside>

      <aside className={`${mobileMenu ? "flex" : "hidden"} absolute inset-y-0 left-[72px] z-20 w-[240px] flex-col bg-[#2b2d31] md:relative md:left-auto md:flex`}>
        <div className="flex h-12 items-center justify-between border-b border-[#202127] px-4 shadow-sm">
          <button onClick={() => setModal("Server Settings")} className="flex min-w-0 items-center gap-2 font-bold hover:text-white"><span className="truncate">{isHome ? "Find your people" : currentServer.name}</span><ChevronDown size={16} /></button>
          <button className="md:hidden" onClick={() => setMobileMenu(false)}><X size={18} /></button>
        </div>
        {isHome ? (
          <div className="flex-1 overflow-y-auto px-2 py-4">
            <div className="mb-4 px-2"><div className="relative"><Search className="absolute left-3 top-2.5 text-[#949ba4]" size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find or start a conversation" className="w-full rounded-md bg-[#1e1f22] py-2 pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#777d86]" /></div></div>
            {navButton("friends", "Friends", <Users size={20} />)}
            {navButton("nitro", "Nitro", <Sparkles size={20} />)}
            <div className="mb-2 mt-7 flex items-center justify-between px-2 text-[11px] font-bold uppercase tracking-wide text-[#949ba4]"><span>Direct Messages</span><button onClick={() => setModal("New Message")}><Plus size={16} /></button></div>
            {filteredPeople.map(p => <button key={p.name} onClick={() => { setProfile(p.name); setSection("dm"); }} className={`nav-item flex w-full items-center gap-3 rounded-md px-2 py-2 text-left ${section === "dm" && profile === p.name ? "selected" : "text-[#b5bac1]"}`}><Avatar label={p.avatar} color={p.color} size={34} online={p.state === "online"} /><span className="min-w-0 flex-1 truncate font-medium">{p.name}</span><span className="text-[10px] text-[#949ba4]"> </span></button>)}
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-2 py-3">
            <button onClick={() => { setSection("channel"); setChannel("general"); }} className="nav-item mb-1 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[#b5bac1]"><Users size={20} />Overview</button>
            <div className="mb-2 mt-5 flex items-center justify-between px-2 text-[11px] font-bold uppercase tracking-wide text-[#949ba4]"><span>Text Channels</span><button onClick={() => setModal("Create Channel")}><Plus size={16} /></button></div>
            {channels.filter(c => c.type === "text").map(c => <button key={c.id} onClick={() => { setChannel(c.id); setSection("channel"); }} className={`channel-row flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left ${channel === c.id && section === "channel" ? "selected text-white" : "text-[#949ba4]"}`}><Hash size={18} /><span className="truncate">{c.name}</span></button>)}
            <div className="mb-2 mt-6 flex items-center justify-between px-2 text-[11px] font-bold uppercase tracking-wide text-[#949ba4]"><span>Voice Channels</span><button onClick={() => setModal("Create Channel")}><Plus size={16} /></button></div>
            {channels.filter(c => c.type === "voice").map(c => <button key={c.id} onClick={() => { setChannel(c.id); setSection("voice"); }} className="channel-row flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[#949ba4]"><Volume2 size={17} /><span>{c.name}</span></button>)}
          </div>
        )}
        <div className="flex h-[54px] items-center gap-2 bg-[#232428] px-2">
          <Avatar label="B" color="#55c8f5" size={32} online />
          <button onClick={() => setModal("My Profile")} className="min-w-0 flex-1 text-left"><div className="truncate text-xs font-bold">DeathAmir</div><div className="truncate text-[10px] text-[#b5bac1]">#0001</div></button>
          <button title="Mute" onClick={() => setMuted(!muted)} className={`rounded p-1.5 hover:bg-[#3b3d44] ${muted ? "text-red-400" : "text-[#b5bac1]"}`}><Mic size={17} /></button>
          <button title="Deafen" onClick={() => setDeafened(!deafened)} className={`rounded p-1.5 hover:bg-[#3b3d44] ${deafened ? "text-red-400" : "text-[#b5bac1]"}`}><Headphones size={17} /></button>
          <button title="User settings" onClick={() => setModal("User Settings")} className="rounded p-1.5 text-[#b5bac1] hover:bg-[#3b3d44]"><Settings size={17} /></button>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col bg-[#313338]">
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#26272d] px-3 shadow-sm">
          <div className="flex min-w-0 items-center gap-2">
            <button className="text-[#b5bac1] md:hidden" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={20} /></button>
            {section === "friends" ? <Users size={22} className="text-[#b5bac1]" /> : section === "dm" ? <MessageCircle size={21} className="text-[#b5bac1]" /> : section === "voice" ? <Volume2 size={21} className="text-[#b5bac1]" /> : <Hash size={22} className="text-[#b5bac1]" />}
            <span className="truncate font-bold">{section === "friends" ? "Friends" : section === "dm" ? profile : section === "nitro" ? "Nitro" : section === "voice" ? channel : channel}</span>
            {section === "channel" && <span className="hidden text-xs text-[#949ba4] sm:inline">| A place to hang out and chat</span>}
          </div>
          <div className="flex items-center gap-3 text-[#b5bac1]">
            <button title="Start a voice call" onClick={() => notify("Demo call — no connection configured")} className="hidden hover:text-white sm:block"><Phone size={19} /></button>
            <button title="Start a video call" onClick={() => notify("Demo video — no connection configured")} className="hidden hover:text-white sm:block"><Video size={20} /></button>
            <button title="Pinned messages" onClick={() => setModal("Pinned Messages")} className="hover:text-white"><Pin size={19} /></button>
            <button title="Toggle member list" onClick={() => setShowMembers(!showMembers)} className={showMembers ? "text-white" : "hover:text-white"}><Users size={20} /></button>
            <div className="relative hidden w-[min(22vw,144px)] sm:block"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search" className="w-full rounded bg-[#1e1f22] py-1.5 pl-2 pr-7 text-xs outline-none placeholder:text-[#949ba4]" /><Search size={14} className="absolute right-2 top-1.5" /></div>
            <button title="Inbox" onClick={() => setModal("Inbox")} className="hover:text-white"><Inbox size={19} /></button>
            <button title="Help" onClick={() => setModal("Help")} className="hover:text-white"><CircleHelp size={19} /></button>
          </div>
        </header>

        {section === "friends" ? (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b border-[#26272d] px-5 py-4">
              <Users size={21} className="text-[#b5bac1]" /><span className="mr-3 font-bold">Friends</span>
              {["Online", "All", "Pending", "Add Friend"].map(t => <button key={t} onClick={() => setFriendTab(t)} className={`rounded px-3 py-1.5 text-sm ${friendTab === t ? t === "Add Friend" ? "bg-[#248046] text-white" : "bg-[#404249] text-white" : "text-[#b5bac1] hover:bg-[#393b42]"}`}>{t}</button>)}
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {friendTab === "Add Friend" ? <div className="max-w-2xl"><h2 className="mb-2 text-xl font-bold">ADD FRIEND</h2><p className="mb-5 text-sm text-[#b5bac1]">You can add friends with their Bistcord username.</p><div className="flex rounded-lg border border-[#1e1f22] bg-[#1e1f22] p-1.5 focus-within:border-[#55c8f5]"><input id="friend-name" placeholder="You can add friends with a username" className="min-w-0 flex-1 bg-transparent px-2 outline-none" /><button onClick={() => { const el = document.getElementById("friend-name") as HTMLInputElement; if (el.value.trim()) { notify("Friend request sent (demo)"); el.value = ""; } }} className="rounded-md bg-[#248046] px-4 py-2 font-medium text-white hover:bg-[#1a6336]">Send Friend Request</button></div></div> :
              friendTab === "Pending" ? <><h3 className="mb-3 text-xs font-bold uppercase text-[#949ba4]">Pending — {requests.length}</h3>{requests.map(n => <div key={n} className="flex items-center justify-between border-t border-[#3b3d44] py-3"><span>{n}</span><div className="flex gap-2"><button onClick={() => setRequests(r => r.filter(x => x !== n))} className="rounded bg-[#248046] px-3 py-1.5 text-xs">Accept</button><button onClick={() => setRequests(r => r.filter(x => x !== n))} className="rounded bg-[#1e1f22] px-3 py-1.5 text-xs">Ignore</button></div></div>)}</> :
              <><div className="mb-3 text-xs font-bold uppercase text-[#949ba4]">{friendTab === "Online" ? "Online" : "All Friends"} — {people.filter(p => friendTab === "All" || p.state === "online").length}</div>{people.filter(p => friendTab === "All" || p.state === "online").map(p => <div key={p.name} className="group flex items-center justify-between border-t border-[#3b3d44] py-3"><div className="flex items-center gap-3"><Avatar label={p.avatar} color={p.color} size={38} online={p.state === "online"} /><div><div className="font-medium">{p.name}</div><div className="text-xs text-[#949ba4]">{p.status}</div></div></div><div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"><button onClick={() => { setProfile(p.name); setSection("dm"); }} className="rounded-full bg-[#232428] p-2 text-[#b5bac1] hover:text-white"><MessageCircle size={17} /></button><button onClick={() => notify("More options")} className="rounded-full bg-[#232428] p-2 text-[#b5bac1] hover:text-white"><MoreHorizontal size={17} /></button></div></div>)}</>}
            </div>
          </div>
        ) : section === "nitro" ? <div className="flex flex-1 items-center justify-center p-8 text-center"><div className="max-w-md"><Sparkles size={48} className="mx-auto mb-4 text-[#55c8f5]" /><h2 className="mb-2 text-2xl font-bold">A little more of everything</h2><p className="mb-5 text-[#b5bac1]">This is a local UI preview. Nitro features are not connected.</p><button onClick={() => notify("Coming soon in this demo")} className="rounded-md bg-[#55c8f5] px-5 py-2.5 font-bold text-[#102b39]">Explore Nitro</button></div></div> :
        section === "voice" ? <div className="flex flex-1 items-center justify-center text-center"><div><div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#55c8f5]/10 text-[#55c8f5]"><Volume2 size={38} /></div><h2 className="mb-2 text-xl font-bold">{channel}</h2><p className="mb-4 text-[#b5bac1]">Voice channels are preview-only in this demo.</p><button onClick={() => notify("Voice connection is disabled in demo mode")} className="rounded bg-[#248046] px-5 py-2.5 font-semibold">Join Voice</button></div></div> :
        section === "dm" ? <div className="flex min-h-0 flex-1 flex-col"><div className="flex flex-1 items-center justify-center"><div className="text-center"><Avatar label={people.find(p => p.name === profile)?.avatar || "A"} color={people.find(p => p.name === profile)?.color || "#5b9bd5"} size={78} /><h2 className="mt-4 text-2xl font-bold">{profile}</h2><p className="mt-1 text-sm text-[#b5bac1]">This is the beginning of your direct message history.</p><button onClick={() => setSection("friends")} className="mt-4 text-sm text-[#55c8f5] hover:underline">Back to Friends</button></div></div><div className="px-5 pb-6"><div className="flex items-center gap-3 rounded-lg bg-[#383a40] px-4 py-3"><Plus size={20} className="text-[#b5bac1]" /><input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKey} placeholder={`Message @${profile}`} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#949ba4]" /><button onClick={sendMessage}><Send size={19} className="text-[#55c8f5]" /></button></div></div></div> :
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-4 pb-4 pt-5 sm:px-5">
              <div className="mb-7 mt-auto"><div className="mb-4 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#41444c]"><Hash size={38} className="text-[#b5bac1]" /></div><h1 className="mb-1 text-3xl font-bold">Welcome to #{channel}!</h1><p className="text-[#b5bac1]">This is the start of the #{channel} channel.</p></div>
              {messages.map(m => <div key={m.id} className="group relative flex gap-4 rounded px-1 py-2 hover:bg-[#2e3035]"><Avatar label={m.avatar} color={m.color} size={40} /><div className="min-w-0 flex-1"><div className="mb-1 flex flex-wrap items-baseline gap-2"><span className={`font-semibold ${m.own ? "text-[#70c9ed]" : "text-white"}`}>{m.name === "you" ? "DeathAmir" : m.name}</span><span className="text-[10px] text-[#949ba4]">{m.time}</span></div><p className="whitespace-pre-wrap break-words leading-relaxed text-[#dbdee1]">{m.text}</p></div><div className="absolute -top-3 right-2 hidden rounded-md border border-[#202127] bg-[#313338] p-1 shadow-lg group-hover:flex"><button onClick={() => notify("Reaction added (demo)")} className="rounded p-1.5 text-[#b5bac1] hover:bg-[#404249]"><SmilePlus size={17} /></button><button onClick={() => notify("Message options")} className="rounded p-1.5 text-[#b5bac1] hover:bg-[#404249]"><MoreHorizontal size={17} /></button></div></div>)}
            </div>
            <div className="px-4 pb-6 sm:px-5"><div className="flex items-end gap-3 rounded-lg bg-[#383a40] px-3 py-3"><button onClick={() => setModal("Add to Message")} className="mb-0.5 text-[#b5bac1] hover:text-white"><Plus size={22} /></button><textarea value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKey} rows={1} placeholder={`Message #${channel}`} className="message-input max-h-32 min-h-6 flex-1 bg-transparent leading-6 text-white placeholder:text-[#949ba4]" /><div className="mb-0.5 flex items-center gap-3 text-[#b5bac1]"><button title="Gift" onClick={() => setModal("Send a Gift")} className="hidden hover:text-white sm:block"><Gift size={20} /></button><button title="GIF" onClick={() => notify("GIF picker is a demo placeholder")} className="hidden hover:text-white sm:block"><Sticker size={20} /></button><button title="Emoji" onClick={() => setDraft(d => d + " 😊")} className="hover:text-white"><Smile size={20} /></button><button title="Send" onClick={sendMessage} className="text-[#55c8f5] hover:text-white"><Send size={20} /></button></div></div></div>
          </div>
          {showMembers && <aside className="hidden w-[220px] shrink-0 overflow-y-auto bg-[#2b2d31] px-3 py-5 lg:block"><div className="mb-3 text-xs font-bold uppercase text-[#949ba4]">Online — 3</div>{people.filter(p => p.state === "online").map(p => <button key={p.name} onClick={() => { setProfile(p.name); setSection("dm"); }} className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-[#35373c]"><Avatar label={p.avatar} color={p.color} size={32} online /><div className="min-w-0"><div className="truncate text-sm font-medium">{p.name}</div><div className="truncate text-[10px] text-[#949ba4]">{p.status}</div></div></button>)}<div className="mb-3 mt-6 text-xs font-bold uppercase text-[#949ba4]">Offline — 2</div>{people.filter(p => p.state !== "online").map(p => <div key={p.name} className="flex items-center gap-3 px-2 py-2 opacity-50"><Avatar label={p.avatar} color={p.color} size={32} /><span>{p.name}</span></div>)}</aside>}
        </div>}
      </section>

      {notice && <div className="glass-shadow fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[#484b54] bg-[#1e1f22] px-5 py-3 text-sm shadow-xl">{notice}</div>}
      {modal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4" onMouseDown={e => { if (e.target === e.currentTarget) setModal(""); }}><div className="glass-shadow w-full max-w-[440px] overflow-hidden rounded-xl bg-[#313338]"><div className="flex items-center justify-between border-b border-[#24252a] px-5 py-4"><h2 className="text-lg font-bold">{modal}</h2><button onClick={() => setModal("")} className="text-[#b5bac1] hover:text-white"><X size={20} /></button></div><div className="p-5">
        {modal === "User Settings" ? <div className="flex gap-4"><div className="w-32 shrink-0 space-y-1">{["My Account", "Profiles", "Privacy", "Notifications", "Appearance", "Voice & Video"].map(t => <button key={t} onClick={() => setSettingsTab(t)} className={`w-full rounded px-2 py-2 text-left text-xs ${settingsTab === t ? "bg-[#404249] text-white" : "text-[#b5bac1] hover:bg-[#393b42]"}`}>{t}</button>)}</div><div className="min-w-0 flex-1"><h3 className="mb-3 font-bold">{settingsTab}</h3>{settingsTab === "My Account" ? <><Avatar label="B" color="#55c8f5" size={58} /><p className="mt-3 font-bold">DeathAmir</p><p className="text-xs text-[#b5bac1]">#0001</p><button onClick={() => notify("Profile editor is a demo")} className="mt-4 rounded bg-[#55c8f5] px-3 py-2 text-xs font-bold text-[#102b39]">Edit User Profile</button></> : settingsTab === "Appearance" ? <><p className="mb-3 text-sm text-[#b5bac1]">Theme</p><button onClick={() => setDarkMode(!darkMode)} className="flex w-full items-center justify-between rounded bg-[#232428] p-3 text-sm"><span>{darkMode ? "Dark theme" : "Light theme"}</span>{darkMode ? <Moon size={18} /> : <Sun size={18} />}</button><p className="mt-3 text-xs text-[#949ba4]">Sky blue accent is part of Bistcord.</p></> : <p className="text-sm text-[#b5bac1]">These settings are local preview controls.</p>}</div></div> :
        <><p className="mb-5 text-sm leading-relaxed text-[#b5bac1]">{modal === "My Profile" ? "Your Bistcord profile. This demo session is stored locally in the page." : modal === "Create Channel" ? "Create a channel in this demo workspace." : modal === "Add a Server" ? "Create a new server space or explore the demo communities." : modal === "Explore Discoverable Servers" ? "Discover communities. Server discovery is preview-only." : "This is a local preview. No network connection or external account is used."}</p>{modal === "Create Channel" && <input id="channel-name" placeholder="new-channel" className="mb-4 w-full rounded bg-[#1e1f22] px-3 py-2 outline-none focus:ring-1 focus:ring-[#55c8f5]" />}{modal === "My Profile" && <div className="flex items-center gap-3 rounded-lg bg-[#232428] p-3"><Avatar label="B" color="#55c8f5" size={48} /><div><div className="font-bold">DeathAmir</div><div className="text-xs text-[#b5bac1]">#0001 · Online</div></div></div>}<button onClick={() => { if (modal === "Create Channel") { const el = document.getElementById("channel-name") as HTMLInputElement; if (el?.value.trim()) { notify("Channel created in demo"); } } else notify("This feature is preview-only"); setModal(""); }} className="mt-4 w-full rounded-md bg-[#55c8f5] py-2.5 font-bold text-[#102b39] hover:bg-[#79d7fb]">Got it</button></>}
      </div></div></div>}
      <div className="pointer-events-none fixed bottom-2 right-3 z-10 rounded bg-[#1e1f22]/80 px-2 py-1 text-[9px] text-[#777d86]">BISTCORD PREVIEW · NOT CONNECTED</div>
    </main>
  );
}