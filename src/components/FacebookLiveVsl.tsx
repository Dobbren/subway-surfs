import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  COMPROVATIVOS,
  FALLBACK_COMMENTS,
  LiveCommentThread,
  PAGE_NAME,
  PRODUCT_NAME,
  RenderedReply,
  RenderedThread,
  WHATSAPP_SUPPORT_URL,
  getAvatarColor,
  getFirstName,
  getInitials,
  isVerificationDoneComment,
  normalizeText,
  slugifyName,
} from "@/data/fbLiveComments";
import {
  CommentOutlineIcon,
  EyeIcon,
  GlobeIcon,
  MenuIcon,
  REACTION_META,
  ReactionBadge,
  ReactionType,
  SearchIcon,
  SendArrowIcon,
  ShareOutlineIcon,
  ThumbOutlineIcon,
  VerifiedBadgeIcon,
  WhatsAppIcon,
} from "@/components/FacebookLiveSvg";
import "@/components/facebook-live.css";

interface FacebookLiveVslProps {
  userName: string;
  amountFormatted: string;
}

interface FloatingReactionItem {
  id: number;
  type: ReactionType;
  rightPx: number;
  driftMid: number;
  driftEnd: number;
  rotMid: number;
  rotEnd: number;
}

const formatDotNumber = (n: number): string =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const randomBetween = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const buildAssistantReply = (
  text: string,
  firstName: string,
  proofIndex: number
): { replyText: string; proofImage?: string; proofAmount?: string } => {
  if (isVerificationDoneComment(text)) {
    const proof = COMPROVATIVOS[proofIndex % COMPROVATIVOS.length];
    return {
      replyText: `Confirmado @${firstName}! A tua verificação foi validada com sucesso e o teu comprovativo de ${proof.amount} acabou de ser emitido:`,
      proofImage: proof.image,
      proofAmount: proof.amount,
    };
  }

  const norm = normalizeText(text);

  if (/(preco|valor|taxa|custa|pagar|quanto|cobr)/.test(norm)) {
    return {
      replyText: `@${firstName}, toda a condição especial e os detalhes da ativação da chave são revelados passo a passo aqui no vídeo. Continua a assistir até ao fim!`,
    };
  }

  if (/(funciona|prazo|tempo|demora|botao|liberar|desbloquear|como faco|passo)/.test(norm)) {
    return {
      replyText: `@${firstName}, é super simples: assim que o vídeo chegar à parte final, o passo automático é libertado e o teu levantamento é processado em poucos minutos.`,
    };
  }

  if (/(segur|burla|golpe|confi|garant|verdade|real|funciona mesmo)/.test(norm)) {
    return {
      replyText: `@${firstName}, podes ficar tranquilo(a)! A verificação segue o protocolo oficial do BNA e podes conferir os comprovativos reais nas respostas aqui na live ao vivo.`,
    };
  }

  if (/(express|iban|banco|multicaixa|pagamento|receber|kwanzas|kz|bai|bfa|bic)/.test(norm)) {
    return {
      replyText: `@${firstName}, sim! Suportamos levantamentos imediatos em Kwanzas via Multicaixa Express e transferência IBAN para qualquer banco de Angola.`,
    };
  }

  const generalReplies = [
    `Obrigado pelo comentário @${firstName}! Continua connosco até ao final do vídeo para concluir a liberação do teu saldo com segurança.`,
    `Estamos aqui para ajudar, @${firstName}! Assiste com atenção aos próximos minutos que tudo fica explicado passo a passo.`,
    `Excelente pergunta, @${firstName}! Fica ligado(a) até ao encerramento da transmissão para garantir o teu levantamento hoje mesmo.`,
  ];

  return {
    replyText: generalReplies[proofIndex % generalReplies.length],
  };
};

const renderTextWithMentions = (text: string): React.ReactNode => {
  const parts = text.split(/(@[A-Za-zÀ-ÿ0-9_-]+)/g);
  return parts.map((part, i) =>
    part.startsWith("@") ? (
      <span key={i} className="fb-mention">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
};

interface AvatarProps {
  name: string;
  size: number;
  isMod?: boolean;
  showBotDot?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ name, size, isMod, showBotDot }) => {
  const src = isMod ? "/NewYorkIcon.png" : `/images/avatars/${slugifyName(name)}.jpg`;
  const bg = getAvatarColor(name);
  const initials = getInitials(name);

  return (
    <span
      className="fb-avatar-wrap"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <img
        src={src}
        alt={name}
        className="fb-avatar-img"
        onError={(e) => {
          const img = e.currentTarget;
          img.style.display = "none";
          const fallback = img.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <span
        className="fb-avatar-fallback"
        style={{
          backgroundColor: bg,
          fontSize: `${Math.max(10, Math.round(size * 0.38))}px`,
        }}
      >
        {initials}
      </span>
      {showBotDot && <span className="fb-comment__bot-dot" />}
    </span>
  );
};

export const FacebookLiveVsl: React.FC<FacebookLiveVslProps> = ({
  userName,
  amountFormatted,
}) => {
  const firstName = useMemo(() => getFirstName(userName), [userName]);
  const isReprise = useMemo(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("mode") === "reprise";
  }, []);

  // Live viewer count (starts at 1.584, stays strictly in [1500, 1700])
  const [viewers, setViewers] = useState(1584);
  const [reactionCount, setReactionCount] = useState(1248);
  const [commentCount, setCommentCount] = useState(386);
  const [shareCount, setShareCount] = useState(94);

  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);
  const [trayOpen, setTrayOpen] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const [floatingReactions, setFloatingReactions] = useState<FloatingReactionItem[]>([]);
  const floatIdRef = useRef(1);

  const [threads, setThreads] = useState<RenderedThread[]>([]);
  const [replyingTo, setReplyingTo] = useState<{ threadId: string; author: string } | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [lightboxProof, setLightboxProof] = useState<{ image: string; amount?: string } | null>(
    null
  );

  const inputRef = useRef<HTMLInputElement | null>(null);
  const actionsBarRef = useRef<HTMLDivElement | null>(null);
  const scheduledDataRef = useRef<LiveCommentThread[]>(FALLBACK_COMMENTS);
  const triggeredIdsRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);
  const leadInteractionsRef = useRef(0);
  const proofPickRef = useRef(0);

  const registerTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const spawnFloatingReaction = (type?: ReactionType) => {
    const pool: ReactionType[] = ["like", "love", "care"];
    const chosen = type || pool[Math.floor(Math.random() * pool.length)];
    const id = floatIdRef.current++;
    const item: FloatingReactionItem = {
      id,
      type: chosen,
      rightPx: randomBetween(10, 38),
      driftMid: randomBetween(-14, 10),
      driftEnd: randomBetween(-22, 12),
      rotMid: randomBetween(-14, 14),
      rotEnd: randomBetween(-18, 18),
    };
    setFloatingReactions((prev) => [...prev.slice(-14), item]);
    registerTimer(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2500);
  };

  // Inject Vturb smartplayer script once
  useEffect(() => {
    const scriptUrl =
      "https://scripts.converteai.net/1a338a78-ad73-4bea-8063-e311aa0cac74/players/6b2ea0a1cf0822eff1db50bf/v4/player.js";
    const existing = document.querySelector(`script[src="${scriptUrl}"]`);
    if (!existing) {
      const s = document.createElement("script");
      s.src = scriptUrl;
      s.async = true;
      document.head.appendChild(s);
    }
  }, []);

  // Realistic viewer oscillation every 3400ms strictly inside [1500, 1700]
  useEffect(() => {
    const interval = window.setInterval(() => {
      setViewers((prev) => {
        let delta = randomBetween(-10, 10);
        if (delta === 0) delta = prev >= 1600 ? -3 : 3;
        if (prev <= 1510 && delta < 0) delta = Math.abs(delta);
        if (prev >= 1690 && delta > 0) delta = -Math.abs(delta);
        return Math.min(1700, Math.max(1500, prev + delta));
      });
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

  // Ambient floating reactions every 3.4s
  useEffect(() => {
    const interval = window.setInterval(() => {
      spawnFloatingReaction();
    }, 3400);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close reaction tray on outside click or Escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        trayOpen &&
        actionsBarRef.current &&
        !actionsBarRef.current.contains(e.target as Node)
      ) {
        setTrayOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTrayOpen(false);
        setLightboxProof(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [trayOpen]);

  // Trigger a scheduled main thread + its nested sequence
  const launchScheduledThread = (item: LiveCommentThread, isInitial: boolean) => {
    if (triggeredIdsRef.current.has(item.id)) return;
    triggeredIdsRef.current.add(item.id);

    const newThread: RenderedThread = {
      id: item.id,
      author: item.author,
      text: item.text,
      timeLabel: isInitial ? "há 1 min" : "agora",
      likes: item.likes,
      replies: [],
    };

    setThreads((prev) => [newThread, ...prev]);
    if (!isInitial) {
      setCommentCount((c) => c + 1);
    }

    if (!item.threadReplies || item.threadReplies.length === 0) return;

    let cumulativeMs = 0;
    item.threadReplies.forEach((rep) => {
      cumulativeMs += rep.delayMs;
      const typingDuration = rep.typingMs ?? 0;

      if (typingDuration > 0 && rep.isMod) {
        const showTypingAt = cumulativeMs;
        registerTimer(() => {
          setThreads((prev) =>
            prev.map((t) =>
              t.id === item.id ? { ...t, typingAuthor: `Assistente ${PRODUCT_NAME}` } : t
            )
          );
        }, showTypingAt);
        cumulativeMs += typingDuration;
      }

      const deliverAt = cumulativeMs;
      registerTimer(() => {
        const shouldAttachProof =
          Boolean(rep.proofImage) && isVerificationDoneComment(item.text);

        const replyObj: RenderedReply = {
          id: rep.id,
          author: rep.author,
          text: rep.text,
          isMod: rep.isMod,
          timeLabel: "agora",
          likes: rep.isMod ? 3 : 1,
          proofImage: shouldAttachProof ? rep.proofImage : undefined,
          proofAmount: shouldAttachProof ? rep.proofAmount : undefined,
        };

        setThreads((prev) =>
          prev.map((t) =>
            t.id === item.id
              ? {
                  ...t,
                  typingAuthor: undefined,
                  replies: [...t.replies, replyObj],
                }
              : t
          )
        );
        if (!isInitial) {
          setCommentCount((c) => c + 1);
        }
      }, deliverAt);
    });
  };

  // Load comments.json (fallback inline) + Vturb / active-seconds sync
  useEffect(() => {
    let active = true;
    let fallbackSeconds = 0;

    const initComments = async () => {
      try {
        const res = await fetch("/comments.json");
        if (res.ok) {
          const data = (await res.json()) as LiveCommentThread[];
          if (active && Array.isArray(data) && data.length > 0) {
            scheduledDataRef.current = data;
          }
        }
      } catch {
        scheduledDataRef.current = FALLBACK_COMMENTS;
      }

      if (!active) return;

      // Render initial 3 comments (time === 0)
      const initialItems = scheduledDataRef.current.filter((c) => c.time === 0);
      initialItems.slice(0, 3).forEach((item) => launchScheduledThread(item, true));
    };

    initComments();

    const getPlayerSeconds = (): number => {
      try {
        const el = document.getElementById("vid-6b2ea0a1cf0822eff1db50bf") as
          | (HTMLElement & {
              currentTime?: number;
              video?: { currentTime?: number };
              player?: { currentTime?: number };
            })
          | null;

        if (el) {
          if (typeof el.currentTime === "number" && el.currentTime > 0) {
            return el.currentTime;
          }
          if (typeof el.video?.currentTime === "number" && el.video.currentTime > 0) {
            return el.video.currentTime;
          }
          if (typeof el.player?.currentTime === "number" && el.player.currentTime > 0) {
            return el.player.currentTime;
          }
          const innerVideo = el.querySelector("video") as HTMLVideoElement | null;
          if (innerVideo && typeof innerVideo.currentTime === "number" && innerVideo.currentTime > 0) {
            return innerVideo.currentTime;
          }
        }
      } catch {
        // Cross-origin or shadow DOM fallback below
      }
      return fallbackSeconds;
    };

    const syncInterval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        fallbackSeconds += 1;
      }
      const currentSec = Math.max(getPlayerSeconds(), fallbackSeconds);

      scheduledDataRef.current.forEach((item) => {
        if (item.time > 0 && currentSec >= item.time && !triggeredIdsRef.current.has(item.id)) {
          launchScheduledThread(item, false);
        }
      });
    }, 1000);

    return () => {
      active = false;
      window.clearInterval(syncInterval);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Main Action Bar handlers
  const handleSelectReaction = (type: ReactionType) => {
    setUserReaction((prev) => {
      if (prev === null) {
        setReactionCount((c) => c + 1);
      }
      return type;
    });
    setTrayOpen(false);
    spawnFloatingReaction(type);
  };

  const handleLikeButtonClick = () => {
    if (userReaction === null) {
      setUserReaction("like");
      setReactionCount((c) => c + 1);
      spawnFloatingReaction("like");
    } else {
      setTrayOpen((open) => !open);
    }
  };

  const handleLikeContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setTrayOpen(true);
  };

  const handleCommentButtonClick = () => {
    setReplyingTo(null);
    setTrayOpen(false);
    inputRef.current?.focus();
  };

  const handleShareClick = async () => {
    setShareCount((c) => c + 1);
    setSharedFeedback(true);
    registerTimer(() => setSharedFeedback(false), 2000);

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${PAGE_NAME} - Transmissão em Direto`,
          text: `Veja como liberar o levantamento no ${PRODUCT_NAME}!`,
          url: window.location.href,
        });
      } catch {
        // User cancelled native share sheet
      }
    }
  };

  // Toggle like on a comment or nested reply
  const toggleThreadLike = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, liked: !t.liked, likes: t.liked ? Math.max(0, t.likes - 1) : t.likes + 1 }
          : t
      )
    );
  };

  const toggleReplyLike = (threadId: string, replyId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: t.replies.map((r) =>
                r.id === replyId
                  ? { ...r, liked: !r.liked, likes: r.liked ? Math.max(0, r.likes - 1) : r.likes + 1 }
                  : r
              ),
            }
          : t
      )
    );
  };

  const startReply = (threadId: string, author: string) => {
    setReplyingTo({ threadId, author });
    inputRef.current?.focus();
  };

  // Lead submits a comment or reply
  const handleSendLeadComment = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputValue.trim();
    if (!raw) return;

    const currentInteraction = leadInteractionsRef.current + 1;
    leadInteractionsRef.current = currentInteraction;

    let targetThreadId: string;

    if (replyingTo) {
      targetThreadId = replyingTo.threadId;
      const targetFirst = getFirstName(replyingTo.author);
      const formattedText = raw.startsWith("@") ? raw : `@${targetFirst} ${raw}`;
      const newReply: RenderedReply = {
        id: `lead-reply-${Date.now()}`,
        author: userName,
        text: formattedText,
        isLead: true,
        timeLabel: "agora",
        likes: 0,
      };
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId ? { ...t, replies: [...t.replies, newReply] } : t
        )
      );
    } else {
      targetThreadId = `lead-thread-${Date.now()}`;
      const newThread: RenderedThread = {
        id: targetThreadId,
        author: userName,
        text: raw,
        isLead: true,
        timeLabel: "agora",
        likes: 0,
        replies: [],
      };
      setThreads((prev) => [newThread, ...prev]);
    }

    setCommentCount((c) => c + 1);
    setInputValue("");
    setReplyingTo(null);

    // Human reading (4.5s - 5.8s) + typing (3.4s - 4.4s)
    const readDelay = randomBetween(4500, 5800);
    const typeDuration = randomBetween(3400, 4400);

    registerTimer(() => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId
            ? { ...t, typingAuthor: `Assistente ${PRODUCT_NAME}` }
            : t
        )
      );
    }, readDelay);

    registerTimer(() => {
      const idx = proofPickRef.current++;
      const built = buildAssistantReply(raw, firstName, idx);
      const botReply: RenderedReply = {
        id: `bot-reply-${Date.now()}`,
        author: PAGE_NAME,
        text: built.replyText,
        isMod: true,
        timeLabel: "agora",
        likes: 1,
        proofImage: built.proofImage,
        proofAmount: built.proofAmount,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId
            ? {
                ...t,
                typingAuthor: undefined,
                replies: [...t.replies, botReply],
              }
            : t
        )
      );
      setCommentCount((c) => c + 1);
    }, readDelay + typeDuration);

    // 2nd Lead Interaction -> WhatsApp Human Support trigger (~5.2s wait + ~3.4s typing)
    if (currentInteraction === 2) {
      const waStartAt = readDelay + typeDuration + 5200;
      const waDeliverAt = waStartAt + 3400;

      registerTimer(() => {
        setThreads((prev) =>
          prev.map((t) =>
            t.id === targetThreadId
              ? { ...t, typingAuthor: `Assistente ${PRODUCT_NAME}` }
              : t
          )
        );
      }, waStartAt);

      registerTimer(() => {
        const waReply: RenderedReply = {
          id: `bot-wa-${Date.now()}`,
          author: PAGE_NAME,
          text: `@${firstName}, se quiseres um acompanhamento direto agora para concluir a liberação do teu saldo de ${amountFormatted}, podes falar com a nossa equipa no WhatsApp:`,
          isMod: true,
          timeLabel: "agora",
          likes: 1,
          whatsappCta: true,
        };

        setThreads((prev) =>
          prev.map((t) =>
            t.id === targetThreadId
              ? {
                  ...t,
                  typingAuthor: undefined,
                  replies: [...t.replies, waReply],
                }
              : t
          )
        );
        setCommentCount((c) => c + 1);
      }, waDeliverAt);
    }
  };

  const whatsappHref = useMemo(() => {
    const msg = encodeURIComponent(
      `Olá! Sou ${userName} e preciso de ajuda com o meu levantamento de ${amountFormatted} no ${PRODUCT_NAME}.`
    );
    return `${WHATSAPP_SUPPORT_URL}?text=${msg}`;
  }, [userName, amountFormatted]);

  return (
    <div className="fb-live-shell">
      <div className="fb-live-card">
        {/* 1. Sticky Topbar */}
        <header className="fb-topbar">
          <span className="fb-wordmark">facebook</span>
          <div className="fb-topbar__right">
            <div className="fb-user-pill" title={userName}>
              <span className="fb-user-pill__dot" />
              <span className="truncate">{firstName}</span>
            </div>
            <button
              type="button"
              className="fb-icon-btn"
              aria-label="Pesquisar"
              onClick={() => inputRef.current?.focus()}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="fb-icon-btn"
              aria-label="Menu"
            >
              <MenuIcon />
            </button>
          </div>
        </header>

        {/* 2. Author Header */}
        <section className="fb-author">
          <div className="fb-author__row">
            <div className="fb-author__ring">
              <img
                src="/NewYorkIcon.png"
                alt={PAGE_NAME}
                className="fb-author__avatar"
              />
            </div>
            <div className="fb-author__info">
              <div className="fb-author__name-line">
                <span className="fb-author__name">{PAGE_NAME}</span>
                <VerifiedBadgeIcon size={15} />
                <span className="fb-author__status">está em direto</span>
              </div>
              <div className="fb-author__meta">
                <span>Agora mesmo</span>
                <span>·</span>
                <GlobeIcon />
              </div>
            </div>
          </div>

          <p className="fb-post-caption">
            Veja como liberar o seu levantamento de <strong>{amountFormatted}</strong> hoje em Angola. Assista até ao fim.
          </p>
        </section>

        {/* 3. Vturb Player + Live Overlay */}
        <div className="fb-player-wrap">
          <div className="fb-live-badges">
            <span className="fb-live-badge">
              <span className="fb-live-badge__dot" />
              {isReprise ? "REPRISE" : "EM DIRETO"}
            </span>
            <span className="fb-viewers-badge">
              <EyeIcon />
              <span>{formatDotNumber(viewers)}</span>
            </span>
          </div>

          <div
            className="w-full"
            dangerouslySetInnerHTML={{
              __html:
                '<vturb-smartplayer id="vid-6b2ea0a1cf0822eff1db50bf" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 178.21782178217822% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>',
            }}
          />

          <div className="fb-floating-reactions" aria-hidden="true">
            {floatingReactions.map((item) => (
              <div
                key={item.id}
                className="fb-float-item"
                style={
                  {
                    right: `${item.rightPx}px`,
                    "--fb-drift-mid": `${item.driftMid}px`,
                    "--fb-drift-end": `${item.driftEnd}px`,
                    "--fb-rot-mid": `${item.rotMid}deg`,
                    "--fb-rot-end": `${item.rotEnd}deg`,
                  } as React.CSSProperties
                }
              >
                <ReactionBadge type={item.type} size={28} />
              </div>
            ))}
          </div>
        </div>

        {/* 4. Stats & Official 3-Button Action Bar */}
        <div className="fb-stats-bar">
          <div className="fb-stats-left">
            <div className="fb-stats-icons">
              <span className="fb-stats-icon-ring">
                <ReactionBadge type="like" size={18} />
              </span>
              <span className="fb-stats-icon-ring">
                <ReactionBadge type="love" size={18} />
              </span>
            </div>
            <span>{formatDotNumber(reactionCount)}</span>
          </div>
          <div>
            {formatDotNumber(commentCount)} comentários · {formatDotNumber(shareCount)} partilhas
          </div>
        </div>

        <div className="fb-actions-bar" ref={actionsBarRef}>
          {trayOpen && (
            <div className="fb-reaction-tray" role="menu" aria-label="Reações">
              {(["like", "love", "care", "wow"] as ReactionType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  className="fb-tray-btn"
                  aria-label={REACTION_META[type].label}
                  onClick={() => handleSelectReaction(type)}
                >
                  <ReactionBadge type={type} size={28} />
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className="fb-action-btn"
            onClick={handleLikeButtonClick}
            onContextMenu={handleLikeContextMenu}
            style={{
              color: userReaction ? REACTION_META[userReaction].color : "#65676B",
            }}
          >
            {userReaction ? (
              <ReactionBadge type={userReaction} size={20} />
            ) : (
              <ThumbOutlineIcon />
            )}
            <span>{userReaction ? REACTION_META[userReaction].label : "Gosto"}</span>
          </button>

          <button
            type="button"
            className="fb-action-btn"
            onClick={handleCommentButtonClick}
          >
            <CommentOutlineIcon />
            <span>Comentar</span>
          </button>

          <button
            type="button"
            className="fb-action-btn"
            onClick={handleShareClick}
            style={{ color: sharedFeedback ? "#1877F2" : "#65676B" }}
          >
            <ShareOutlineIcon />
            <span>{sharedFeedback ? "Partilhado!" : "Partilhar"}</span>
          </button>
        </div>

        {/* 5. Pinned Comment & Nested Threads */}
        <section className="fb-comments-section">
          <div className="fb-pinned">
            <div className="fb-pinned__label">
              <span>📌</span>
              <span>Comentário fixado</span>
            </div>
            <div className="fb-pinned__row">
              <Avatar name={PAGE_NAME} size={32} isMod showBotDot />
              <div className="min-w-0 flex-1">
                <div className="fb-bubble__header">
                  <span className="fb-bubble__author">{PAGE_NAME}</span>
                  <VerifiedBadgeIcon size={13} />
                  <span className="fb-badge-mod">MODERADOR</span>
                </div>
                <p className="fb-pinned__text">
                  Bem-vindo(a) à transmissão,{" "}
                  <span className="fb-mention">@{firstName}</span>! Assiste ao vídeo
                  até ao final para concluir a verificação e liberar o teu levantamento de{" "}
                  <strong>{amountFormatted}</strong> com segurança.
                </p>
              </div>
            </div>
          </div>

          <ul className="fb-comment-list">
            {threads.map((thread) => {
              const hasReplies =
                thread.replies.length > 0 || Boolean(thread.typingAuthor);

              return (
                <li
                  key={thread.id}
                  className={`fb-comment ${hasReplies ? "fb-comment--has-replies" : ""}`}
                >
                  <div className="fb-comment__avatar-col">
                    <Avatar name={thread.author} size={34} />
                    <span className="fb-comment__thread-line" />
                  </div>

                  <div className="fb-comment__body">
                    <div className="fb-bubble">
                      <div className="fb-bubble__header">
                        <span className="fb-bubble__author">{thread.author}</span>
                        {thread.isLead && <span className="fb-badge-you">VOCÊ</span>}
                      </div>
                      <p className="fb-bubble__text">
                        {renderTextWithMentions(thread.text)}
                      </p>
                    </div>

                    <div className="fb-comment__meta">
                      <span>{thread.timeLabel}</span>
                      <button
                        type="button"
                        className={`fb-meta-btn ${thread.liked ? "fb-meta-btn--active" : ""}`}
                        onClick={() => toggleThreadLike(thread.id)}
                      >
                        Gosto
                      </button>
                      <button
                        type="button"
                        className="fb-meta-btn"
                        onClick={() => startReply(thread.id, thread.author)}
                      >
                        Responder
                      </button>
                      {thread.likes > 0 && (
                        <span className="fb-meta-likes">
                          <ReactionBadge type="like" size={14} />
                          <span>{thread.likes}</span>
                        </span>
                      )}
                    </div>

                    {hasReplies && (
                      <ul className="fb-replies">
                        {thread.replies.map((reply) => (
                          <li key={reply.id} className="fb-reply">
                            <span className="fb-reply__branch" aria-hidden="true" />
                            <Avatar
                              name={reply.author}
                              size={24}
                              isMod={reply.isMod}
                              showBotDot={reply.isMod}
                            />
                            <div className="fb-reply__body">
                              <div
                                className={`fb-bubble fb-bubble--reply ${
                                  reply.isMod ? "fb-bubble--mod" : ""
                                }`}
                              >
                                <div className="fb-bubble__header">
                                  <span className="fb-bubble__author">
                                    {reply.author}
                                  </span>
                                  {reply.isMod && (
                                    <>
                                      <VerifiedBadgeIcon size={12} />
                                      <span className="fb-badge-mod">MODERADOR</span>
                                    </>
                                  )}
                                  {reply.isLead && (
                                    <span className="fb-badge-you">VOCÊ</span>
                                  )}
                                </div>
                                <p className="fb-bubble__text">
                                  {renderTextWithMentions(reply.text)}
                                </p>

                                {reply.proofImage && (
                                  <button
                                    type="button"
                                    className="fb-proof-card"
                                    onClick={() =>
                                      setLightboxProof({
                                        image: reply.proofImage!,
                                        amount: reply.proofAmount,
                                      })
                                    }
                                  >
                                    <img
                                      src={reply.proofImage}
                                      alt={`Comprovativo ${reply.proofAmount || ""}`}
                                    />
                                    <div className="fb-proof-card__caption">
                                      ✅ Comprovativo emitido · Toque para ampliar
                                    </div>
                                  </button>
                                )}

                                {reply.whatsappCta && (
                                  <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="fb-wa-btn"
                                  >
                                    <WhatsAppIcon />
                                    <span>Falar com Suporte no WhatsApp</span>
                                  </a>
                                )}
                              </div>

                              <div className="fb-comment__meta">
                                <span>{reply.timeLabel}</span>
                                <button
                                  type="button"
                                  className={`fb-meta-btn ${
                                    reply.liked ? "fb-meta-btn--active" : ""
                                  }`}
                                  onClick={() => toggleReplyLike(thread.id, reply.id)}
                                >
                                  Gosto
                                </button>
                                <button
                                  type="button"
                                  className="fb-meta-btn"
                                  onClick={() => startReply(thread.id, reply.author)}
                                >
                                  Responder
                                </button>
                                {reply.likes > 0 && (
                                  <span className="fb-meta-likes">
                                    <ReactionBadge type="like" size={14} />
                                    <span>{reply.likes}</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </li>
                        ))}

                        {thread.typingAuthor && (
                          <li className="fb-reply fb-reply--typing">
                            <span className="fb-reply__branch" aria-hidden="true" />
                            <Avatar name={PAGE_NAME} size={24} isMod showBotDot />
                            <div className="fb-typing-box">
                              <span>{thread.typingAuthor} está a responder</span>
                              <span className="fb-typing-dots" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                              </span>
                            </div>
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 6. Fixed Bottom Composer */}
        <div className="fb-composer-wrap">
          {replyingTo && (
            <div className="fb-replying-bar">
              <span>
                A responder a <strong>{replyingTo.author}</strong>
              </span>
              <button
                type="button"
                className="fb-replying-bar__cancel"
                onClick={() => setReplyingTo(null)}
              >
                Cancelar
              </button>
            </div>
          )}

          <form className="fb-composer" onSubmit={handleSendLeadComment}>
            <Avatar name={userName} size={34} />

            <div className="fb-composer__pill">
              <input
                ref={inputRef}
                type="text"
                className="fb-composer__input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={`Comentar como ${firstName}…`}
              />
              <button
                type="submit"
                className="fb-composer__send"
                aria-label="Enviar comentário"
              >
                <SendArrowIcon active={inputValue.trim().length > 0} />
              </button>
            </div>

            <button
              type="button"
              className="fb-composer__react-btn"
              aria-label="Reagir com Gosto"
              onClick={() => {
                setReactionCount((c) => c + 1);
                spawnFloatingReaction("like");
              }}
            >
              <ReactionBadge type="like" size={28} />
            </button>

            <button
              type="button"
              className="fb-composer__react-btn"
              aria-label="Reagir com Adoro"
              onClick={() => {
                setReactionCount((c) => c + 1);
                spawnFloatingReaction("love");
              }}
            >
              <ReactionBadge type="love" size={28} />
            </button>
          </form>
        </div>
      </div>

      {/* Proof Full-Screen Lightbox */}
      {lightboxProof && (
        <div
          className="fb-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxProof(null)}
        >
          <button
            type="button"
            className="fb-lightbox__close"
            aria-label="Fechar comprovativo"
            onClick={() => setLightboxProof(null)}
          >
            ✕
          </button>
          <img
            src={lightboxProof.image}
            alt={`Comprovativo ${lightboxProof.amount || ""}`}
            className="fb-lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
          {lightboxProof.amount && (
            <div className="fb-lightbox__caption">
              Comprovativo verificado · {lightboxProof.amount}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
