"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Icon } from "@/components/ui/icon/icon";
import {
  clearAuthSession,
  getRefreshToken,
  getStoredUser,
  logout,
  subscribeToAuthChanges,
  type AuthUser,
} from "@/lib/auth/auth-client";

import styles from "./app-header.module.scss";

export function AppHeader() {
  const router = useRouter();
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const updateUser = () => setUser(getStoredUser());
    const unsubscribe = subscribeToAuthChanges(updateUser);

    updateUser();
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isProfileMenuOpen) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsProfileMenuOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isProfileMenuOpen]);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logout(getRefreshToken());
    } catch {
      // Tokens are cleared even if the logout request cannot reach the API.
    } finally {
      clearAuthSession();
      router.replace("/");
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.actions}>
        <div className={styles.notificationActions}>
          <button
            aria-label="Wishlist, 12 saved items"
            className={styles.iconButton}
            type="button"
          >
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 25s-10-6.7-10-14a6 6 0 0 1 10-4.5A6 6 0 0 1 24 11c0 7.3-10 14-10 14Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>
            <span className={styles.badge}>12</span>
          </button>
          <button
            aria-label="Notifications, 4 unread"
            className={styles.iconButton}
            type="button"
          >
            <Icon name="bell" size={26} />
            <span className={styles.badge}>4</span>
          </button>
        </div>
        <div className={styles.profileMenu} ref={profileMenuRef}>
          <button
            aria-controls="profile-menu"
            aria-expanded={isProfileMenuOpen}
            aria-haspopup="menu"
            aria-label={isProfileMenuOpen ? "Close profile menu" : "Open profile menu"}
            className={`${styles.profile} ${isProfileMenuOpen ? styles.profileOpen : ""}`}
            onClick={() => setIsProfileMenuOpen((open) => !open)}
            type="button"
          >
            <span aria-hidden="true" className={styles.avatar}>
              <Image alt="" fill sizes="56px" src="/images/dashboard/rider-avatar.png" />
            </span>
            <span className={styles.profileDetails}>
              <span className={styles.profileName}>{user?.name ?? "James Johnson"}</span>
              <Icon className={styles.profileChevron} name="chevron" size={12} />
            </span>
          </button>
          {isProfileMenuOpen && (
            <div className={styles.menu} id="profile-menu" role="menu">
              <div className={styles.menuIdentity}>
                <strong>{user?.name ?? "James Johnson"}</strong>
                {user?.email && <span>{user.email}</span>}
              </div>
              <button
                className={styles.logout}
                disabled={isLoggingOut}
                onClick={() => void handleLogout()}
                role="menuitem"
                type="button"
              >
                {isLoggingOut ? "Logging out..." : "Log out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
