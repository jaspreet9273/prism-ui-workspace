"use client";
import { Avatar, AvatarGroup } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const avatarProps: PropDef[] = [
  { name: "src", type: "string", description: "Image source URL." },
  { name: "alt", type: "string", default: '""', description: "Alt text. Pass empty string for decorative avatars where the name is shown nearby." },
  { name: "initials", type: "string", description: "Fallback initials shown when image is absent or fails." },
  { name: "size", type: '"xs"|"sm"|"md"|"lg"|"xl"|"2xl"', default: '"md"', description: "Avatar diameter." },
  { name: "shape", type: '"circle"|"square"', default: '"circle"', description: "Avatar border radius." },
  { name: "status", type: '"online"|"offline"|"busy"|"away"', description: "Status dot indicator." },
  { name: "statusLabel", type: "string", description: "Accessible label for the status dot — e.g. 'Jane is online'." },
];

const groupProps: PropDef[] = [
  { name: "max", type: "number", default: "4", description: "Maximum avatars before showing overflow count." },
  { name: "direction", type: '"ltr"|"rtl"', default: '"ltr"', description: "Stack direction." },
];

const defaultCode = `<Avatar src="/jane.jpg" alt="Jane Smith" />`;
const initialsCode = `<Avatar initials="JD" alt="Jane Doe" />`;
const sizesCode = `<Avatar initials="JD" alt="Jane Doe" size="xs" />
<Avatar initials="JD" alt="Jane Doe" size="sm" />
<Avatar initials="JD" alt="Jane Doe" size="md" />
<Avatar initials="JD" alt="Jane Doe" size="lg" />
<Avatar initials="JD" alt="Jane Doe" size="xl" />
<Avatar initials="JD" alt="Jane Doe" size="2xl" />`;
const statusCode = `<Avatar initials="AL" alt="Alice" status="online"  statusLabel="Alice is online" />
<Avatar initials="BO" alt="Bob"   status="busy"   statusLabel="Bob is busy" />
<Avatar initials="CA" alt="Carol" status="away"   statusLabel="Carol is away" />
<Avatar initials="DX" alt="Dave"  status="offline" statusLabel="Dave is offline" />`;
const groupCode = `<AvatarGroup max={3}>
  <Avatar src="/alice.jpg" alt="Alice" />
  <Avatar src="/bob.jpg"   alt="Bob" />
  <Avatar src="/carol.jpg" alt="Carol" />
  <Avatar src="/dave.jpg"  alt="Dave" />
  <Avatar src="/eve.jpg"   alt="Eve" />
</AvatarGroup>`;

const people = [
  { name: "Alice",   initials: "AL", color: "#6366f1" },
  { name: "Bob",     initials: "BO", color: "#0891b2" },
  { name: "Carol",   initials: "CA", color: "#059669" },
  { name: "Dave",    initials: "DX", color: "#e11d48" },
  { name: "Eve",     initials: "EV", color: "#d97706" },
  { name: "Frank",   initials: "FR", color: "#7c3aed" },
];

export default function AvatarPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Avatar"
        badge="Stable"
        description="User image with initials and icon fallback cascade. Supports status dots and AvatarGroup with overflow count."
      />

      <CodeBlock code={`import { Avatar, AvatarGroup } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Image</h2>
      <ComponentPreview
        code={defaultCode}
        preview={<Avatar src="https://i.pravatar.cc/150?u=jane" alt="Jane Smith" size="lg" />}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Initials fallback</h2>
      <ComponentPreview
        code={initialsCode}
        preview={
          <div className="flex gap-3">
            {people.slice(0,4).map((p) => (
              <Avatar key={p.name} initials={p.initials} alt={p.name} size="lg" />
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Sizes</h2>
      <ComponentPreview
        code={sizesCode}
        preview={
          <div className="flex items-end gap-3">
            {(["xs","sm","md","lg","xl","2xl"] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-1.5">
                <Avatar initials="JD" alt="Jane Doe" size={s} />
                <span className="text-xs text-[var(--text-muted)]">{s}</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Shapes</h2>
      <ComponentPreview
        code={`<Avatar initials="JD" alt="Jane" shape="circle" size="lg" />
<Avatar initials="JD" alt="Jane" shape="square" size="lg" />`}
        preview={
          <div className="flex gap-6 items-center">
            <div className="flex flex-col items-center gap-2">
              <Avatar initials="JD" alt="Jane Doe" shape="circle" size="xl" />
              <span className="text-xs text-[var(--text-muted)]">circle</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar initials="JD" alt="Jane Doe" shape="square" size="xl" />
              <span className="text-xs text-[var(--text-muted)]">square</span>
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Status</h2>
      <ComponentPreview
        code={statusCode}
        preview={
          <div className="flex gap-6">
            {(["online","busy","away","offline"] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Avatar initials={s.slice(0,2).toUpperCase()} alt={s} size="lg" status={s} statusLabel={`User is ${s}`} />
                <span className="text-xs text-[var(--text-muted)]">{s}</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">AvatarGroup</h2>
      <ComponentPreview
        code={groupCode}
        preview={
          <AvatarGroup max={4}>
            {people.map((p) => (
              <Avatar key={p.name} initials={p.initials} alt={p.name} size="md" />
            ))}
          </AvatarGroup>
        }
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Avatar props</h2>
      <PropsTable props={avatarProps} />
      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">AvatarGroup props</h2>
      <PropsTable props={groupProps} />

      <Callout variant="info" title="Decorative vs meaningful avatars">
        If the person's name is displayed next to the avatar, pass alt="" — the image is decorative.
        If the avatar is the only representation of the person, use alt="Jane Smith".
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Pass alt='' when the person's name appears nearby — avoids double announcement." },
        { type: "do", text: "Always provide statusLabel when using status — 'Jane is online' not just 'online'." },
        { type: "do", text: "Keep initials to 2 characters max." },
        { type: "dont", text: "Use avatars as the sole identifier in forms — include the person's name as text too." },
        { type: "dont", text: "Omit statusLabel on status dots — the colour alone is not accessible." },
      ]} />
    </div>
  );
}
