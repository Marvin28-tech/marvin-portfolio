import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, ChevronLeft, ChevronRight, Check, Code2, Globe, Sparkles,
  ArrowRight, Layers, Terminal, Award, FileCode2
} from "lucide-react";
import "./DeveloperBook.css";

const chapters = [
  {
    id: 0,
    number: "01",
    tabTitle: "Ch. I · Mindset",
    leftPage: {
      kicker: "Chapter I · Foundation",
      title: "Developer Mindset & Origin",
      pageNumber: "01",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-sm text-slate-300 dark:text-slate-300 light-mode:text-slate-700">
            I'm a computer applications graduate focused on <strong>Java full-stack development</strong>.
            I care deeply about the discipline behind good software: writing readable code, thinking through edge cases,
            and building applications that solve tangible problems.
          </p>

          <div className="book-quote my-4 text-xs sm:text-sm">
            “Good code is not just code that runs. It is code that is clear, testable, and respectful of the developers who will maintain it tomorrow.”
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 light-mode:border-slate-200 light-mode:bg-slate-50">
              <Code2 className="mb-1.5 text-violet-400" size={18} />
              <p className="text-xs font-bold text-white light-mode:text-slate-900">Java Full Stack</p>
              <p className="text-[11px] text-slate-400 light-mode:text-slate-500">Core Specialty</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 light-mode:border-slate-200 light-mode:bg-slate-50">
              <Globe className="mb-1.5 text-cyan-400" size={18} />
              <p className="text-xs font-bold text-white light-mode:text-slate-900">Modern Web</p>
              <p className="text-[11px] text-slate-400 light-mode:text-slate-500">React & REST</p>
            </div>
          </div>
        </div>
      )
    },
    rightPage: {
      kicker: "The Core Philosophy",
      title: "Engineering Principles",
      pageNumber: "02",
      content: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 light-mode:text-slate-600">
            Three guiding rules I adhere to every time I open my IDE:
          </p>

          <div className="space-y-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-violet-500/30 light-mode:border-slate-200 light-mode:bg-slate-50/80">
              <div className="flex items-center gap-2 font-display text-sm font-semibold text-white light-mode:text-slate-900">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-300">1</span>
                Clean Architecture & SOLID
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 light-mode:text-slate-600">
                Separation of concerns between controllers, services, and repositories for maintainability and modular testing.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-violet-500/30 light-mode:border-slate-200 light-mode:bg-slate-50/80">
              <div className="flex items-center gap-2 font-display text-sm font-semibold text-white light-mode:text-slate-900">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-300">2</span>
                Defensive Coding & Edge Cases
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 light-mode:text-slate-600">
                Anticipating race conditions, null references, and non-standard API responses before they reach production.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-violet-500/30 light-mode:border-slate-200 light-mode:bg-slate-50/80">
              <div className="flex items-center gap-2 font-display text-sm font-semibold text-white light-mode:text-slate-900">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">3</span>
                Continuous Learning & Humility
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 light-mode:text-slate-600">
                Eager to review source code, embrace constructive code reviews, and adapt to evolving frameworks.
              </p>
            </div>
          </div>

          <div className="pt-1 text-right text-[11px] font-mono text-slate-400 light-mode:text-slate-500">
            — Marvin R. · Chennai, India
          </div>
        </div>
      )
    }
  },
  {
    id: 1,
    number: "02",
    tabTitle: "Ch. II · Craft",
    leftPage: {
      kicker: "Chapter II · The Stack",
      title: "Backend Craftsmanship",
      pageNumber: "03",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-sm text-slate-300 light-mode:text-slate-700">
            My backend development centers on building reliable enterprise services using the <strong>Spring Boot</strong> and <strong>Java ecosystem</strong>:
          </p>

          <ul className="space-y-2.5 text-xs text-slate-300 light-mode:text-slate-600">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span><strong>Spring Boot 3</strong>: 3-tier layering (Controller ➔ Service ➔ Repository) with clear DTO mappings.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span><strong>Spring Data JPA & Hibernate</strong>: Normalized schemas, HQL queries, and database relationship management.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span><strong>Security & RBAC</strong>: Stateless JWT token issuance, BCrypt password encryption, and endpoint guards.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span><strong>RESTful API Standards</strong>: Idempotent CRUD operations, semantic HTTP codes, and OpenAPI validation.</span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {["Spring Boot", "Hibernate", "MySQL", "JWT", "REST APIs", "Maven"].map(t => (
              <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-violet-200 light-mode:border-slate-200 light-mode:bg-slate-100 light-mode:text-slate-800">
                {t}
              </span>
            ))}
          </div>
        </div>
      )
    },
    rightPage: {
      kicker: "Frontend Discipline",
      title: "Component & UI Engineering",
      pageNumber: "04",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-sm text-slate-300 light-mode:text-slate-700">
            A backend is only as good as the interface that presents it. On the client side, I engineer modular, fast, and accessible experiences:
          </p>

          <ul className="space-y-2.5 text-xs text-slate-300 light-mode:text-slate-600">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span><strong>React Architecture</strong>: Declarative, component-driven UI with clean separation of state and presentation.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span><strong>Tailwind CSS & Design Systems</strong>: Responsive, mobile-first layouts with dark/light mode consistency.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span><strong>State & Async Flow</strong>: Predictable data fetching using Axios interceptors and custom React hooks.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span><strong>Performance & 3D</strong>: Smooth WebGL canvas integrations, interactive physics cards, and micro-interactions.</span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {["React.js", "Tailwind CSS", "Axios", "Vite", "WebGL", "Framer Motion"].map(t => (
              <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-cyan-200 light-mode:border-slate-200 light-mode:bg-slate-100 light-mode:text-slate-800">
                {t}
              </span>
            ))}
          </div>
        </div>
      )
    }
  },
  {
    id: 2,
    number: "03",
    tabTitle: "Ch. III · Growth",
    leftPage: {
      kicker: "Chapter III · Collaboration",
      title: "Teamwork & Git Discipline",
      pageNumber: "05",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-sm text-slate-300 light-mode:text-slate-700">
            Software development is a collaborative endeavor. I place high value on team harmony, clear documentation, and standard version control:
          </p>

          <div className="space-y-2.5 text-xs text-slate-300 light-mode:text-slate-600">
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5 light-mode:border-slate-200 light-mode:bg-slate-50">
              <strong className="text-white light-mode:text-slate-900">Git & GitHub Best Practices:</strong>
              <p className="mt-1">Atomic, descriptive commits, clean feature branching, and thorough pull-request communication.</p>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5 light-mode:border-slate-200 light-mode:bg-slate-50">
              <strong className="text-white light-mode:text-slate-900">API Documentation:</strong>
              <p className="mt-1">Clear endpoint contracts using Postman collections and OpenAPI specifications to keep frontend and backend synchronized.</p>
            </div>
          </div>

          <div className="book-quote text-xs">
            “The best engineers are those who make their teammates better through clarity and collaboration.”
          </div>
        </div>
      )
    },
    rightPage: {
      kicker: "Looking Ahead",
      title: "Ready to Make an Impact",
      pageNumber: "06",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-sm text-slate-300 light-mode:text-slate-700">
            Having presented academic research at <strong>ICETEMA-2K26</strong> and built end-to-end full-stack systems,
            I am seeking an entry-level opportunity to contribute, solve real problems, and grow within an engineering team.
          </p>

          <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-3.5 light-mode:border-violet-200 light-mode:bg-violet-50">
            <div className="flex items-center gap-2 font-display text-xs font-bold text-violet-300 light-mode:text-violet-800">
              <Award size={16} /> Research Presenter · ICETEMA-2K26
            </div>
            <p className="mt-1.5 text-xs text-slate-300 light-mode:text-slate-700">
              Presented “Energy Efficient Blockchain System for Logistics” and received a Certificate of Appreciation.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href="#projects"
              className="primary-button !text-xs !py-2 !px-4 flex-1 justify-center inline-flex items-center gap-1.5"
            >
              Explore Projects <ArrowRight size={13} />
            </a>
            <a
              href="#contact"
              className="secondary-button !text-xs !py-2 !px-4 flex-1 justify-center inline-flex items-center gap-1.5"
            >
              Let's Talk <Sparkles size={13} />
            </a>
          </div>

          <div className="text-center text-[11px] font-mono text-slate-500">
            Open to opportunities in Chennai & Remote
          </div>
        </div>
      )
    }
  }
];

function BookPage({ page, isLeft, onTurn, canTurn }) {
  return (
    <div
      className={`book-page ${isLeft ? "book-page-left" : "book-page-right"} p-6 sm:p-8 flex flex-col justify-between h-full relative select-none`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="book-kicker">{page.kicker}</span>
          {isLeft ? (
            <BookOpen size={16} className="text-violet-400 opacity-70" />
          ) : (
            <Sparkles size={16} className="text-cyan-400 opacity-70" />
          )}
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white light-mode:text-slate-900 mb-4">
          {page.title}
        </h3>
        {page.content}
      </div>

      <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500 light-mode:border-slate-200">
        <span>{isLeft ? "JOURNAL OF MARVIN R." : "CONTINUOUS GROWTH"}</span>
        <span>— {page.pageNumber} —</span>
      </div>

      {/* Interactive page curl dog-ear cue */}
      {canTurn && (
        <button
          type="button"
          onClick={onTurn}
          className={`page-dogear ${isLeft ? "page-dogear-left" : "page-dogear-right"}`}
          title={isLeft ? "Turn to previous chapter" : "Turn to next chapter"}
          aria-label={isLeft ? "Previous page" : "Next page"}
        >
          <span className="dogear-fold" />
          <span className="dogear-hint">{isLeft ? "◀ Prev" : "Next ▶"}</span>
        </button>
      )}
    </div>
  );
}

export default function DeveloperBook({ light }) {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [flippingState, setFlippingState] = useState(null);

  const turnToNext = () => {
    if (flippingState || currentChapter >= chapters.length - 1) return;
    setFlippingState({
      direction: "next",
      fromChapter: currentChapter,
      toChapter: currentChapter + 1
    });
  };

  const turnToPrev = () => {
    if (flippingState || currentChapter <= 0) return;
    setFlippingState({
      direction: "prev",
      fromChapter: currentChapter,
      toChapter: currentChapter - 1
    });
  };

  const goToChapter = (targetIndex) => {
    if (flippingState || targetIndex === currentChapter) return;
    if (targetIndex > currentChapter) {
      setFlippingState({
        direction: "next",
        fromChapter: currentChapter,
        toChapter: targetIndex
      });
    } else {
      setFlippingState({
        direction: "prev",
        fromChapter: currentChapter,
        toChapter: targetIndex
      });
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        turnToNext();
      } else if (e.key === "ArrowLeft") {
        turnToPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentChapter, flippingState]);

  // Determine which page data to display on the base layer during a flip
  const displayChapter = flippingState ? flippingState.fromChapter : currentChapter;
  const targetChapter = flippingState ? flippingState.toChapter : currentChapter;

  const baseLeftPage = flippingState
    ? (flippingState.direction === "next"
        ? chapters[flippingState.fromChapter].leftPage
        : chapters[flippingState.toChapter].leftPage)
    : chapters[currentChapter].leftPage;

  const baseRightPage = flippingState
    ? (flippingState.direction === "next"
        ? chapters[flippingState.toChapter].rightPage
        : chapters[flippingState.fromChapter].rightPage)
    : chapters[currentChapter].rightPage;

  return (
    <div className="book-wrapper">
      {/* Chapter Selection Pills */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {chapters.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => goToChapter(idx)}
            className={`chapter-pill ${currentChapter === idx ? "chapter-pill-active" : ""}`}
            aria-label={`Open ${ch.tabTitle}`}
            disabled={!!flippingState}
          >
            {ch.tabTitle}
          </button>
        ))}
      </div>

      {/* 3D Book Cover & Pages */}
      <div className="book-cover">
        {/* Silk Bookmark Ribbon */}
        <div className="book-ribbon" aria-hidden="true">
          <div className="book-ribbon-body" />
          <div className="book-ribbon-tip" />
        </div>

        {/* Book Pages Container */}
        <div className="book-pages-container relative min-h-[490px] md:min-h-[510px]">
          {/* Central Spine Crease */}
          <div className="book-spine-crease hidden md:block" aria-hidden="true" />

          {/* Dynamic spine depth shadow that deepens during flip */}
          {flippingState && (
            <motion.div
              className="dynamic-spine-shadow hidden md:block"
              initial={{ opacity: 0.2, scaleX: 1 }}
              animate={{ opacity: [0.2, 0.75, 0.2], scaleX: [1, 2.4, 1] }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          )}

          {/* Base Open Spread (Underneath) */}
          <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full">
            <BookPage
              page={baseLeftPage}
              isLeft={true}
              onTurn={turnToPrev}
              canTurn={!flippingState && currentChapter > 0}
            />
            <BookPage
              page={baseRightPage}
              isLeft={false}
              onTurn={turnToNext}
              canTurn={!flippingState && currentChapter < chapters.length - 1}
            />
          </div>

          {/* 3D Turning Page Leaf */}
          {flippingState && (
            <AnimatePresence>
              {flippingState.direction === "next" ? (
                <motion.div
                  key={`leaf-next-${flippingState.fromChapter}-${flippingState.toChapter}`}
                  className="flipping-leaf flipping-leaf-next"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -180 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.37, 0, 0.2, 1]
                  }}
                  onAnimationComplete={() => {
                    setCurrentChapter(flippingState.toChapter);
                    setFlippingState(null);
                  }}
                >
                  {/* Front Face: Outgoing Right Page */}
                  <div className="leaf-face leaf-face-front">
                    <BookPage
                      page={chapters[flippingState.fromChapter].rightPage}
                      isLeft={false}
                      canTurn={false}
                    />
                    <motion.div
                      className="leaf-shadow-overlay leaf-shadow-front"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.45, 0.85] }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                    <div className="leaf-edge-shadow leaf-edge-shadow-right" />
                  </div>

                  {/* Back Face: Incoming Left Page */}
                  <div className="leaf-face leaf-face-back">
                    <BookPage
                      page={chapters[flippingState.toChapter].leftPage}
                      isLeft={true}
                      canTurn={false}
                    />
                    <motion.div
                      className="leaf-shadow-overlay leaf-shadow-back"
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: [0.85, 0.45, 0] }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                    <div className="leaf-edge-shadow leaf-edge-shadow-left" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`leaf-prev-${flippingState.fromChapter}-${flippingState.toChapter}`}
                  className="flipping-leaf flipping-leaf-prev"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 180 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.37, 0, 0.2, 1]
                  }}
                  onAnimationComplete={() => {
                    setCurrentChapter(flippingState.toChapter);
                    setFlippingState(null);
                  }}
                >
                  {/* Front Face: Outgoing Left Page */}
                  <div className="leaf-face leaf-face-front">
                    <BookPage
                      page={chapters[flippingState.fromChapter].leftPage}
                      isLeft={true}
                      canTurn={false}
                    />
                    <motion.div
                      className="leaf-shadow-overlay leaf-shadow-back"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.45, 0.85] }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                    <div className="leaf-edge-shadow leaf-edge-shadow-left" />
                  </div>

                  {/* Back Face: Incoming Right Page */}
                  <div className="leaf-face leaf-face-back-prev">
                    <BookPage
                      page={chapters[flippingState.toChapter].rightPage}
                      isLeft={false}
                      canTurn={false}
                    />
                    <motion.div
                      className="leaf-shadow-overlay leaf-shadow-front"
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: [0.85, 0.45, 0] }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                    <div className="leaf-edge-shadow leaf-edge-shadow-right" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Book Bottom Controls: Prev / Next / Turn Pages */}
      <div className="mt-6 flex items-center justify-between px-2">
        <button
          type="button"
          onClick={turnToPrev}
          disabled={currentChapter === 0 || !!flippingState}
          className="book-turn-btn"
          aria-label="Previous Chapter"
          title="Turn to previous page"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="text-center">
          <p className="text-xs font-semibold text-slate-300 light-mode:text-slate-700">
            Chapter {currentChapter + 1} of {chapters.length} · {chapters[currentChapter].tabTitle}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Click corners or arrows to turn pages in 3D
          </p>
        </div>

        <button
          type="button"
          onClick={turnToNext}
          disabled={currentChapter === chapters.length - 1 || !!flippingState}
          className="book-turn-btn"
          aria-label="Next Chapter"
          title="Turn to next page"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
