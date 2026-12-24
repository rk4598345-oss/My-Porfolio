"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Plus, X } from "lucide-react";
import { categories, featured, projects, type Project } from "./projects";

function wrap(index: number, total: number) {
  return (index + total) % total;
}

function Poster({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <Image
      src={`/posters/${project.id}.webp`}
      alt=""
      fill
      unoptimized
      loading={eager ? "eager" : "lazy"}
      draggable={false}
    />
  );
}

function VideoPlayer({ list, start, close }: {
  list: Project[];
  start: number;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const project = list[index];

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  function advance(step: number) {
    setIndex(current => wrap(current + step, list.length));
  }

  return (
    <dialog
      ref={dialog}
      aria-label={project.title}
      onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") advance(-1);
        if (event.key === "ArrowRight") advance(1);
      }}
    >
      <div className="player">
        <div className="player-head">
          <div aria-live="polite">
            <small>{project.category}</small>
            <h3>{project.title}</h3>
          </div>
          <button className="circle" onClick={close} aria-label="Close video"><X /></button>
        </div>
        <iframe
          key={project.id}
          className={project.portrait ? "portrait" : ""}
          src={`https://drive.google.com/file/d/${project.id}/preview`}
          title={project.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
        <div className="player-foot">
          <a href={`https://drive.google.com/file/d/${project.id}/view`} target="_blank" rel="noopener">
            Open in Drive <ArrowUpRight size={16} />
          </a>
          <Controls index={index} count={list.length} advance={advance} />
        </div>
      </div>
    </dialog>
  );
}

function Controls({ index, count, advance }: {
  index: number;
  count: number;
  advance: (step: number) => void;
}) {
  return (
    <div className="controls">
      <button className="circle" onClick={() => advance(-1)} aria-label="Previous video"><ArrowLeft /></button>
      <div className="counter" aria-live="polite">
        {String(index + 1).padStart(2, "0")}
        <span className="track"><span style={{ width: `${100 * (index + 1) / count}%` }} /></span>
        <span>{String(count).padStart(2, "0")}</span>
      </div>
      <button className="circle" onClick={() => advance(1)} aria-label="Next video"><ArrowRight /></button>
    </div>
  );
}

export function Showcase() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const touchStart = useRef({ x: 0, y: 0 });

  function advance(step: number) {
    setCurrent(i => wrap(i + step, featured.length));
  }

  return (
    <div
      className="showcase"
      role="region"
      aria-label="Featured videos"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if (playing !== null) return;
        if (event.key === "ArrowLeft") advance(-1);
        if (event.key === "ArrowRight") advance(1);
      }}
    >
      <div className="reel"
        onTouchStart={event => {
          const { clientX, clientY } = event.touches[0];
          touchStart.current = { x: clientX, y: clientY };
        }}
        onTouchEnd={event => {
          const { clientX, clientY } = event.changedTouches[0];
          const shift = touchStart.current.x - clientX;
          if (Math.abs(shift) > Math.max(45, Math.abs(touchStart.current.y - clientY))) {
            advance(Math.sign(shift));
          }
        }}
      >
        {featured.map((project, index) => {
          const offset = wrap(index - current + 3, featured.length) - 3;
          return (
            <button
              key={project.id}
              className="frame"
              data-position={offset}
              tabIndex={offset === 0 ? 0 : -1}
              aria-label={`Play ${project.title}`}
              onClick={() => setPlaying(index)}
            >
              <Poster project={project} eager />
              <span className="play"><Play fill="currentColor" strokeWidth={1} /></span>
              <span className="caption">{project.title}</span>
            </button>
          );
        })}
      </div>
      <Controls index={current} count={featured.length} advance={advance} />
      {playing !== null && <VideoPlayer list={featured} start={playing} close={() => setPlaying(null)} />}
    </div>
  );
}

const pageSize = 9;

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [visible, setVisible] = useState(pageSize);
  const [playing, setPlaying] = useState<number | null>(null);
  const list = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by category">
        {["All", ...categories].map(category => (
          <button
            key={category}
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setVisible(pageSize);
            }}
          >{category}</button>
        ))}
      </div>
      <div className="gallery">
        {list.slice(0, visible).map((project, index) => (
          <button className="project" key={project.id} onClick={() => setPlaying(index)}>
            <span className="still">
              <Poster project={project} />
              <span className="play"><Play fill="currentColor" size={18} /></span>
            </span>
            <strong>{project.title}</strong>
            <small>{project.category}</small>
          </button>
        ))}
      </div>
      {list.length > visible &&
        <button className="pill more" onClick={() => setVisible(n => n + pageSize)}>
          Show more <Plus size={18} />
        </button>
      }
      {playing !== null && <VideoPlayer list={list} start={playing} close={() => setPlaying(null)} />}
    </>
  );
}