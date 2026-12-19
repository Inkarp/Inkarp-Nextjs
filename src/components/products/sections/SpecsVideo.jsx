'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiMaximize2, FiPause, FiPlay, FiX } from 'react-icons/fi';
import { TbRotate360 } from 'react-icons/tb';
import s from './SpecsVideo.module.css';

/* A product video beside the specification table (opt-in: the specs
   section's `video` — { src, poster, label, note }), shown as a turntable
   bay: a dark header that pairs with the spec table's, red viewfinder corners
   round the video, and a tick ruler whose playhead follows the turn. It plays
   muted on a loop; with reduced motion it waits on its first frame until the
   play button is pressed.

   Enlarge (the header button, or a click on the video) opens the same video
   big in a modal <dialog>: it carries on from the same moment, can be paused
   (button, Space or K), and its ruler is a slider, so dragging it turns the
   instrument by hand. Esc, the close button or a click outside closes it; the
   small video then carries on from where the big one stopped.

   The playing state is written straight onto each panel (data-playing,
   aria-label, --turn), so the videos' own events drive it. */

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

const playLabel = (playing) => (playing ? 'Pause the 360° view' : 'Play the 360° view');

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Slider steps across one turn. */
const RANGE_MAX = 1000;

function togglePlayback(player) {
  if (!player) return;
  if (player.paused) player.play().catch(() => {});
  else player.pause();
}

/* Keeps one panel in step with its video: playing state, play button label,
   the ruler's --turn, the time readout and (in the modal) the slider. */
function useTurnSync({ active = true, buttonRef, panelRef, playerRef, rangeRef, scrubbingRef, timeRef }) {
  useEffect(() => {
    const panel = panelRef.current;
    const player = playerRef.current;
    if (!active || !panel || !player) return undefined;

    let frame = 0;
    let shown = '';
    const draw = () => {
      const duration = player.duration;
      if (!(duration > 0)) return;
      const turn = player.currentTime / duration;
      panel.style.setProperty('--turn', turn.toFixed(4));
      const text = `${clock(player.currentTime)} / ${clock(duration)}`;
      if (text !== shown && timeRef?.current) {
        timeRef.current.textContent = text;
        shown = text;
      }
      const range = rangeRef?.current;
      if (range && !scrubbingRef?.current) {
        range.value = String(Math.round(turn * RANGE_MAX));
        range.setAttribute('aria-valuetext', `${clock(player.currentTime)} of ${clock(duration)}`);
      }
    };
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      const playing = !player.paused;
      panel.dataset.playing = String(playing);
      buttonRef.current?.setAttribute('aria-label', playLabel(playing));
      cancelAnimationFrame(frame);
      if (playing) frame = requestAnimationFrame(loop);
      else draw();
    };

    sync();
    const events = ['play', 'pause', 'loadedmetadata', 'seeking', 'seeked'];
    events.forEach((name) => player.addEventListener(name, sync));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => player.removeEventListener(name, sync));
    };
  }, [active, buttonRef, panelRef, playerRef, rangeRef, scrubbingRef, timeRef]);
}

function Corners() {
  return (
    <>
      <span aria-hidden="true" className={`${s.corner} ${s.tl}`} />
      <span aria-hidden="true" className={`${s.corner} ${s.tr}`} />
      <span aria-hidden="true" className={`${s.corner} ${s.bl}`} />
      <span aria-hidden="true" className={`${s.corner} ${s.br}`} />
    </>
  );
}

function PlayButton({ buttonRef, onClick }) {
  return (
    <button aria-label={playLabel(true)} className={s.iconButton} onClick={onClick} ref={buttonRef} type="button">
      <FiPause aria-hidden="true" className={s.iconPause} />
      <FiPlay aria-hidden="true" className={s.iconPlay} />
    </button>
  );
}

function Heading({ id }) {
  return (
    <>
      <span aria-hidden="true" className={s.chip}>
        <TbRotate360 className={s.spin} />
      </span>
      <div className={s.heading}>
        <p className={s.eyebrow}>360° view</p>
        <p className={s.title} id={id}>One full turn</p>
      </div>
    </>
  );
}

function Caption({ as: Tag = 'p', video }) {
  if (!video.label && !video.note) return null;
  return (
    <Tag className={s.caption}>
      {video.label}
      {video.note ? <span className={s.note}>{video.note}</span> : null}
    </Tag>
  );
}

/* The big view, mounted (in a portal on <body>) only while the modal is open. */
function ZoomView({ onClose, startAt, video }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const panelRef = useRef(null);
  const playerRef = useRef(null);
  const buttonRef = useRef(null);
  const timeRef = useRef(null);
  const rangeRef = useRef(null);
  const scrubbingRef = useRef(false);

  useTurnSync({ buttonRef, panelRef, playerRef, rangeRef, scrubbingRef, timeRef });

  useEffect(() => {
    const dialog = dialogRef.current;
    const player = playerRef.current;
    if (!dialog || !player) return undefined;
    if (!dialog.open) dialog.showModal();

    // Carry on from the small video's moment (and keep playing unless motion is reduced).
    const start = () => {
      player.currentTime = startAt;
      if (!prefersReducedMotion()) player.play().catch(() => {});
    };
    if (player.readyState >= 1) start();
    else player.addEventListener('loadedmetadata', start, { once: true });

    // The page behind stays put while the modal is open (keeping the
    // scrollbar's space, so nothing behind shifts sideways).
    const root = document.documentElement;
    const previous = { gutter: root.style.scrollbarGutter, overflow: root.style.overflow };
    root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    return () => {
      player.removeEventListener('loadedmetadata', start);
      root.style.overflow = previous.overflow;
      root.style.scrollbarGutter = previous.gutter;
    };
  }, [startAt]);

  const close = () => dialogRef.current?.close();

  const handleClose = () => onClose(playerRef.current?.currentTime ?? startAt);

  // A click on the dimmed area round the panel (the dialog itself) closes it.
  const handleClick = (event) => {
    if (event.target === event.currentTarget) close();
  };

  // Space or K pauses and plays, except on buttons (which Space already presses).
  const handleKeyDown = (event) => {
    if ((event.key === ' ' || event.key === 'k' || event.key === 'K') && event.target.tagName !== 'BUTTON') {
      event.preventDefault();
      togglePlayback(playerRef.current);
    }
  };

  // Dragging the ruler pauses the turn and shows the chosen moment.
  const scrub = (event) => {
    const player = playerRef.current;
    if (!player || !(player.duration > 0)) return;
    if (!player.paused) player.pause();
    player.currentTime = (Number(event.target.value) / RANGE_MAX) * player.duration;
  };
  const startScrub = () => {
    scrubbingRef.current = true;
  };
  const endScrub = () => {
    scrubbingRef.current = false;
  };

  return (
    <dialog
      aria-labelledby={titleId}
      className={s.modal}
      onClick={handleClick}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
      ref={dialogRef}
    >
      <div className={`${s.panel} ${s.zoomPanel}`} data-playing="false" ref={panelRef}>
        <div className={s.bar}>
          <Heading id={titleId} />
          <PlayButton buttonRef={buttonRef} onClick={() => togglePlayback(playerRef.current)} />
          <button aria-label="Close the 360° view" className={s.iconButton} onClick={close} type="button">
            <FiX aria-hidden="true" />
          </button>
        </div>

        <div className={s.stage}>
          <Corners />
          <video
            aria-label={video.label}
            className={`${s.video} ${s.zoomVideo}`}
            loop
            muted
            onClick={() => togglePlayback(playerRef.current)}
            playsInline
            poster={video.poster}
            preload="auto"
            ref={playerRef}
            src={video.src}
          />
        </div>

        <div className={s.dial}>
          <span className={`${s.track} ${s.scrubTrack}`}>
            <span aria-hidden="true" className={s.fill} />
            <input
              aria-label="Turn position"
              className={s.range}
              defaultValue={0}
              max={RANGE_MAX}
              min={0}
              onBlur={endScrub}
              onChange={scrub}
              onKeyDown={startScrub}
              onKeyUp={endScrub}
              onPointerCancel={endScrub}
              onPointerDown={startScrub}
              onPointerUp={endScrub}
              ref={rangeRef}
              step={1}
              type="range"
            />
          </span>
          <span aria-hidden="true" className={s.time}>
            <span className={s.dot} />
            <span ref={timeRef}>0:00</span>
          </span>
        </div>

        <p className={s.hint}>
          Drag the ruler to turn it by hand
          <span className={s.keys}>
            <kbd>Space</kbd> pause or play · <kbd>Esc</kbd> close
          </span>
        </p>
        <Caption video={video} />
      </div>
    </dialog>
  );
}

export default function SpecsVideo({ video, className = '' }) {
  const panelRef = useRef(null);
  const playerRef = useRef(null);
  const buttonRef = useRef(null);
  const zoomButtonRef = useRef(null);
  const timeRef = useRef(null);
  const resumeRef = useRef(false);
  const [zoomAt, setZoomAt] = useState(null);

  useTurnSync({ buttonRef, panelRef, playerRef, timeRef });

  useEffect(() => {
    if (prefersReducedMotion()) playerRef.current?.pause();
  }, []);

  const openZoom = () => {
    const player = playerRef.current;
    resumeRef.current = player ? !player.paused : false;
    player?.pause();
    setZoomAt(player?.currentTime ?? 0);
  };

  const closeZoom = (time) => {
    const player = playerRef.current;
    setZoomAt(null);
    if (player) {
      player.currentTime = time;
      if (resumeRef.current) player.play().catch(() => {});
    }
    zoomButtonRef.current?.focus();
  };

  return (
    <figure className={`${s.panel} ${s.inlinePanel} ${className}`} data-playing="true" ref={panelRef}>
      <div className={s.bar}>
        <Heading />
        <button
          aria-haspopup="dialog"
          aria-label="Enlarge the 360° view"
          className={s.iconButton}
          onClick={openZoom}
          ref={zoomButtonRef}
          type="button"
        >
          <FiMaximize2 aria-hidden="true" />
        </button>
        <PlayButton buttonRef={buttonRef} onClick={() => togglePlayback(playerRef.current)} />
      </div>

      <div className={s.stage}>
        <Corners />
        <video
          aria-label={video.label}
          autoPlay
          className={`${s.video} ${s.zoomable}`}
          loop
          muted
          onClick={openZoom}
          playsInline
          poster={video.poster}
          preload="metadata"
          ref={playerRef}
          src={video.src}
        />
        <span aria-hidden="true" className={s.enlargeHint}>
          <FiMaximize2 />
          Enlarge
        </span>
      </div>

      <div aria-hidden="true" className={s.dial}>
        <span className={s.track}>
          <span className={s.fill} />
          <span className={s.headRail}>
            <span className={s.head} />
          </span>
        </span>
        <span className={s.time}>
          <span className={s.dot} />
          <span ref={timeRef}>0:00</span>
        </span>
      </div>

      <Caption as="figcaption" video={video} />

      {zoomAt !== null ? createPortal(<ZoomView onClose={closeZoom} startAt={zoomAt} video={video} />, document.body) : null}
    </figure>
  );
}
