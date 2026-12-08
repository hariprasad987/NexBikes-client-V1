"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./bike-card-menu.module.scss";

export type BikeCardAction = "default" | "archive" | "sold" | "remove";

type Props = {
  bikeName: string;
  onAction: (action: BikeCardAction) => void;
};

const actions: { id: BikeCardAction; label: string; icon: "star" | "archive" | "tag" | "trash" }[] = [
  { id: "default", label: "Set as default bike", icon: "star" },
  { id: "archive", label: "Archive bike", icon: "archive" },
  { id: "sold", label: "Mark as sold", icon: "tag" },
  { id: "remove", label: "Remove bike", icon: "trash" },
];

function ActionIcon({ name }: { name: "star" | "archive" | "tag" | "trash" }) {
  if (name === "star") return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6.99043 2.74311C7.44043 1.96844 8.5591 1.96844 9.0091 2.74311L10.3858 5.11644C10.5124 5.33511 10.7324 5.48378 10.9824 5.52178L13.2691 5.86711C14.2651 6.01778 14.6144 7.27644 13.8384 7.91911L12.1724 9.29911C12.0576 9.3943 11.9704 9.51856 11.92 9.65892C11.8696 9.79929 11.8578 9.95061 11.8858 10.0971L12.3524 12.5478C12.5351 13.5078 11.5271 14.2531 10.6624 13.7984L8.38777 12.6004C8.26812 12.5375 8.13496 12.5046 7.99977 12.5046C7.86457 12.5046 7.73141 12.5375 7.61177 12.6004L5.3371 13.7984C4.47243 14.2538 3.46443 13.5078 3.6471 12.5478L4.11377 10.0971C4.14177 9.95061 4.12994 9.79929 4.07952 9.65892C4.02909 9.51856 3.94192 9.3943 3.8271 9.29911L2.16043 7.91911C1.3851 7.27644 1.73377 6.01778 2.7311 5.86711L5.01777 5.52178C5.14117 5.50306 5.2588 5.45686 5.36196 5.38658C5.46512 5.31631 5.55117 5.22376 5.61377 5.11578L6.99043 2.74311ZM8.14377 3.24511C8.12909 3.21993 8.10808 3.19904 8.08281 3.18452C8.05754 3.17 8.02891 3.16236 7.99977 3.16236C7.97062 3.16236 7.94199 3.17 7.91672 3.18452C7.89146 3.19904 7.87044 3.21993 7.85577 3.24511L6.47843 5.61844C6.34058 5.85581 6.15118 6.05919 5.92421 6.21358C5.69725 6.36796 5.43851 6.46942 5.1671 6.51044L2.88043 6.85578C2.8486 6.86056 2.81882 6.87447 2.79472 6.89582C2.77062 6.91716 2.75321 6.94503 2.74461 6.97606C2.73601 7.00708 2.73657 7.03994 2.74624 7.07065C2.75592 7.10136 2.77427 7.12861 2.7991 7.14911L4.4651 8.52911C4.71767 8.73837 4.90948 9.01155 5.02053 9.32018C5.13157 9.6288 5.15778 9.96157 5.09643 10.2838L4.62977 12.7344C4.6239 12.7653 4.62685 12.7971 4.63827 12.8263C4.64969 12.8555 4.66912 12.8809 4.69432 12.8996C4.71953 12.9182 4.74949 12.9294 4.78076 12.9318C4.81203 12.9342 4.84335 12.9277 4.8711 12.9131L7.14577 11.7158C7.40909 11.5772 7.70219 11.5047 7.99977 11.5047C8.29734 11.5047 8.59045 11.5772 8.85377 11.7158L11.1284 12.9131C11.1562 12.9277 11.1875 12.9342 11.2188 12.9318C11.25 12.9294 11.28 12.9182 11.3052 12.8996C11.3304 12.8809 11.3498 12.8555 11.3613 12.8263C11.3727 12.7971 11.3756 12.7653 11.3698 12.7344L10.9031 10.2838C10.8418 9.96157 10.868 9.6288 10.979 9.32018C11.0901 9.01155 11.2819 8.73837 11.5344 8.52911L13.2011 7.14911C13.2259 7.12857 13.2443 7.10126 13.2539 7.0705C13.2636 7.03974 13.2641 7.00685 13.2554 6.9758C13.2467 6.94476 13.2292 6.9169 13.205 6.89559C13.1808 6.87429 13.151 6.86046 13.1191 6.85578L10.8324 6.51044C10.561 6.46934 10.3022 6.36779 10.0752 6.21328C9.84825 6.05878 9.65888 5.85527 9.5211 5.61778L8.14377 3.24511Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/></svg>;
  if (name === "archive") return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M0 2C0 1.73478 0.105357 1.48043 0.292893 1.29289C0.48043 1.10536 0.734784 1 1 1H15C15.2652 1 15.5196 1.10536 15.7071 1.29289C15.8946 1.48043 16 1.73478 16 2V4C16 4.26522 15.8946 4.51957 15.7071 4.70711C15.5196 4.89464 15.2652 5 15 5V12.5C15 13.163 14.7366 13.7989 14.2678 14.2678C13.7989 14.7366 13.163 15 12.5 15H3.5C2.83696 15 2.20107 14.7366 1.73223 14.2678C1.26339 13.7989 1 13.163 1 12.5V5C0.734784 5 0.48043 4.89464 0.292893 4.70711C0.105357 4.51957 0 4.26522 0 4V2ZM2 5V12.5C2 12.8978 2.15804 13.2794 2.43934 13.5607C2.72064 13.842 3.10218 14 3.5 14H12.5C12.8978 14 13.2794 13.842 13.5607 13.5607C13.842 13.2794 14 12.8978 14 12.5V5H2ZM15 2H1V4H15V2ZM5 7.5C5 7.36739 5.05268 7.24021 5.14645 7.14645C5.24021 7.05268 5.36739 7 5.5 7H10.5C10.6326 7 10.7598 7.05268 10.8536 7.14645C10.9473 7.24021 11 7.36739 11 7.5C11 7.63261 10.9473 7.75979 10.8536 7.85355C10.7598 7.94732 10.6326 8 10.5 8H5.5C5.36739 8 5.24021 7.94732 5.14645 7.85355C5.05268 7.75979 5 7.63261 5 7.5Z" fill="currentColor"/></svg>;
  if (name === "tag") return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10.1627 14.244C10.0287 14.378 9.86963 14.4843 9.69456 14.5569C9.51949 14.6294 9.33184 14.6668 9.14233 14.6668C8.95283 14.6668 8.76518 14.6294 8.59011 14.5569C8.41504 14.4843 8.25597 14.378 8.122 14.244L2.42267 8.54467C2.28858 8.41081 2.18222 8.25182 2.10969 8.07679C2.03716 7.90175 1.99989 7.71413 2 7.52467V3.44267C2 2.64667 2.64667 2 3.44267 2H7.52467C7.90667 2 8.274 2.152 8.54467 2.42267L14.244 8.122C14.378 8.25597 14.4843 8.41504 14.5569 8.59011C14.6294 8.76518 14.6668 8.95283 14.6668 9.14233C14.6668 9.33184 14.6294 9.51949 14.5569 9.69456C14.4843 9.86963 14.378 10.0287 14.244 10.1627L10.1627 14.244Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.33301 4.33301L4.66634 4.66634" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round"/></svg>;
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.33301 3.99967H14.6663M6.66634 7.33301V10.6663M9.33301 7.33301V10.6663M2.66634 3.99967H13.333L12.2797 13.4797C12.2436 13.8059 12.0884 14.1074 11.8438 14.3263C11.5993 14.5453 11.2826 14.6664 10.9543 14.6663H5.04501C4.71677 14.6664 4.40005 14.5453 4.15551 14.3263C3.91096 14.1074 3.75578 13.8059 3.71967 13.4797L2.66634 3.99967ZM4.89634 2.09767C5.00418 1.86899 5.17481 1.67567 5.38834 1.54028C5.60188 1.40489 5.8495 1.333 6.10234 1.33301H9.89701C10.15 1.33288 10.3977 1.40471 10.6114 1.5401C10.8251 1.6755 10.9958 1.86888 11.1037 2.09767L11.9997 3.99967H3.99967L4.89634 2.09767Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function BikeCardMenu({ bikeName, onAction }: Props) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const gap = 8;
    const menuWidth = Math.min(12 * rem, window.innerWidth - gap * 2);
    const menuHeight = Math.min(12.125 * rem, window.innerHeight - gap * 2);
    const right = rect.right + gap;
    const left = right + menuWidth + gap <= window.innerWidth
      ? right
      : Math.max(gap, rect.left - menuWidth - gap);
    const top = Math.max(gap, Math.min(rect.bottom + gap, window.innerHeight - menuHeight - gap));
    setPosition({ left, top });
  }, []);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[0]?.focus();
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node) && !menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, updatePosition]);

  function onMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const current = itemRefs.current.findIndex((item) => item === document.activeElement);
      const next = (current + (event.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length;
      itemRefs.current[next]?.focus();
    }
  }

  return <div className={styles.root} onBlur={(event) => { if (!rootRef.current?.contains(event.relatedTarget) && !menuRef.current?.contains(event.relatedTarget)) setOpen(false); }} ref={rootRef}>
    <button aria-expanded={open} aria-haspopup="menu" aria-label={`Actions for ${bikeName}`} className={styles.trigger} onClick={() => { if (!open) updatePosition(); setOpen((value) => !value); }} ref={triggerRef} type="button">
      <svg aria-hidden="true" width="14" height="3" viewBox="0 0 14 3" fill="none"><path d="M2.25 1.5C2.25 1.91421 1.91421 2.25 1.5 2.25C1.08579 2.25.75 1.91421.75 1.5C.75 1.08579 1.08579.75 1.5.75C1.91421.75 2.25 1.08579 2.25 1.5ZM7.75 1.5C7.75 1.91421 7.41421 2.25 7 2.25C6.58579 2.25 6.25 1.91421 6.25 1.5C6.25 1.08579 6.58579.75 7 .75C7.41421.75 7.75 1.08579 7.75 1.5ZM13.25 1.5C13.25 1.91421 12.9142 2.25 12.5 2.25C12.0858 2.25 11.75 1.91421 11.75 1.5C11.75 1.08579 12.0858.75 12.5.75C12.9142.75 13.25 1.08579 13.25 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
    {open && createPortal(<div aria-label={`${bikeName} actions`} className={styles.menu} onKeyDown={onMenuKeyDown} ref={menuRef} role="menu" style={position}>
      {actions.map((action, index) => <button className={`${styles.item} ${action.id === "remove" ? styles.danger : ""}`} key={action.id} onClick={() => { onAction(action.id); setOpen(false); }} ref={(node) => { itemRefs.current[index] = node; }} role="menuitem" type="button"><ActionIcon name={action.icon}/><span>{action.label}</span></button>)}
    </div>, document.body)}
  </div>;
}
