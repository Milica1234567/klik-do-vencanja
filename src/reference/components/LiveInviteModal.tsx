import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { InviteTheme } from "../data/themes";
import { InvitationFull } from "./InvitationCover";
import "./LiveInviteModal.css";

interface LiveInviteModalProps {
  theme: InviteTheme | null;
  onClose: () => void;
}

function LiveInviteModal({ theme, onClose }: LiveInviteModalProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!theme) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const scr = screenRef.current;
    if (scr && scr.firstElementChild) {
      const w = scr.clientWidth;
      const first = scr.firstElementChild as HTMLElement;
      first.style.setProperty("--z", String(w / 390));
      first.style.setProperty("--ih", `${Math.round(scr.clientHeight / (w / 390))}px`);
      scr.scrollTop = 0;
    }
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lastFocusRef.current?.focus();
    };
  }, [theme, onClose]);

  return (
    <div
      className={`modal${theme ? " open" : ""}`}
      id="modal"
      aria-hidden={theme ? "false" : "true"}
      role="dialog"
      aria-label="Pozivnica uživo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal__box">
        <button
          className="modal__x"
          id="mx"
          aria-label="Zatvori"
          ref={closeBtnRef}
          onClick={onClose}
        >
          ✕
        </button>
        <div className="dev">
          <div className="dev__body"></div>
          <span className="dev__island"></span>
          <div className="dev__screen" id="mscr" ref={screenRef}>
            {theme ? (
              <InvitationFull
                theme={theme}
                style={{ "--z": 1 } as CSSProperties}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveInviteModal;
