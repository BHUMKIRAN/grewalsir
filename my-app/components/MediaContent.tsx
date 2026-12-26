"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Heart, MessageCircle, Play, Share2 } from "lucide-react";

const news = [
  { category: "Community", date: "Local update", title: "Listening to residents across Wolverhampton", text: "Sharing conversations with local people and hearing what would make the biggest difference in their neighbourhoods.", image: "/galllery1.jpeg", alt: "Harry Grewal meeting local community members" },
  { category: "Neighbourhoods", date: "Local update", title: "Working together for cleaner streets", text: "Residents have a right to feel proud of their streets. I’m raising local concerns and supporting practical action to keep shared spaces welcoming.", image: "/gallery2.jpeg", alt: "Community members gathered at a local event" },
  { category: "Opportunity", date: "Community story", title: "Backing opportunity for the next generation", text: "Young people should be able to find the skills, support and pathways that help them build a future here in Wolverhampton.", image: "/blog1.jpeg", alt: "Local campaign artwork" },
  { category: "In the community", date: "Latest story", title: "A city shaped by the people who call it home", text: "From local businesses to community groups, Wolverhampton’s strength comes from people working together and looking out for one another.", image: "/gallery3.jpeg", alt: "Harry Grewal speaking with a resident" },
  { category: "Community", date: "More news", title: "Making time for the issues that matter locally", text: "Every conversation helps build a clearer picture of what residents need and where local attention is most needed.", image: "/gallery4.jpeg", alt: "Harry Grewal at a community gathering" },
  { category: "Our city", date: "More news", title: "Celebrating Wolverhampton’s community spirit", text: "Our city is at its best when neighbours, volunteers and local organisations have the support to make good things happen.", image: "/gallery5.jpeg", alt: "Community members at an event" },
  { category: "Local voices", date: "More news", title: "Your ideas belong in the conversation", text: "I want residents to feel heard and to know how their feedback is being followed up. Keep sharing what you would like to see change.", image: "/gallery6.jpeg", alt: "Harry Grewal meeting a local resident" },
  { category: "Wolverhampton", date: "More news", title: "Pride in every neighbourhood", text: "A city we are proud of is built street by street, through care for our public spaces and support for local people.", image: "/vision.jpeg", alt: "Harry Grewal" },
];

const gallery = [
  { title: "Meeting our neighbours", image: "/galllery1.jpeg", alt: "Harry Grewal meeting local community members" },
  { title: "Community conversations", image: "/gallery2.jpeg", alt: "Community members gathered at a local event" },
  { title: "Out and about in Wolverhampton", image: "/gallery3.jpeg", alt: "Harry Grewal speaking with a resident" },
  { title: "People make our city", image: "/gallery4.jpeg", alt: "Harry Grewal with a community supporter" },
  { title: "Local events, local voices", image: "/gallery5.jpeg", alt: "Community members at an event" },
  { title: "Working together", image: "/gallery6.jpeg", alt: "Harry Grewal meeting a local resident" },
  { title: "Community spirit", image: "/gallery7.jpeg", alt: "Local campaign poster" },
  { title: "A city with ambition", image: "/vision.jpeg", alt: "Harry Grewal" },
];

const stories = [
  { tag: "Listening", title: "A stronger Wolverhampton starts with listening", text: "Good local representation begins by hearing directly from the people who live and work in our neighbourhoods." },
  { tag: "Safer neighbourhoods", title: "Working together for safer streets", text: "Residents deserve to feel safe in their streets, parks and the places they use every day." },
  { tag: "Local opportunity", title: "Backing opportunity across our city", text: "Young people, local employers and independent businesses all have a part in Wolverhampton’s future." },
  { tag: "Community", title: "The people and places that bring us together", text: "Local groups and volunteers help make our neighbourhoods more connected, welcoming and resilient." },
];

// Add real post URLs here. The supported TikTok and YouTube links are embedded as playable videos.
const videos = [
  { platform: "TikTok", title: "TikTok player test", url: "https://www.tiktok.com/@scout2015/video/6718335390845095173" },
  { platform: "YouTube", title: "Stories from across Wolverhampton", url: "" },
  { platform: "TikTok", title: "What residents are telling me", url: "" },
];

const posts = [
  { text: "Good to spend time listening to residents and hearing the ideas they have for our neighbourhoods. Thank you to everyone who stopped to share their thoughts.", likes: 24, comments: ["Great to see you out listening.", "Please keep us updated on local issues."] },
  { text: "A cleaner, safer and more welcoming Wolverhampton takes all of us. I’ll keep working with residents and local groups to make sure concerns are heard.", likes: 18, comments: ["Our community deserves this.", "Thanks for your support."] },
];

function getVideoEmbed(url: string, platform: string) {
  if (platform === "YouTube") {
    const id = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([^?&/]+)/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}?playsinline=1` : "";
  }
  const id = url.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/)?.[1] ?? url.match(/tiktok\.com\/.*?(\d{15,})/)?.[1];
  return id ? `https://www.tiktok.com/player/v1/${id}?music_info=1&description=1` : "";
}

export default function MediaContent() {
  const [showMoreNews, setShowMoreNews] = useState(false);
  const [showMoreGallery, setShowMoreGallery] = useState(false);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  return (
    <main className="bg-[#f6f8f5]">
      <section className="relative isolate overflow-hidden bg-[#103d2b] text-white">
        <div aria-hidden="true" className="absolute -right-20 -top-40 -z-10 size-[34rem] rounded-full border border-white/10" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a8d4ae]">News · Stories · Community</p>
          <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">From around<br /><span className="text-[#a8d4ae]">Wolverhampton.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">Updates, moments and stories from the people and places that make our city.</p>
        </div>
      </section>

      <section id="news" aria-labelledby="news-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <SectionHeading eyebrow="The latest" title="News and updates" id="news-heading" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {news.slice(0, showMoreNews ? news.length : 4).map((item) => <article key={item.title} className="overflow-hidden rounded-xl border border-[#e5ebe4] bg-white shadow-sm">
            <div className="relative aspect-[16/10] bg-[#e8eee8]"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" /></div>
            <div className="p-4"><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087638]">{item.category} <span className="px-1 text-slate-300">·</span> {item.date}</p><h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#15243a]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p><Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#087638] hover:underline">Talk to Harry <ArrowRight size={15} /></Link></div>
          </article>)}
        </div>
        <MoreButton expanded={showMoreNews} onClick={() => setShowMoreNews(!showMoreNews)} label="news stories" />
      </section>

      <section id="gallery" aria-labelledby="gallery-heading" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The people and places" title="Gallery and stories" id="gallery-heading" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {gallery.slice(0, showMoreGallery ? gallery.length : 4).map((item, index) => <figure key={item.title} className={`relative m-0 aspect-[4/3] overflow-hidden rounded-lg bg-[#e8eee8] ${index === 0 && showMoreGallery ? "sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-72" : ""}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 35vw, 25vw" className="object-cover transition-transform duration-300 hover:scale-[1.03]" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8 text-sm font-semibold text-white">{item.title}</figcaption></figure>)}
            </div>
            <div className="space-y-3">
              {stories.slice(0, showMoreGallery ? stories.length : 3).map((story) => <article key={story.title} className="rounded-xl border border-[#e5ebe4] bg-[#fbfcfa] p-4 sm:p-5"><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087638]">{story.tag}</p><h3 className="mt-1 font-serif text-lg font-bold text-[#15243a]">{story.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{story.text}</p></article>)}
            </div>
          </div>
          <MoreButton expanded={showMoreGallery} onClick={() => setShowMoreGallery(!showMoreGallery)} label="gallery photos and stories" />
        </div>
      </section>

      <section id="videos" aria-labelledby="videos-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <SectionHeading eyebrow="Watch" title="Short videos" id="videos-heading" />
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">TikTok and YouTube videos can play here. Add a public video link in the <code className="rounded bg-white px-1.5 py-0.5 text-xs">videos</code> list in MediaContent to show it.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => { const embed = getVideoEmbed(video.url, video.platform); return <article key={video.title} className="overflow-hidden rounded-2xl border border-[#e5ebe4] bg-white shadow-sm"><div className="relative aspect-[9/13] bg-[#15243a]">{embed ? <iframe src={embed} title={video.title} className="absolute inset-0 size-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"><span className="grid size-14 place-items-center rounded-full border border-white/30 bg-white/10"><Play size={22} fill="currentColor" /></span><p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#a8d4ae]">{video.platform}</p><h3 className="mt-2 font-serif text-xl font-bold">{video.title}</h3><p className="mt-3 text-sm leading-6 text-white/65">Video link will appear here when added.</p></div>}</div><div className="p-4"><p className="text-sm font-semibold text-[#15243a]">{video.title}</p><p className="mt-1 text-xs text-slate-500">{video.platform} video</p></div></article>; })}
        </div>
      </section>

      <section id="social" aria-labelledby="social-heading" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Join the conversation" title="Community posts" id="social-heading" /><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">A few updates from the conversation. Like a post or see what people are saying.</p>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">{posts.map((post, index) => { const liked = likedPosts.includes(index); return <article key={post.text} className="rounded-2xl border border-[#e5ebe4] bg-[#fbfcfa] p-5 sm:p-6"><div className="flex items-center gap-3"><div className="grid size-11 place-items-center rounded-full bg-[#eaf3eb] font-serif text-lg font-bold text-[#087638]">HG</div><div><h3 className="text-sm font-bold text-[#15243a]">Harry Grewal</h3><p className="text-xs text-slate-500">Wolverhampton · Community update</p></div><span aria-label="Facebook post" className="ml-auto grid size-7 place-items-end rounded-full bg-[#1877f2] pr-1 text-lg font-bold leading-6 text-white">f</span></div><p className="mt-4 text-sm leading-6 text-[#364152]">{post.text}</p><div className="mt-4 flex items-center justify-between border-b border-[#e5ebe4] pb-3 text-xs text-slate-500"><span>{post.likes + (liked ? 1 : 0)} likes</span><span>{post.comments.length} comments</span></div><div className="flex gap-2 border-b border-[#e5ebe4] py-2"><button type="button" aria-pressed={liked} onClick={() => setLikedPosts((current) => liked ? current.filter((id) => id !== index) : [...current, index])} className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition hover:bg-[#edf3ed] ${liked ? "text-[#087638]" : "text-slate-600"}`}><Heart size={17} fill={liked ? "currentColor" : "none"} /> {liked ? "Liked" : "Like"}</button><button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-[#edf3ed]"><MessageCircle size={17} /> Comment</button><button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-[#edf3ed]"><Share2 size={17} /> Share</button></div><div className="space-y-2 pt-3">{post.comments.map((comment) => <p key={comment} className="rounded-xl bg-white px-3 py-2 text-sm text-slate-600"><span className="font-semibold text-[#15243a]">Community member </span>{comment}</p>)}</div></article>; })}</div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10"><div><h2 className="font-serif text-2xl font-bold text-[#15243a]">Have a story or local update to share?</h2><p className="mt-2 text-sm text-slate-600">Get in touch and let’s help more people hear about what’s happening in your community.</p></div><Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#087638] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#075d2d]">Get in touch <ArrowRight size={16} /></Link></section>
    </main>
  );
}

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">{eyebrow}</p><h2 id={id} className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#15243a] sm:text-4xl">{title}</h2></div>;
}

function MoreButton({ expanded, onClick, label }: { expanded: boolean; onClick: () => void; label: string }) {
  return <div className="mt-7 text-center"><button type="button" onClick={onClick} aria-expanded={expanded} className="inline-flex items-center gap-2 rounded-full border border-[#087638] px-5 py-2.5 text-sm font-semibold text-[#087638] transition hover:bg-[#087638] hover:text-white">{expanded ? "Show less" : `More ${label}`} <ArrowRight size={15} className={expanded ? "rotate-[-90deg]" : "rotate-90"} /></button></div>;
}
