/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full aspect-[16/10] object-cover object-top transition-all duration-[3s] ease-in-out group-hover:object-bottom"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  liveUrl?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  liveUrl,
  links,
  className,
}: Props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
      className={cn(
        "group flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        {liveUrl ? (
          <Link
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative w-full aspect-[16/10] overflow-hidden bg-muted"
          >
            <iframe
              src={liveUrl}
              title={title}
              className="w-[200%] h-[200%] origin-top-left scale-50 border-0 pointer-events-none"
              loading="lazy"
            />
          </Link>
        ) : video ? (
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full aspect-[16/10] object-cover"
            />
          </Link>
        ) : image ? (
          <div
            className="block cursor-pointer"
            onClick={() => setShowModal(true)}
          >
            <ProjectImage src={image} alt={title} />
          </div>
        ) : (
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="w-full aspect-[16/10] bg-muted" />
          </Link>
        )}
      </div>
    </div>

      {showModal && image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[80vh] overflow-hidden rounded-xl bg-background border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/80 transition-colors"
              onClick={() => setShowModal(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover object-top animate-auto-scroll"
            />
          </div>
        </div>
      )}
    </>
  );
}
