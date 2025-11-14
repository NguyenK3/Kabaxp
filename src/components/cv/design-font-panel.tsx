"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { X } from "lucide-react";

/* =========================================
   Utils: color conversions HEX <-> RGB <-> HSV
   ========================================= */

type RGB = { r: number; g: number; b: number };
type HSV = { h: number; s: number; v: number }; // h: 0..360, s/v: 0..100

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "").trim();
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h.padEnd(6, "0");
  const n = parseInt(v, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex({ r, g, b }: RGB) {
  const to = (n: number) => n.toString(16).padStart(2, "0");
  return `#${to(clamp(Math.round(r), 0, 255))}${to(clamp(Math.round(g), 0, 255))}${to(
    clamp(Math.round(b), 0, 255)
  )}`.toLowerCase();
}

function rgbToHsv({ r, g, b }: RGB): HSV {
  const r1 = r / 255,
    g1 = g / 255,
    b1 = b / 255;
  const max = Math.max(r1, g1, b1);
  const min = Math.min(r1, g1, b1);
  const d = max - min;
  let h = 0;

  if (d !== 0) {
    switch (max) {
      case r1:
        h = ((g1 - b1) / d) % 6;
        break;
      case g1:
        h = (b1 - r1) / d + 2;
        break;
      default:
        h = (r1 - g1) / d + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : (d / max) * 100;
  const v = max * 100;
  return { h, s, v };
}

function hsvToRgb({ h, s, v }: HSV): RGB {
  const s1 = s / 100;
  const v1 = v / 100;
  const c = v1 * s1;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v1 - c;

  let r1 = 0,
    g1 = 0,
    b1 = 0;
  if (h >= 0 && h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: (r1 + m) * 255,
    g: (g1 + m) * 255,
    b: (b1 + m) * 255,
  };
}

function normalizeHex(input: string): string {
  const hex = input.replace(/[^0-9a-f]/gi, "").slice(0, 6);
  if (hex.length === 3) {
    const [a, b, c] = hex.split("");
    return `#${a}${a}${b}${b}${c}${c}`.toLowerCase();
  }
  return `#${hex.padEnd(6, "0")}`.toLowerCase();
}

/* =========================================
   Reusable HSV Picker (like your 2nd image)
   ========================================= */

function HSVPicker({
  hex,
  onChange,
}: {
  hex: string;
  onChange: (hex: string) => void;
}) {
  const hsvFromHex = useMemo(() => rgbToHsv(hexToRgb(hex)), [hex]);
  const [h, setH] = useState(hsvFromHex.h);
  const [s, setS] = useState(hsvFromHex.s);
  const [v, setV] = useState(hsvFromHex.v);

  // keep local HSV in sync when hex prop changes from the outside
  useEffect(() => {
    const { h, s, v } = hsvFromHex;
    setH(h);
    setS(s);
    setV(v);
  }, [hsvFromHex]);

  // containers
  const svRef = useRef<HTMLDivElement>(null);
  const hRef = useRef<HTMLDivElement>(null);

  const commit = (hh = h, ss = s, vv = v) => {
    const next = rgbToHex(hsvToRgb({ h: hh, s: ss, v: vv }));
    onChange(next);
  };

  // drag handlers for SV square
  const handleSV = (clientX: number, clientY: number) => {
    const el = svRef.current!;
    const rect = el.getBoundingClientRect();
    const x = clamp(clientX - rect.left, 0, rect.width);
    const y = clamp(clientY - rect.top, 0, rect.height);
    const sat = clamp((x / rect.width) * 100, 0, 100);
    const val = clamp(100 - (y / rect.height) * 100, 0, 100);
    setS(sat);
    setV(val);
    commit(h, sat, val);
  };

  const onSVPointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const move = (x: number, y: number) => handleSV(x, y);
    const up = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
    const onMouseMove = (ev: MouseEvent) => move(ev.clientX, ev.clientY);
    const onMouseUp = () => up();
    const onTouchMove = (ev: TouchEvent) => {
      const t = ev.touches[0];
      move(t.clientX, t.clientY);
    };
    const onTouchEnd = () => up();

    if ("touches" in e.nativeEvent) {
      const t = e.nativeEvent.touches[0];
      move(t.clientX, t.clientY);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd, { passive: false });
    } else {
      move((e as React.MouseEvent).clientX, (e as React.MouseEvent).clientY);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    }
  };

  // drag handlers for HUE slider
  const handleHue = (clientY: number) => {
    const el = hRef.current!;
    const rect = el.getBoundingClientRect();
    const y = clamp(clientY - rect.top, 0, rect.height);
    const hue = clamp((y / rect.height) * 360, 0, 360);
    setH(hue);
    commit(hue, s, v);
  };

  const onHuePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const move = (y: number) => handleHue(y);
    const up = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
    const onMouseMove = (ev: MouseEvent) => move(ev.clientY);
    const onMouseUp = () => up();
    const onTouchMove = (ev: TouchEvent) => {
      const t = ev.touches[0];
      move(t.clientY);
    };
    const onTouchEnd = () => up();

    if ("touches" in e.nativeEvent) {
      const t = e.nativeEvent.touches[0];
      move(t.clientY);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd, { passive: false });
    } else {
      move((e as React.MouseEvent).clientY);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    }
  };

  // style helpers
  const hueColor = `hsl(${Math.round(h)} 100% 50%)`;
  const svIndicator = {
    left: `calc(${s}% - 7px)`,
    top: `calc(${100 - v}% - 7px)`,
  };
  const hueIndicatorTop = { top: `calc(${(h / 360) * 100}% - 8px)` };

  return (
    <div className="flex gap-3">
      {/* Hue Slider */}
      <div
        ref={hRef}
        onMouseDown={onHuePointerDown}
        onTouchStart={onHuePointerDown}
        className="relative h-40 w-4 cursor-pointer select-none rounded-md"
        style={{
          background:
            "linear-gradient(to bottom, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
        }}
        aria-label="Thanh Hue"
        role="slider"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(h)}
      >
        <div
          className="absolute left-[-4px] h-4 w-6 rounded-full border border-white shadow"
          style={hueIndicatorTop}
        />
      </div>

      {/* SV Square */}
      <div
        ref={svRef}
        onMouseDown={onSVPointerDown}
        onTouchStart={onSVPointerDown}
        className="relative h-40 flex-1 cursor-crosshair select-none rounded-md"
        style={{
          background: `linear-gradient(to right, white, ${hueColor}),
                       linear-gradient(to top, black, transparent)`,
        }}
        aria-label="Bảng Saturation/Value"
      >
        <div
          className="pointer-events-none absolute h-3.5 w-3.5 rounded-full border border-white shadow"
          style={svIndicator}
        />
      </div>
    </div>
  );
}

/* =========================================
   Main panel (same API as trước đó)
   ========================================= */

const FONT_OPTIONS = [
  "Be Vietnam Pro",
  "Inter",
  "Roboto",
  "Open Sans",
  "Merriweather",
];
const THEME_SWATCHES = [
  "#2f3e34",
  "#1f2937",
  "#2563eb",
  "#64748b",
  "#6b7280",
  "#8b5cf6",
  "#7f1d1d",
];

type Props = {
  onClose: () => void;

  color?: string;
  onColorChange?: (hex: string) => void;

  fontFamily?: string;
  onFontFamilyChange?: (font: string) => void;

  fontSizePx?: number;
  onFontSizeChange?: (size: number) => void;

  lineHeight?: number;
  onLineHeightChange?: (lh: number) => void;

  backgroundId?: number | string | null;
  onBackgroundChange?: (id: number | string) => void;
};

export default function DesignFontPanel(props: Props) {
  // Uncontrolled fallbacks
  const [_font, _setFont] = useState(props.fontFamily ?? "Be Vietnam Pro");
  const [_fontSize, _setFontSize] = useState(props.fontSizePx ?? 16);
  const [_lineHeight, _setLineHeight] = useState(props.lineHeight ?? 1.6);
  const [_color, _setColor] = useState(props.color ?? "#515c51");
  const [_bgId, _setBgId] = useState<number | string | null>(
    props.backgroundId ?? 0
  );

  // Controlled wrappers
  const font = props.fontFamily ?? _font;
  const setFont = (v: string) => {
    _setFont(v);
    props.onFontFamilyChange?.(v);
  };

  const fontSize = props.fontSizePx ?? _fontSize;
  const setFontSize = (v: number) => {
    _setFontSize(v);
    props.onFontSizeChange?.(v);
  };

  const lineHeight = props.lineHeight ?? _lineHeight;
  const setLineHeight = (v: number) => {
    _setLineHeight(v);
    props.onLineHeightChange?.(v);
  };

  const color = props.color ?? _color;
  const setColor = (v: string) => {
    _setColor(v);
    props.onColorChange?.(v);
  };

  const bgId = props.backgroundId ?? _bgId;
  const setBgId = (v: number | string) => {
    _setBgId(v);
    props.onBackgroundChange?.(v);
  };

  // If user edits HEX directly, also sync pickers
  const onHexInput = (raw: string) => {
    const hex = normalizeHex(raw);
    setColor(hex);
  };

  return (
    <Card className="rounded-xl bg-white shadow-sm">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/90 px-4 py-3 backdrop-blur">
        <h3 className="text-base font-semibold">Thiết kế &amp; Font</h3>
        <button
          aria-label="Đóng"
          onClick={props.onClose}
          className="hover:bg-muted rounded-md p-2"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="max-h-[70dvh] space-y-6 overflow-auto px-4 py-4">
        {/* FONT CHỮ */}
        <section>
          <p className="mb-2 text-sm font-medium">FONT CHỮ</p>
          <Select
            value={font}
            onValueChange={setFont}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Chọn font" />
            </SelectTrigger>
            <SelectContent>
              {FONT_OPTIONS.map((f) => (
                <SelectItem
                  key={f}
                  value={f}
                >
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>

        {/* CỠ CHỮ */}
        <section>
          <p className="mb-2 text-sm font-medium">CỠ CHỮ</p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground w-16 text-xs">Nhỏ</span>
            <input
              type="range"
              min={12}
              max={22}
              step={1}
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
              className="flex-1"
              aria-label="Cỡ chữ"
            />
            <span className="text-muted-foreground w-16 text-right text-xs">
              Siêu lớn
            </span>
          </div>
        </section>

        {/* KHOẢNG CÁCH DÒNG */}
        <section>
          <p className="mb-2 text-sm font-medium">KHOẢNG CÁCH DÒNG</p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground w-16 text-xs">1.0</span>
            <input
              type="range"
              min={1}
              max={2}
              step={0.1}
              value={lineHeight}
              onChange={(e) => setLineHeight(parseFloat(e.target.value))}
              className="flex-1"
              aria-label="Khoảng cách dòng"
            />
            <span className="text-muted-foreground w-16 text-right text-xs">
              2.0
            </span>
          </div>
        </section>

        {/* MÀU CHỦ ĐỀ */}
        <section>
          <p className="mb-2 text-sm font-medium">MÀU CHỦ ĐỀ</p>

          {/* swatches */}
          <div className="mb-3 flex flex-wrap gap-2">
            {THEME_SWATCHES.map((c) => {
              const active = color.toLowerCase() === c.toLowerCase();
              return (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{ backgroundColor: c }}
                  className={`size-7 rounded-full ring-2 transition hover:opacity-90 ${
                    active ? "ring-black/70 ring-offset-2" : "ring-transparent"
                  }`}
                  aria-pressed={active}
                  aria-label={`Chọn màu ${c}`}
                />
              );
            })}
          </div>

          {/* HSV color picker + inputs */}
          <div className="rounded-lg border p-3">
            <HSVPicker
              hex={color}
              onChange={setColor}
            />

            <div className="mt-3 flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-9 w-16 cursor-pointer rounded-md border p-0"
                aria-label="Chọn màu"
                title={color}
              />

              <div className="relative flex-1">
                <span className="text-muted-foreground pointer-events-none absolute left-2 top-1/2 -translate-y-1/2">
                  #
                </span>
                <Input
                  value={color.replace("#", "")}
                  onChange={(e) => onHexInput(e.target.value)}
                  className="pl-6"
                  inputMode="text"
                  aria-label="Mã màu HEX"
                />
              </div>
            </div>
          </div>
        </section>

        {/* HÌNH NỀN CV */}
        <section>
          <p className="mb-2 text-sm font-medium">HÌNH NỀN CV</p>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 18 }).map((_, i) => {
              const active = bgId === i;
              return (
                <button
                  key={i}
                  onClick={() => setBgId(i)}
                  className={`aspect-[3/4] rounded-lg border bg-gradient-to-br from-slate-50 to-slate-100 hover:shadow ${
                    active ? "ring-2 ring-black/70 ring-offset-2" : ""
                  }`}
                  aria-pressed={active}
                  aria-label={`Chọn hình nền ${i + 1}`}
                />
              );
            })}
          </div>
        </section>
      </div>
    </Card>
  );
}
