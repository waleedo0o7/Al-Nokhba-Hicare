import React from "react";

interface LexicalNode {
  type?: string;
  tag?: string;
  listType?: "bullet" | "number" | "check";
  text?: string;
  format?: number | string;
  url?: string;
  fields?: {
    url?: string;
    newTab?: boolean;
  };
  newTab?: boolean;
  children?: LexicalNode[];
}

export interface RichTextData {
  root?: {
    children?: LexicalNode[];
    [k: string]: unknown;
  };
  [k: string]: unknown;
}

function sanitizeHref(rawUrl: string | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== "string") {
    return null;
  }
  const trimmed = rawUrl.trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }
  return null;
}

function renderFormattedText(
  text: string,
  format: number | string | undefined,
  key: string,
): React.ReactNode {
  let content: React.ReactNode = text;
  const numericFormat = typeof format === "number" ? format : 0;

  if (numericFormat & 16) {
    content = <code>{content}</code>;
  }
  if (numericFormat & 1) {
    content = <strong>{content}</strong>;
  }
  if (numericFormat & 2) {
    content = <em>{content}</em>;
  }
  if (numericFormat & 4) {
    content = <s>{content}</s>;
  }
  if (numericFormat & 8) {
    content = <u>{content}</u>;
  }
  if (numericFormat & 32) {
    content = <sub>{content}</sub>;
  }
  if (numericFormat & 64) {
    content = <sup>{content}</sup>;
  }

  return <React.Fragment key={key}>{content}</React.Fragment>;
}

function renderNode(node: LexicalNode, key: string): React.ReactNode {
  if (!node || typeof node !== "object") {
    return null;
  }

  if (node.type === "text") {
    return renderFormattedText(node.text ?? "", node.format, key);
  }

  if (node.type === "linebreak") {
    return <br key={key} />;
  }

  const children = Array.isArray(node.children)
    ? node.children.map((child, idx) => renderNode(child, `${key}-${idx}`))
    : null;

  switch (node.type) {
    case "paragraph":
      return <p key={key}>{children}</p>;

    case "heading": {
      const tag = node.tag;
      if (tag === "h1") return <h1 key={key}>{children}</h1>;
      if (tag === "h2") return <h2 key={key}>{children}</h2>;
      if (tag === "h3") return <h3 key={key}>{children}</h3>;
      if (tag === "h4") return <h4 key={key}>{children}</h4>;
      if (tag === "h5") return <h5 key={key}>{children}</h5>;
      if (tag === "h6") return <h6 key={key}>{children}</h6>;
      return <h2 key={key}>{children}</h2>;
    }

    case "list":
      if (node.listType === "number") {
        return <ol key={key}>{children}</ol>;
      }
      return <ul key={key}>{children}</ul>;

    case "listitem":
      return <li key={key}>{children}</li>;

    case "quote":
      return <blockquote key={key}>{children}</blockquote>;

    case "link":
    case "autolink": {
      const href = sanitizeHref(node.fields?.url ?? node.url);
      if (!href) {
        return <React.Fragment key={key}>{children}</React.Fragment>;
      }
      const openNewTab = Boolean(node.fields?.newTab ?? node.newTab);
      return (
        <a
          key={key}
          href={href}
          target={openNewTab ? "_blank" : undefined}
          rel={openNewTab ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    default:
      return children ? (
        <React.Fragment key={key}>{children}</React.Fragment>
      ) : null;
  }
}

export function RichText({ data }: { data: RichTextData | null | undefined }) {
  const nodes = data?.root?.children;
  if (!Array.isArray(nodes) || nodes.length === 0) {
    return null;
  }

  return (
    <div>
      {nodes.map((node, index) => renderNode(node, `rt-${index}`))}
    </div>
  );
}
