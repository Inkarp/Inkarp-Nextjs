"use client";

import Link from"next/link";
import { useCallback, useEffect, useRef, useState } from"react";
import { createPortal } from"react-dom";

const DFLIP_BASE ="/assets/vendor/dflip";

function loadStylesheet(href) {
  if (document.querySelector(`link[href="${href}"]`)) {
    return;
  }

  const link = document.createElement("link");
  link.href = href;
  link.rel ="stylesheet";
  document.head.appendChild(link);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded ==="true") {
        resolve();
      } else {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.cfasync ="false";
    script.addEventListener("load",
      () => {
        script.dataset.loaded ="true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener("error", reject, { once: true });
    document.body.appendChild(script);
  });
}

// One piece of the PDF. A dropped connection is tried again until it works;
// only a real refusal (the file is gone) gives up.
async function fetchPart(file, begin, end, signal) {
  for (let wait = 500; ; wait = Math.min(wait * 2, 8000)) {
    try {
      const response = await fetch(file, { headers: { Range: `bytes=${begin}-${end - 1}` }, signal });
      if (response.status === 206) {
        return {
          data: new Uint8Array(await response.arrayBuffer()),
          total: Number(response.headers.get("Content-Range")?.split("/")[1]),
        };
      }
      // This server only sends whole files.
      if (response.ok) return null;
      if (response.status < 500) throw new Error(`HTTP ${response.status}`, { cause:"refused" });
    } catch (error) {
      if (signal.aborted || error.cause ==="refused") throw error;
    }
    await new Promise((resolve) => window.setTimeout(resolve, wait));
  }
}

// What pdf.js opens, without downloading the PDF whole: it asks for the parts
// each page needs, when it needs them (an issue is 13 to 60 MB).
async function pdfSource(pdfjsLib, file, signal, onRefused) {
  const first = await fetchPart(file, 0, 1, signal);
  if (!first?.total) return { url: file };

  const range = new pdfjsLib.PDFDataRangeTransport(first.total, null);
  range.requestDataRange = (begin, end) => {
    fetchPart(file, begin, end, signal)
      .then((part) => (part ? range.onDataRange(begin, part.data) : onRefused()))
      .catch(() => {
        if (!signal.aborted) onRefused();
      });
  };
  return { disableAutoFetch: true, disableStream: true, range };
}

// Draws one page on a canvas of its own, so the page being read stays on screen
// until the next one is complete.
function drawPage(pdfDoc, number, stageWidth) {
  let cancelled = false;
  let task = null;

  const draw = async () => {
    const page = await pdfDoc.getPage(number);
    if (cancelled) return null;

    const baseViewport = page.getViewport({ scale: 1 });
    const cssScale = stageWidth / baseViewport.width;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale: cssScale * pixelRatio });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    task = page.render({ canvasContext: canvas.getContext("2d"), viewport });
    await task.promise;
    page.cleanup();
    return { canvas, height: baseViewport.height * cssScale };
  };

  const sheet = draw();
  // Whoever shows the page deals with a failure; one drawn ahead may never be shown.
  sheet.catch(() => {});

  return {
    cancel: () => {
      cancelled = true;
      task?.cancel();
    },
    number,
    sheet,
    stageWidth,
  };
}

function MobileMagazineReader({ file, onOpen, title }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const aheadRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [drawnPage, setDrawnPage] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return undefined;
    }

    const updateWidth = () => {
      setStageWidth(Math.max(stage.clientWidth - 24, 280));
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let documentTask = null;
    const downloads = new AbortController();

    const loadPdf = async () => {
      try {
        await loadScript(`${DFLIP_BASE}/js/libs/pdf.min.js`);

        if (!window.pdfjsLib) {
          throw new Error("PDF.js was not available.");
        }

        window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${DFLIP_BASE}/js/libs/pdf.worker.min.js`;
        const source = await pdfSource(window.pdfjsLib, file, downloads.signal, () => {
          if (!cancelled) setError("Could not load this magazine page.");
        });
        if (cancelled) {
          return;
        }
        documentTask = window.pdfjsLib.getDocument(source);
        const loadedPdf = await documentTask.promise;

        if (!cancelled) {
          setPdfDoc(loadedPdf);
          setPageCount(loadedPdf.numPages);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load this magazine page.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      aheadRef.current?.cancel();
      aheadRef.current = null;
      // Leaving the magazine stops its downloads.
      downloads.abort();
      documentTask?.destroy();
    };
  }, [file]);

  useEffect(() => {
    if (!pdfDoc || !stageWidth || !canvasRef.current) {
      return undefined;
    }

    let cancelled = false;
    const ahead = aheadRef.current;
    aheadRef.current = null;
    const isReady = ahead?.number === pageNumber && ahead.stageWidth === stageWidth;
    if (!isReady) ahead?.cancel();
    const drawing = isReady ? ahead : drawPage(pdfDoc, pageNumber, stageWidth);

    const showPage = async () => {
      try {
        const sheet = await drawing.sheet;
        const canvas = canvasRef.current;
        if (cancelled || !sheet || !canvas) {
          return;
        }

        canvas.width = sheet.canvas.width;
        canvas.height = sheet.canvas.height;
        canvas.style.width = `${stageWidth}px`;
        canvas.style.height = `${sheet.height}px`;
        canvas.getContext("2d").drawImage(sheet.canvas, 0, 0);
        // Hands the memory back now: phones allow little for canvases.
        sheet.canvas.width = 0;
        setDrawnPage(pageNumber);
        onOpen();

        // The next page, ready for when it is turned to.
        if (pageNumber < pdfDoc.numPages) {
          aheadRef.current = drawPage(pdfDoc, pageNumber + 1, stageWidth);
        }
      } catch (renderError) {
        if (!cancelled && renderError?.name !=="RenderingCancelledException") {
          setError("Could not render this page.");
        }
      }
    };

    showPage();

    return () => {
      cancelled = true;
      drawing.cancel();
    };
  }, [onOpen, pdfDoc, pageNumber, stageWidth]);

  // A magazine that cannot be shown says so; there is nothing left to wait for.
  useEffect(() => {
    if (error) onOpen();
  }, [error, onOpen]);

  const isTurning = drawnPage > 0 && drawnPage !== pageNumber;

  const goToPrevious = () => {
    setPageNumber((current) => Math.max(current - 1, 1));
  };

  const goToNext = () => {
    setPageNumber((current) => Math.min(current + 1, pageCount || current));
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-navy/20">
      <div
        className="min-h-0 flex-1 overflow-y-auto px-3 py-4"
        ref={stageRef}
      >
        <div className="mx-auto flex min-h-full w-full items-start justify-center">
          {error ? (
            <div className="mt-10 bg-navy/70 px-4 py-3 text-sm text-parchment/80">
              {error}
            </div>
          ) : null}
          {!error ? (
            <canvas
              aria-busy={isTurning}
              aria-label={`${title} page ${pageNumber}`}
              className={`block max-w-full bg-parchment transition-opacity duration-200 ${isTurning ?"opacity-45 delay-150" :""}`}
              ref={canvasRef}
            />
          ) : null}
        </div>
      </div>

      <div className="relative z-20 flex min-h-[64px] items-center justify-between gap-3 border-t border-white/10 bg-navy/75 px-3 py-2 backdrop-blur">
        <button
          aria-label="Previous page"
          className="inline-flex size-11 items-center justify-center border border-white/15 bg-parchment/10 text-2xl text-parchment disabled:opacity-35"
          disabled={pageNumber <= 1 || loading}
          onClick={goToPrevious}
          type="button"
        >
          &#8249;
        </button>
        <div className="min-w-0 text-center">
          <p className="text-sm font-semibold text-parchment">
            {loading ?"Loading..." : `${pageNumber} / ${pageCount ||"-"}`}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-parchment/50">
            {isTurning ?"Loading page..." :"Mobile Reader"}
          </p>
        </div>
        <button
          aria-label="Next page"
          className="inline-flex size-11 items-center justify-center border border-white/15 bg-parchment/10 text-2xl text-parchment disabled:opacity-35"
          disabled={!pageCount || pageNumber >= pageCount || loading}
          onClick={goToNext}
          type="button"
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}

export default function FlipbookPage({ file, title }) {
  const [err, setErr] = useState("");
  const [fallbackMode, setFallbackMode] = useState(false);
  const [isMobileViewer, setIsMobileViewer] = useState(false);
  const [mounted, setMounted] = useState(false);
  // The page loader stays up until the book is open (`data-page-busy`).
  const [bookOpen, setBookOpen] = useState(false);
  const markOpen = useCallback(() => setBookOpen(true), []);
  const shellRef = useRef(null);
  const initedRef = useRef(false);
  const coverTimerRef = useRef(0);

  const recenterBook = () => {
    const shell = shellRef.current;
    if (!shell) {
      return;
    }

    const wrappers = shell.querySelectorAll(".df-book-wrapper, .df-book-stage, .df-container"
    );

    wrappers.forEach((wrapper) => {
      wrapper.classList.remove("close-left","close-right");
      wrapper.style.left ="0";
      wrapper.style.right ="0";
      wrapper.style.marginLeft ="auto";
      wrapper.style.marginRight ="auto";
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewerMode = () => setIsMobileViewer(mediaQuery.matches);

    updateViewerMode();
    mediaQuery.addEventListener("change", updateViewerMode);

    return () => mediaQuery.removeEventListener("change", updateViewerMode);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow ="hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted]);

  useEffect(() => {
    let cancelled = false;

    fetch(file, { method:"GET", headers: { Range:"bytes=0-0" } })
      .then((response) => {
        if (!cancelled && !response.ok) {
          setErr(`Could not prefetch PDF (HTTP ${response.status}).`);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setErr("Preload blocked. Viewer will still try.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [file]);

  useEffect(() => {
    if (
      !mounted ||
      !file ||
      initedRef.current ||
      fallbackMode ||
      isMobileViewer
    ) {
      return undefined;
    }

    let cancelled = false;

    const setup = async () => {
      try {
        loadStylesheet(`${DFLIP_BASE}/css/dflip.min.css`);
        loadStylesheet(`${DFLIP_BASE}/css/themify-icons.min.css`);

        window.dFlipLocation = DFLIP_BASE;
        await loadScript(`${DFLIP_BASE}/js/libs/jquery.min.js`);
        await loadScript(`${DFLIP_BASE}/js/dflip.min.js`);

        if (cancelled || initedRef.current) {
          return;
        }

        const shell = shellRef.current;
        if (!shell) {
          return;
        }

        const book = document.createElement("div");
        book.className ="_df_book h-full w-full";
        book.id ="flipbook_embed";
        book.setAttribute("source", file);
        book.addEventListener("df-error",
          () => {
            if (!cancelled) {
              setErr("DearFlip failed to render the PDF.");
              setFallbackMode(true);
            }
          },
          { passive: true }
        );

        shell.replaceChildren(book);

        window.option_flipbook_embed = {
          webgl: false,
          backgroundColor:"transparent",
          duration: 800,
          pageMode: 2,
          singlePageMode: 1,
          autoEnableOutline: false,
          autoEnableThumbnail: false,
          openPage: 1,
          maxTextureSize: 4096,
          enableDownload: true,
          soundEnable: false,
          scrollWheel: false,
          forceFit: true,
          height:"100%",
          paddingTop: 16,
          paddingRight: 44,
          paddingBottom: 104,
          paddingLeft: 44,
          hideControls:"outline,thumbnail,sound,pageMode,download,search,startPage,endPage",
          onReady: () => {
            // The book is laid out, but its cover is still blank paper: it is
            // open once the cover has been drawn.
            const readyAt = Date.now();
            let drawing = false;
            window.clearInterval(coverTimerRef.current);
            coverTimerRef.current = window.setInterval(() => {
              if (shell.querySelector(".df-cover-page .df-page-loading")) {
                drawing = true;
              } else if (drawing || Date.now() - readyAt > 1000) {
                window.clearInterval(coverTimerRef.current);
                markOpen();
              }
            }, 80);
            window.setTimeout(recenterBook, 120);
            window.setTimeout(recenterBook, 680);
          },
          onFlip: () => {
            window.setTimeout(recenterBook, 120);
            window.setTimeout(recenterBook, 860);
          },
          pdfjs: { disableRange: false, cMapPacked: true },
        };

        if (window.DFLIP && typeof window.DFLIP.parseBooks ==="function") {
          window.DFLIP.parseBooks();
          initedRef.current = true;
        } else {
          setErr("DearFlip script loaded, but parser was not available.");
          setFallbackMode(true);
        }
      } catch {
        if (!cancelled) {
          setErr("DearFlip assets failed to load.");
          setFallbackMode(true);
        }
      }
    };

    setup();

    return () => {
      cancelled = true;
    };
  }, [file, fallbackMode, mounted, isMobileViewer, markOpen]);

  useEffect(() => () => window.clearInterval(coverTimerRef.current), []);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || fallbackMode) {
      return undefined;
    }

    const handleInteraction = () => {
      window.setTimeout(recenterBook, 120);
      window.setTimeout(recenterBook, 860);
    };

    shell.addEventListener("click", handleInteraction);
    shell.addEventListener("pointerup", handleInteraction);

    return () => {
      shell.removeEventListener("click", handleInteraction);
      shell.removeEventListener("pointerup", handleInteraction);
    };
  }, [fallbackMode]);

  const content = (
    <main
      className="fixed inset-0 z-[9999] flex flex-col bg-navy text-parchment"
      data-keep-page
      data-page-busy={bookOpen || fallbackMode ? undefined : ""}
      id="flipbook-page"
      style={{
        backgroundPosition:"center center",
        backgroundRepeat:"no-repeat",
        backgroundSize:"cover",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-navy/35"
      />

      <style jsx global>{`
        #flipbook-page {
          background-image: url("/assets/catalyst/BgCatalyst.jpg");
        }

        @media (max-width: 767px) {
          #flipbook-page {
            background-image: url("/assets/catalyst/BgCatalyst-phone.webp");
          }
        }

        #flipbook-page .df-container {
          height: 100% !important;
          min-height: 0 !important;
          margin-left: auto !important;
          margin-right: auto !important;
          overflow: hidden !important;
        }

        #flipbook-page .df-book-stage {
          left: 0 !important;
          right: 0 !important;
          overflow: hidden !important;
          margin-left: auto !important;
          margin-right: auto !important;
          padding: 16px 44px 104px !important;
        }

        #flipbook-page .df-book-wrapper,
        #flipbook-page .df-book-wrapper.close-left,
        #flipbook-page .df-book-wrapper.close-right {
          left: 0 !important;
          right: 0 !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }

        #flipbook-page .df-container.df-sidemenu-open .df-book-stage {
          padding: 16px 44px 104px !important;
        }

        #flipbook-page ._df_book {
          height: 100% !important;
          min-height: 0 !important;
          width: 100% !important;
        }

        #flipbook-page .df-floating .df-ui-controls {
          bottom: 24px !important;
        }

        #flipbook-page .df-ui-wrapper.df-ui-controls {
          max-width: calc(100vw - 32px);
        }

        #flipbook-page .df-ui-download {
          display: none !important;
        }

        #flipbook-page .magazine-mobile-frame {
          background: rgba(0, 0, 0, 0.28);
        }
      `}</style>

      {err ? (
        <div className="pointer-events-none absolute left-4 top-24 z-20 bg-navy/70 px-3 py-2 text-xs text-parchment/80">
          {err}
        </div>
      ) : null}

      <div className="relative z-20 grid min-h-[60px] grid-cols-[auto_1fr] items-center gap-3 border-b border-white/10 bg-navy/70 px-3 py-2 backdrop-blur sm:grid-cols-[auto_1fr_auto] sm:px-6">
        <Link
          className="inline-flex h-10 shrink-0 items-center justify-center border border-line-light bg-parchment/10 px-3 text-sm font-semibold text-parchment transition hover:bg-parchment hover:text-ink-soft sm:px-4"
          href="/catalystcue"
        >
          Back
        </Link>
        <div className="min-w-0 text-center sm:pr-[72px]">
          <p className="text-[11px] uppercase tracking-wide text-parchment/60 sm:text-xs">
            Magazine
          </p>
          <p className="truncate  text-sm font-semibold text-parchment sm:text-lg">
            {title}
          </p>
        </div>
      </div>

      <div className="relative z-10 grid min-h-0 w-full flex-1 place-items-center overflow-hidden">
        {isMobileViewer ? (
          <MobileMagazineReader file={file} key={file} onOpen={markOpen} title={title} />
        ) : !fallbackMode ? (
          <div
            className="h-full min-h-0 w-full overflow-hidden"
            ref={shellRef}
          />
        ) : (
          <object className="h-full min-h-0 w-full" data={file} type="application/pdf">
            <iframe className="h-full w-full border-0" src={file} title={title} />
          </object>
        )}
      </div>
    </main>
  );

  return mounted ? createPortal(content, document.body) : <span data-page-busy="" hidden />;
}
