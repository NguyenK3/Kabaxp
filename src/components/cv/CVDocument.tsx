// import React from "react";
// import {
//   Document,
//   Page,
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   Font,
//   pdf,
//   Svg,
//   Path,
//   Rect,
//   Circle,
// } from "@react-pdf/renderer";
//
// /* ======================================================
//    CVDocument for @react-pdf/renderer (VN-safe, match preview)
//    - Sửa Unknown font format: đăng ký font khi render (ensureVietnameseFonts)
//    - Thêm ICON vector (SVG) cho Liên hệ + Học vấn giống preview
//    - Căn hàng kỹ năng: tên bên trái, chấm bên phải (giống screenshot)
//    - Sở thích: KHÔNG bullet, mỗi dòng là 1 item (giống screenshot)
//    - Thêm đường kẻ mảnh dưới phần Sở thích
//    - Rút gọn (ellipsis) cho chuỗi quá dài ở Liên hệ để giống “…”
//    ====================================================== */
//
// // ===== Types =====
// export type Level = "Cơ bản" | "Trung bình" | "Tốt" | "Thành thạo";
//
// export type CVData = {
//   fullName: string;
//   title: string;
//   avatarDataUrl: string | null;
//   themeColor: string; // hex like #515c51
//   asideBg?: string; // nếu không truyền sẽ tự tính từ themeColor
//
//   contact: {
//     phone: string;
//     birthday: string;
//     email: string;
//     facebook: string;
//     address: string;
//     extra?: { label: string; value: string }[];
//   };
//
//   educations: {
//     id: string;
//     major: string;
//     start: string;
//     end: string;
//     school: string;
//     desc: string;
//   }[];
//
//   skills: { name: string; level: Level }[];
//   interests: string[];
//   references: { text: string }[];
//
//   objective: string;
//
//   experiences: {
//     id: string;
//     role: string;
//     start: string;
//     end: string;
//     company: string;
//     desc: string;
//   }[];
//
//   awards: { id: string; time: string; title: string }[];
//   projects: {
//     id: string;
//     role: string;
//     name: string;
//     start: string;
//     end: string;
//     desc: string;
//   }[];
//   certs: { id: string; time: string; name: string }[];
//   activities: {
//     id: string;
//     role: string;
//     org: string;
//     start: string;
//     end: string;
//     desc: string;
//   }[];
// };
//
// // ===== Utilities =====
// function clamp(n: number, min: number, max: number) {
//   return Math.min(max, Math.max(min, n));
// }
//
// function shadeHex(hex: string, percent: number) {
//   const h = hex.replace("#", "");
//   const v =
//     h.length === 3
//       ? h
//           .split("")
//           .map((c) => c + c)
//           .join("")
//       : h;
//   const num = parseInt(v, 16);
//   const r = Math.round(clamp(((num >> 16) & 255) * (1 + percent), 0, 255));
//   const g = Math.round(clamp(((num >> 8) & 255) * (1 + percent), 0, 255));
//   const b = Math.round(clamp((num & 255) * (1 + percent), 0, 255));
//   const toHex = (n: number) => n.toString(16).padStart(2, "0");
//   return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
// }
//
// function bulletsOf(s: string) {
//   if (!s) return [] as string[];
//   return s
//     .replace(/\r\n?|\u2028|\u2029/g, "\n")
//     .split(/\n+/)
//     .map((t) => t.replace(/^\s*(?:[-*•]|\d+\.)\s*/, "").trim())
//     .filter(Boolean);
// }
//
// const levelIndex = (lv: Level) =>
//   ["Cơ bản", "Trung bình", "Tốt", "Thành thạo"].indexOf(lv);
//
// const withBase = (p: string) => {
//   try {
//     // @ts-ignore
//     const prefix =
//       (typeof window !== "undefined" &&
//         (window as any).__NEXT_DATA__?.assetPrefix) ||
//       (typeof process !== "undefined" &&
//         (process as any).env?.NEXT_PUBLIC_BASE_PATH) ||
//       "";
//     return `${prefix}${p.startsWith("/") ? p : "/" + p}`;
//   } catch {
//     return p;
//   }
// };
//
// // ===== Font loader (avoid Unknown font format) =====
// const FONT_CANDIDATES = {
//   regular: [
//     withBase("/fonts/BeVietnamPro-Regular.ttf"),
//     "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-Regular.ttf",
//   ],
//   semibold: [
//     withBase("/fonts/BeVietnamPro-SemiBold.ttf"),
//     "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-SemiBold.ttf",
//   ],
//   italic: [
//     withBase("/fonts/BeVietnamPro-Italic.ttf"),
//     "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-Italic.ttf",
//   ],
// };
//
// async function isFontUrlUsable(u: string): Promise<boolean> {
//   try {
//     const res = await fetch(u, { cache: "force-cache" });
//     if (!res.ok) return false;
//     const ct = (res.headers.get("content-type") || "").toLowerCase();
//     const looksLikeFont =
//       /font|octet-stream|binary/.test(ct) || /\.(ttf|otf)(\?|#|$)/.test(u);
//     if (!looksLikeFont) return false;
//     const buf = await res.arrayBuffer();
//     if (buf.byteLength < 4) return false;
//     const v = String.fromCharCode(...new Uint8Array(buf.slice(0, 4)));
//     return (
//       v === "\u0000\u0001\u0000\u0000" ||
//       v === "true" ||
//       v === "ttcf" ||
//       v === "OTTO"
//     );
//   } catch {
//     return false;
//   }
// }
//
// async function pickFirstUsable(urls: string[]) {
//   for (const u of urls) {
//     if (await isFontUrlUsable(u)) return u;
//   }
//   return null;
// }
//
// let fontsReady: Promise<boolean> | null = null;
//
// export async function ensureVietnameseFonts(): Promise<boolean> {
//   if (!fontsReady) {
//     fontsReady = (async () => {
//       const [reg, semi, ita] = await Promise.all([
//         pickFirstUsable(FONT_CANDIDATES.regular),
//         pickFirstUsable(FONT_CANDIDATES.semibold),
//         pickFirstUsable(FONT_CANDIDATES.italic),
//       ]);
//       if (!reg) return false;
//       try {
//         const fonts: any[] = [{ src: reg, fontWeight: "normal" }];
//         if (semi) fonts.push({ src: semi, fontWeight: 600 });
//         if (ita) fonts.push({ src: ita, fontStyle: "italic" });
//         Font.register({ family: "Be Vietnam Pro", fonts });
//         Font.registerHyphenationCallback((w) => [w]);
//         return true;
//       } catch {
//         return false;
//       }
//     })();
//   }
//   return fontsReady;
// }
//
// // ===== Layout consts =====
// const PAGE_MARGIN = 24;
// const ASIDE_W = 180;
//
// // ===== Styles =====
// const base = StyleSheet.create({
//   page: {
//     fontFamily: "Be Vietnam Pro",
//     backgroundColor: "#ffffff",
//     padding: PAGE_MARGIN,
//   },
//   row: { flexDirection: "row" },
//   aside: { width: ASIDE_W, color: "#ffffff", padding: 14, paddingBottom: 16 },
//   main: { flex: 1, paddingLeft: 16 },
//
//   avatarWrap: { alignItems: "center", marginBottom: 8 },
//   avatar: { width: 96, height: 96, borderRadius: 48 },
//   name: { fontSize: 16, fontWeight: 600, textAlign: "center", marginTop: 8 },
//   title: {
//     fontSize: 12,
//     textAlign: "center",
//     marginTop: 4,
//     fontStyle: "italic",
//     opacity: 0.9,
//   },
//
//   leftPill: {
//     alignSelf: "flex-start",
//     paddingVertical: 4,
//     paddingHorizontal: 8,
//     borderRadius: 999,
//     color: "#ffffff",
//     fontSize: 10,
//     fontWeight: 600,
//   },
//   rightPillRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     marginBottom: 6,
//   },
//   rightPill: {
//     paddingVertical: 5,
//     paddingHorizontal: 12,
//     borderRadius: 999,
//     color: "#ffffff",
//     fontSize: 11,
//     fontWeight: 700,
//   },
//   hr: { height: 1, flex: 1, opacity: 0.3, marginLeft: 8 },
//
//   itemLine: { fontSize: 10, marginTop: 4 },
//   fieldLabel: { fontSize: 10, opacity: 0.9 },
//   bulletItem: { fontSize: 10, marginTop: 2, lineHeight: 1.4 },
//
//   card: {
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 6,
//     padding: 8,
//     marginTop: 6,
//   },
//   subtle: { opacity: 0.7 },
// });
//
// // ===== Icon (SVG) – đơn sắc, nhẹ giống lucide =====
// const Icon: React.FC<{
//   name: string;
//   size?: number;
//   color?: string;
//   opacity?: number;
// }> = ({ name, size = 10, color = "#ffffff", opacity = 0.75 }) => {
//   const p = {
//     stroke: color,
//     strokeWidth: 1.6,
//     fill: "none",
//     strokeLinecap: "round" as const,
//     strokeLinejoin: "round" as const,
//   };
//   return (
//     <Svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       style={{ opacity }}
//     >
//       {name === "phone" && (
//         <>
//           <Path
//             {...p}
//             d="M22 16.92v2.5a2 2 0 0 1-2.18 2 19 19 0 0 1-8.26-3.1 19 19 0 0 1-6-6A19 19 0 0 1 2.58 4.2 2 2 0 0 1 4.6 2h2.5a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92z"
//           />
//         </>
//       )}
//       {name === "calendar" && (
//         <>
//           <Rect
//             {...p}
//             x={3}
//             y={5}
//             width={18}
//             height={16}
//             rx={2}
//           />
//           <Path
//             {...p}
//             d="M8 3v4M16 3v4M3 9h18"
//           />
//         </>
//       )}
//       {name === "mail" && (
//         <>
//           <Rect
//             {...p}
//             x={3}
//             y={5}
//             width={18}
//             height={14}
//             rx={2}
//           />
//           <Path
//             {...p}
//             d="M3 7l9 6 9-6"
//           />
//         </>
//       )}
//       {name === "globe" && (
//         <>
//           <Circle
//             {...p}
//             cx={12}
//             cy={12}
//             r={9}
//           />
//           <Path
//             {...p}
//             d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"
//           />
//         </>
//       )}
//       {name === "map-pin" && (
//         <>
//           <Path
//             {...p}
//             d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"
//           />
//           <Circle
//             {...p}
//             cx={12}
//             cy={10}
//             r={3}
//           />
//         </>
//       )}
//       {name === "cap" && (
//         <>
//           <Path
//             {...p}
//             d="M22 12l-10-5L2 12l10 5 10-5z"
//           />
//           <Path
//             {...p}
//             d="M6 12v5c3 2 9 2 12 0v-5"
//           />
//         </>
//       )}
//       {name === "building" && (
//         <>
//           <Rect
//             {...p}
//             x={7}
//             y={5}
//             width={10}
//             height={14}
//             rx={1}
//           />
//           <Path
//             {...p}
//             d="M9 8h2M13 8h2M9 11h2M13 11h2M9 14h2M13 14h2"
//           />
//         </>
//       )}
//     </Svg>
//   );
// };
//
// // ===== Small components =====
// const SkillDots: React.FC<{ count?: number; fill: number; color: string }> = ({
//   count = 4,
//   fill,
//   color,
// }) => {
//   const items = Array.from({ length: count });
//   return (
//     <View style={{ flexDirection: "row", gap: 4 }}>
//       {items.map((_, i) => (
//         <View
//           key={i}
//           style={{
//             width: 8,
//             height: 8,
//             borderRadius: 4,
//             backgroundColor: i <= fill ? color : "rgba(255,255,255,0.35)",
//           }}
//         />
//       ))}
//     </View>
//   );
// };
//
// const RowBetween: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <View
//     style={{
//       flexDirection: "row",
//       alignItems: "baseline",
//       justifyContent: "space-between",
//       gap: 8,
//     }}
//   >
//     {children}
//   </View>
// );
//
// // Cắt chuỗi có ellipsis giống UI
// function ellipsize(s: string, max = 28) {
//   const t = (s || "").trim();
//   return t.length > max ? t.slice(0, max - 1) + "…" : t;
// }
//
// // Hàng có ICON bên trái + text
// const LeftLine: React.FC<{ icon: string; text?: string; max?: number }> = ({
//   icon,
//   text = "",
//   max = 32,
// }) => (
//   <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
//     <Icon
//       name={icon}
//       size={12}
//     />
//     <Text style={{ fontSize: 10, marginLeft: 8 }}>{ellipsize(text, max)}</Text>
//   </View>
// );
//
// // ===== Renderers (Left) =====
// function LeftContact({ data }: { data: CVData }) {
//   const extra = data.contact.extra || [];
//   return (
//     <View>
//       <Text
//         style={[
//           base.leftPill,
//           { backgroundColor: shadeHex(data.themeColor, -0.15) },
//         ]}
//       >
//         Liên hệ
//       </Text>
//       <View style={{ marginTop: 4 }}>
//         <LeftLine
//           icon="phone"
//           text={data.contact.phone}
//           max={28}
//         />
//         <LeftLine
//           icon="calendar"
//           text={data.contact.birthday}
//           max={28}
//         />
//         <LeftLine
//           icon="mail"
//           text={data.contact.email}
//           max={28}
//         />
//         <LeftLine
//           icon="globe"
//           text={data.contact.facebook}
//           max={28}
//         />
//         <LeftLine
//           icon="map-pin"
//           text={data.contact.address}
//           max={28}
//         />
//         {extra.map((e, idx) => (
//           <LeftLine
//             key={idx}
//             icon="globe"
//             text={e?.value}
//             max={28}
//           />
//         ))}
//       </View>
//     </View>
//   );
// }
//
// function LeftEducation({ data }: { data: CVData }) {
//   return (
//     <View style={{ marginTop: 12 }}>
//       <Text
//         style={[
//           base.leftPill,
//           { backgroundColor: shadeHex(data.themeColor, -0.15) },
//         ]}
//       >
//         Học vấn
//       </Text>
//       <View style={{ marginTop: 6 }}>
//         {data.educations.map((ed) => (
//           <View
//             key={ed.id}
//             style={{ marginBottom: 10 }}
//           >
//             <View style={{ flexDirection: "row", alignItems: "center" }}>
//               <Icon
//                 name="cap"
//                 size={12}
//               />
//               <Text style={{ fontSize: 10, fontWeight: 700, marginLeft: 8 }}>
//                 {ed.major}
//               </Text>
//             </View>
//
//             <View style={{ flexDirection: "row", gap: 16, marginTop: 4 }}>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <Icon
//                   name="calendar"
//                   size={12}
//                 />
//                 <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//                   {ed.start}
//                 </Text>
//               </View>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <Icon
//                   name="calendar"
//                   size={12}
//                 />
//                 <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//                   {ed.end}
//                 </Text>
//               </View>
//             </View>
//
//             <View
//               style={{
//                 flexDirection: "row",
//                 alignItems: "center",
//                 marginTop: 4,
//               }}
//             >
//               <Icon
//                 name="building"
//                 size={12}
//               />
//               <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//                 {ed.school}
//               </Text>
//             </View>
//
//             {bulletsOf(ed.desc).map((t, i) => (
//               <Text
//                 key={i}
//                 style={[base.bulletItem, { marginTop: 4 }]}
//               >
//                 • {t}
//               </Text>
//             ))}
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// }
//
// function LeftSkills({ data }: { data: CVData }) {
//   return (
//     <View style={{ marginTop: 12 }}>
//       <Text
//         style={[
//           base.leftPill,
//           { backgroundColor: shadeHex(data.themeColor, -0.15) },
//         ]}
//       >
//         Kỹ năng
//       </Text>
//       <View style={{ marginTop: 6, gap: 6 }}>
//         {data.skills.map((s, idx) => (
//           <View
//             key={idx}
//             style={{ flexDirection: "row", alignItems: "center" }}
//           >
//             <Text style={{ fontSize: 10, flexGrow: 1, marginRight: 8 }}>
//               {s.name}
//             </Text>
//             <SkillDots
//               fill={Math.max(0, levelIndex(s.level))}
//               color={"#ffffff"}
//             />
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// }
//
// function LeftInterests({ data }: { data: CVData }) {
//   if (!data.interests?.length) return null;
//   return (
//     <View style={{ marginTop: 12 }}>
//       <Text
//         style={[
//           base.leftPill,
//           { backgroundColor: shadeHex(data.themeColor, -0.15) },
//         ]}
//       >
//         Sở thích
//       </Text>
//       <View style={{ marginTop: 6 }}>
//         {data.interests.map((it, i) => (
//           <Text
//             key={i}
//             style={base.itemLine}
//           >
//             {it}
//           </Text>
//         ))}
//       </View>
//       {/* Đường kẻ mảnh như preview */}
//       <View
//         style={{
//           height: 1,
//           backgroundColor: "rgba(255,255,255,0.22)",
//           marginTop: 8,
//         }}
//       />
//     </View>
//   );
// }
//
// function LeftReferences({ data }: { data: CVData }) {
//   if (!data.references?.length) return null;
//   return (
//     <View style={{ marginTop: 12 }}>
//       <Text
//         style={[
//           base.leftPill,
//           { backgroundColor: shadeHex(data.themeColor, -0.15) },
//         ]}
//       >
//         Người giới thiệu
//       </Text>
//       <View style={{ marginTop: 6 }}>
//         {data.references.map((r, i) => (
//           <Text
//             key={i}
//             style={base.itemLine}
//           >
//             • {r.text}
//           </Text>
//         ))}
//       </View>
//     </View>
//   );
// }
//
// // ===== Renderers (Right) =====
// function RightHeading({ title, color }: { title: string; color: string }) {
//   return (
//     <View style={base.rightPillRow}>
//       <Text
//         style={[base.rightPill, { backgroundColor: shadeHex(color, -0.15) }]}
//       >
//         {title}
//       </Text>
//       <View style={[base.hr, { backgroundColor: "#000" }]} />
//     </View>
//   );
// }
//
// function RightObjective({ data }: { data: CVData }) {
//   const items = bulletsOf(data.objective);
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Mục tiêu nghề nghiệp"
//         color={data.themeColor}
//       />
//       {items.length ? (
//         <View style={{ marginLeft: 6 }}>
//           {items.map((t, i) => (
//             <Text
//               key={i}
//               style={base.bulletItem}
//             >
//               • {t}
//             </Text>
//           ))}
//         </View>
//       ) : (
//         <Text style={base.itemLine}>{data.objective}</Text>
//       )}
//     </View>
//   );
// }
//
// function RightExperiences({ data }: { data: CVData }) {
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Kinh nghiệm làm việc"
//         color={data.themeColor}
//       />
//       {data.experiences.map((ex) => (
//         <View
//           key={ex.id}
//           style={base.card}
//         >
//           <RowBetween>
//             <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
//               {ex.role}
//             </Text>
//             <Text style={{ fontSize: 9, opacity: 0.7 }}>
//               {ex.start} – {ex.end}
//             </Text>
//           </RowBetween>
//           <Text style={{ marginTop: 4, fontSize: 10 }}>{ex.company}</Text>
//           {bulletsOf(ex.desc).map((t, i) => (
//             <Text
//               key={i}
//               style={[base.bulletItem, { marginTop: 3 }]}
//             >
//               • {t}
//             </Text>
//           ))}
//         </View>
//       ))}
//     </View>
//   );
// }
//
// function RightAwards({ data }: { data: CVData }) {
//   if (!data.awards?.length) return null;
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Danh hiệu và giải thưởng"
//         color={data.themeColor}
//       />
//       {data.awards.map((aw) => (
//         <View
//           key={aw.id}
//           style={base.card}
//         >
//           <RowBetween>
//             <Text style={{ fontSize: 10 }}>{aw.title}</Text>
//             <Text style={{ fontSize: 9, opacity: 0.7 }}>{aw.time}</Text>
//           </RowBetween>
//         </View>
//       ))}
//     </View>
//   );
// }
//
// function RightProjects({ data }: { data: CVData }) {
//   if (!data.projects?.length) return null;
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Dự án"
//         color={data.themeColor}
//       />
//       {data.projects.map((pj) => (
//         <View
//           key={pj.id}
//           style={base.card}
//         >
//           <RowBetween>
//             <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
//               {pj.role}
//             </Text>
//             <Text style={{ fontSize: 9, opacity: 0.7 }}>
//               {pj.start} – {pj.end}
//             </Text>
//           </RowBetween>
//           <Text style={{ marginTop: 4, fontSize: 10 }}>{pj.name}</Text>
//           {bulletsOf(pj.desc).map((t, i) => (
//             <Text
//               key={i}
//               style={[base.bulletItem, { marginTop: 3 }]}
//             >
//               • {t}
//             </Text>
//           ))}
//         </View>
//       ))}
//     </View>
//   );
// }
//
// function RightCerts({ data }: { data: CVData }) {
//   if (!data.certs?.length) return null;
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Chứng chỉ"
//         color={data.themeColor}
//       />
//       {data.certs.map((cc) => (
//         <View
//           key={cc.id}
//           style={base.card}
//         >
//           <RowBetween>
//             <Text style={{ fontSize: 10 }}>{cc.name}</Text>
//             <Text style={{ fontSize: 9, opacity: 0.7 }}>{cc.time}</Text>
//           </RowBetween>
//         </View>
//       ))}
//     </View>
//   );
// }
//
// function RightActivities({ data }: { data: CVData }) {
//   if (!data.activities?.length) return null;
//   return (
//     <View style={{ marginBottom: 8 }}>
//       <RightHeading
//         title="Hoạt động"
//         color={data.themeColor}
//       />
//       {data.activities.map((ac) => (
//         <View
//           key={ac.id}
//           style={base.card}
//         >
//           <RowBetween>
//             <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
//               {ac.role}
//             </Text>
//             <Text style={{ fontSize: 9, opacity: 0.7 }}>
//               {ac.start} – {ac.end}
//             </Text>
//           </RowBetween>
//           <Text style={{ marginTop: 4, fontSize: 10 }}>{ac.org}</Text>
//           {bulletsOf(ac.desc).map((t, i) => (
//             <Text
//               key={i}
//               style={[base.bulletItem, { marginTop: 3 }]}
//             >
//               • {t}
//             </Text>
//           ))}
//         </View>
//       ))}
//     </View>
//   );
// }
//
// // ===== Main component =====
// const CVDocument: React.FC<{ data: CVData }> = ({ data }) => {
//   const asideBg = data.asideBg || shadeHex(data.themeColor, -0.55);
//   return (
//     <Document>
//       <Page
//         size="A4"
//         style={base.page}
//         wrap
//       >
//         <View style={base.row}>
//           {/* LEFT */}
//           <View style={[base.aside, { backgroundColor: asideBg }]}>
//             <View style={base.avatarWrap}>
//               {data.avatarDataUrl ? (
//                 <Image
//                   src={data.avatarDataUrl}
//                   style={base.avatar}
//                 />
//               ) : (
//                 <View
//                   style={[
//                     base.avatar,
//                     { backgroundColor: "rgba(255,255,255,0.15)" },
//                   ]}
//                 />
//               )}
//               <Text style={[base.name]}>{data.fullName || ""}</Text>
//               <Text style={[base.title]}>{data.title || ""}</Text>
//             </View>
//
//             <LeftContact data={data} />
//             <LeftEducation data={data} />
//             <LeftSkills data={data} />
//             <LeftInterests data={data} />
//             <LeftReferences data={data} />
//           </View>
//
//           {/* RIGHT */}
//           <View style={base.main}>
//             <RightObjective data={data} />
//             <RightExperiences data={data} />
//             <RightAwards data={data} />
//             <RightProjects data={data} />
//             <RightCerts data={data} />
//             <RightActivities data={data} />
//           </View>
//         </View>
//       </Page>
//     </Document>
//   );
// };
//
// export default CVDocument;
//
// // Helper: xuất PDF sau khi bảo đảm font
// export async function renderCVToBlob(data: CVData): Promise<Blob> {
//   await ensureVietnameseFonts();
//   return await pdf(<CVDocument data={data} />).toBlob();
// }
//
// components/cv/CVDocument.tsx
// A single PDF renderer that supports multiple CV templates (Standard + Two)
// - Exported API: renderCVToBlob(data, { template })
// - Default export = PDFStandard.tsx (backward compatible import)

// components/cv/CVDocument.tsx
// A single PDF renderer that supports multiple CV templates (Standard + Two)
// - Exported API: renderCVToBlob(data, { template })
// - Default export = PDFStandard.tsx (backward compatible import)

import React from "react";
import {
  Document,
  Font,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
  Svg,
  Path,
  Rect,
  Circle,
} from "@react-pdf/renderer";

/* =========================================================
   CVDocument.tsx — COMPLETE
   - Hỗ trợ 2 template: "standard" và "two"
   - Font tiếng Việt: Be Vietnam Pro (Regular/Italic/SemiBold/Bold)
   - Tắt hyphenation để không vỡ từ
   - API công khai: renderCVToBlob(data, { template })
   - Default export = PDFStandard.tsx (back-compat)
   ========================================================= */

/* ================== Types ================== */
export type Level = "Cơ bản" | "Trung bình" | "Tốt" | "Thành thạo";

export type ContactFixed = {
  phone?: string;
  birthday?: string;
  email?: string;
  facebook?: string;
  address?: string;
};
export type ContactExtra = { label: string; value: string };

export type EducationItem = {
  id?: string;
  major: string;
  start: string;
  end: string;
  school: string;
  desc: string;
};

export type Experience = {
  id?: string;
  role: string;
  start: string;
  end: string;
  company: string;
  desc: string; // multi-line
};

export type Project = {
  id?: string;
  role: string;
  name: string;
  start: string;
  end: string;
  desc: string; // multi-line
};

export type Award = { id?: string; time: string; title: string };
export type Cert = { id?: string; time: string; name: string };
export type Activity = {
  id?: string;
  role: string;
  org: string;
  start: string;
  end: string;
  desc: string; // multi-line
};
export type Skill = { id?: string; name: string; level: Level };
export type ReferenceItem = { id?: string; text: string };

export type CVData = {
  fullName?: string;
  title?: string;
  avatarDataUrl?: string | null; // base64/URL

  themeColor?: string; // default #515c51
  asideBg?: string; // optional override cho Standard

  contact?: ContactFixed & { extra?: ContactExtra[] };

  educations?: EducationItem[];
  skills?: Skill[];
  interests?: string[];
  references?: ReferenceItem[];

  objective?: string;
  experiences?: Experience[];
  awards?: Award[];
  projects?: Project[];
  certs?: Cert[];
  activities?: Activity[];
};

export type TemplateId = "standard" | "two";

/* ============================= Utilities ============================= */
const VN_DEFAULT_COLOR = "#515c51";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function shadeHex(hex: string | undefined, percent: number) {
  const h = (hex || VN_DEFAULT_COLOR).replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const num = parseInt(v, 16);
  const r = Math.round(clamp(((num >> 16) & 255) * (1 + percent), 0, 255));
  const g = Math.round(clamp(((num >> 8) & 255) * (1 + percent), 0, 255));
  const b = Math.round(clamp((num & 255) * (1 + percent), 0, 255));
  const toHex = (x: number) => x.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function bulletsOf(raw?: string): string[] {
  if (!raw) return [];
  const text = raw.replace(/\r\n?|\u2028|\u2029/g, "\n").trim();
  const lines = text
    .split(/\n+/)
    .map((s) => s.replace(/^\s*(?:[-*•]|\d+\.)\s*/, "").trim())
    .filter(Boolean);
  return lines.length ? lines : text ? [text] : [];
}

const levelIndex = (lv: Level) =>
  ["Cơ bản", "Trung bình", "Tốt", "Thành thạo"].indexOf(lv);

/* ============================= Fonts ============================= */
let fontsReady: Promise<void> | null = null;

export async function ensureVietnameseFonts() {
  if (!fontsReady) {
    fontsReady = (async () => {
      try {
        Font.register({
          family: "Be Vietnam Pro",
          fonts: [
            {
              src: "/fonts/bevietnam/BeVietnamPro-Regular.ttf",
              fontWeight: 400,
              fontStyle: "normal",
            },
            {
              src: "/fonts/bevietnam/BeVietnamPro-Italic.ttf",
              fontWeight: 400,
              fontStyle: "italic",
            },
            {
              src: "/fonts/bevietnam/BeVietnamPro-SemiBold.ttf",
              fontWeight: 600,
              fontStyle: "normal",
            },
            {
              src: "/fonts/bevietnam/BeVietnamPro-Bold.ttf",
              fontWeight: 700,
              fontStyle: "normal",
            },
          ],
        });
      } catch {}
      try {
        Font.registerHyphenationCallback((w) => [w]);
      } catch {}
    })();
  }
  return fontsReady;
}

/* ============================= Styles ============================= */
const base = StyleSheet.create({
  page: {
    padding: 28,
    fontSize: 10,
    color: "#111",
    fontFamily: "Be Vietnam Pro",
  },
  row: { flexDirection: "row" },
  col: { flexDirection: "column" },

  small: { fontSize: 9, color: "#555" },
  text: { fontSize: 10, lineHeight: 1.45 },
  pill: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
    fontWeight: 700,
    color: "#fff",
    alignSelf: "flex-start",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 8,
    marginTop: 6,
  },
});

/* ====================== Icons (lucide-like) ===================== */
const Icon = ({
  name,
  size = 12,
  color = "#ffffff",
  opacity = 0.75,
}: {
  name:
    | "phone"
    | "calendar"
    | "mail"
    | "globe"
    | "map-pin"
    | "cap"
    | "building";
  size?: number;
  color?: string;
  opacity?: number;
}) => {
  const p = {
    stroke: color,
    strokeWidth: 1.6,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ opacity }}
    >
      {name === "phone" && (
        <Path
          {...p}
          d="M22 16.92v2.5a2 2 0 0 1-2.18 2 19 19 0 0 1-8.26-3.1 19 19 0 0 1-6-6A19 19 0 0 1 2.58 4.2 2 2 0 0 1 4.6 2h2.5a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92z"
        />
      )}
      {name === "calendar" && (
        <>
          <Rect
            {...p}
            x={3}
            y={5}
            width={18}
            height={16}
            rx={2}
          />
          <Path
            {...p}
            d="M8 3v4M16 3v4M3 9h18"
          />
        </>
      )}
      {name === "mail" && (
        <>
          <Rect
            {...p}
            x={3}
            y={5}
            width={18}
            height={14}
            rx={2}
          />
          <Path
            {...p}
            d="M3 7l9 6 9-6"
          />
        </>
      )}
      {name === "globe" && (
        <>
          <Circle
            {...p}
            cx={12}
            cy={12}
            r={9}
          />
          <Path
            {...p}
            d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"
          />
        </>
      )}
      {name === "map-pin" && (
        <>
          <Path
            {...p}
            d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"
          />
          <Circle
            {...p}
            cx={12}
            cy={10}
            r={3}
          />
        </>
      )}
      {name === "cap" && (
        <>
          <Path
            {...p}
            d="M22 12l-10-5L2 12l10 5 10-5z"
          />
          <Path
            {...p}
            d="M6 12v5c3 2 9 2 12 0v-5"
          />
        </>
      )}
      {name === "building" && (
        <>
          <Rect
            {...p}
            x={7}
            y={5}
            width={10}
            height={14}
            rx={1}
          />
          <Path
            {...p}
            d="M9 8h2M13 8h2M9 11h2M13 11h2M9 14h2M13 14h2"
          />
        </>
      )}
    </Svg>
  );
};

/* ===================== Shared atoms & helpers ===================== */
const SectionHeadingPill = ({
  title,
  color,
}: {
  title: string;
  color: string;
}) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginBottom: 6,
    }}
  >
    <Text style={[base.pill, { backgroundColor: shadeHex(color, -0.15) }]}>
      {title}
    </Text>
    <View
      style={{ height: 1, backgroundColor: "#000", opacity: 0.3, flex: 1 }}
    />
  </View>
);

const HeadingTwo = ({ children }: { children: string }) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 8,
      marginBottom: 6,
    }}
  >
    <Text style={{ fontSize: 12, fontWeight: 700 }}>{children}</Text>
    <View style={{ height: 1, backgroundColor: "#cfcfcf", flex: 1 }} />
  </View>
);

const SkillDots = ({
  count = 4,
  fill,
  color,
}: {
  count?: number;
  fill: number;
  color: string;
}) => (
  <View style={{ flexDirection: "row", gap: 4 }}>
    {Array.from({ length: count }).map((_, i) => (
      <View
        key={i}
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: i <= fill ? color : "rgba(255,255,255,0.35)",
        }}
      />
    ))}
  </View>
);

/* ========================= LEFT (Standard) ========================= */
function LeftContactStandard({ data }: { data: CVData }) {
  const c = data.contact || {};
  const extra = c.extra || [];
  const Line = ({
    icon,
    text = "",
    max = 32,
  }: {
    icon: Parameters<typeof Icon>[0]["name"];
    text?: string;
    max?: number;
  }) => {
    const t = (s: string, n = max) =>
      (s || "").trim().length > n
        ? (s || "").trim().slice(0, n - 1) + "…"
        : s || "";
    return (
      <View
        style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}
      >
        <Icon
          name={icon}
          size={12}
        />
        <Text style={{ fontSize: 10, marginLeft: 8 }}>{t(text)}</Text>
      </View>
    );
  };
  return (
    <View>
      {!!c.phone && (
        <Line
          icon="phone"
          text={c.phone}
          max={28}
        />
      )}
      {!!c.birthday && (
        <Line
          icon="calendar"
          text={c.birthday}
          max={28}
        />
      )}
      {!!c.email && (
        <Line
          icon="mail"
          text={c.email}
          max={28}
        />
      )}
      {!!c.facebook && (
        <Line
          icon="globe"
          text={c.facebook}
          max={28}
        />
      )}
      {!!c.address && (
        <Line
          icon="map-pin"
          text={c.address}
          max={28}
        />
      )}
      {extra.map((e, i) => (
        <Line
          key={i}
          icon="globe"
          text={e.value}
          max={28}
        />
      ))}
    </View>
  );
}

function LeftEducationStandard({ data }: { data: CVData }) {
  return (
    <View style={{ marginTop: 6 }}>
      {(data.educations || []).map((ed, i) => (
        <View
          key={i}
          style={{ marginBottom: 10 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Icon
              name="cap"
              size={12}
            />
            <Text style={{ fontSize: 10, fontWeight: 700, marginLeft: 8 }}>
              {ed.major}
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 16, marginTop: 4 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Icon
                name="calendar"
                size={12}
              />
              <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
                {ed.start}
              </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Icon
                name="calendar"
                size={12}
              />
              <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
                {ed.end}
              </Text>
            </View>
          </View>
          <View
            style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}
          >
            <Icon
              name="building"
              size={12}
            />
            <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
              {ed.school}
            </Text>
          </View>
          {bulletsOf(ed.desc).map((t, j) => (
            <Text
              key={j}
              style={{ fontSize: 10, lineHeight: 1.4, marginTop: 4 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function LeftSkillsStandard({ data }: { data: CVData }) {
  return (
    <View style={{ marginTop: 6, gap: 6 }}>
      {(data.skills || []).map((s, idx) => (
        <View
          key={idx}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Text style={{ fontSize: 10, flexGrow: 1, marginRight: 8 }}>
            {s.name}
          </Text>
          <SkillDots
            fill={Math.max(0, levelIndex(s.level))}
            color="#ffffff"
          />
        </View>
      ))}
    </View>
  );
}

function LeftInterestsStandard({ data }: { data: CVData }) {
  if (!data.interests?.length) return null;
  return (
    <View style={{ marginTop: 6 }}>
      {data.interests.map((it, i) => (
        <Text
          key={i}
          style={{ fontSize: 10, marginTop: i ? 4 : 0 }}
        >
          {it}
        </Text>
      ))}
      <View
        style={{
          height: 1,
          backgroundColor: "rgba(255,255,255,0.22)",
          marginTop: 8,
        }}
      />
    </View>
  );
}

function LeftReferencesStandard({ data }: { data: CVData }) {
  if (!data.references?.length) return null;
  return (
    <View style={{ marginTop: 6 }}>
      {data.references.map((r, i) => (
        <Text
          key={i}
          style={{ fontSize: 10 }}
        >
          • {r.text}
        </Text>
      ))}
    </View>
  );
}

/* ========================= RIGHT (shared) ========================= */
function RightObjective({ data, color }: { data: CVData; color: string }) {
  const items = bulletsOf(data.objective || "");
  return (
    <View style={{ marginBottom: 8 }}>
      <SectionHeadingPill
        title="Mục tiêu nghề nghiệp"
        color={color}
      />
      {items.length ? (
        <View style={{ marginLeft: 6 }}>
          {items.map((t, i) => (
            <Text
              key={i}
              style={{ fontSize: 10, lineHeight: 1.4 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={{ fontSize: 10 }}>{data.objective || ""}</Text>
      )}
    </View>
  );
}

function RightExperiences({ data }: { data: CVData }) {
  return (
    <View style={{ marginBottom: 8 }}>
      {(data.experiences || []).map((ex, i) => (
        <View
          key={i}
          style={base.card}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
              {ex.role}
            </Text>
            <Text style={base.small}>
              {ex.start} {ex.start && (ex.end ? "–" : "")} {ex.end}
            </Text>
          </View>
          <Text style={{ marginTop: 4, fontSize: 10 }}>{ex.company}</Text>
          {bulletsOf(ex.desc).map((t, j) => (
            <Text
              key={j}
              style={{ fontSize: 10, lineHeight: 1.4, marginTop: 3 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function RightProjects({ data }: { data: CVData }) {
  if (!data.projects?.length) return null;
  return (
    <View style={{ marginBottom: 8 }}>
      {data.projects.map((pj, i) => (
        <View
          key={i}
          style={base.card}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
              {pj.role}
            </Text>
            <Text style={base.small}>
              {pj.start} {pj.start && (pj.end ? "–" : "")} {pj.end}
            </Text>
          </View>
          <Text style={{ marginTop: 4, fontSize: 10 }}>{pj.name}</Text>
          {bulletsOf(pj.desc).map((t, j) => (
            <Text
              key={j}
              style={{ fontSize: 10, lineHeight: 1.4, marginTop: 3 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function RightAwards({ data }: { data: CVData }) {
  if (!data.awards?.length) return null;
  return (
    <View style={{ marginBottom: 8 }}>
      {data.awards.map((aw, i) => (
        <View
          key={i}
          style={base.card}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 10, fontWeight: 700 }}>{aw.title}</Text>
            <Text style={base.small}>{aw.time}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function RightCerts({ data }: { data: CVData }) {
  if (!data.certs?.length) return null;
  return (
    <View style={{ marginBottom: 8 }}>
      {data.certs.map((cc, i) => (
        <View
          key={i}
          style={base.card}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 10, fontWeight: 700 }}>{cc.name}</Text>
            <Text style={base.small}>{cc.time}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function RightActivities({ data }: { data: CVData }) {
  if (!data.activities?.length) return null;
  return (
    <View style={{ marginBottom: 8 }}>
      {data.activities.map((ac, i) => (
        <View
          key={i}
          style={base.card}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 11, fontStyle: "italic", opacity: 0.9 }}>
              {ac.role}
            </Text>
            <Text style={base.small}>
              {ac.start} {ac.start && (ac.end ? "–" : "")} {ac.end}
            </Text>
          </View>
          <Text style={{ marginTop: 4, fontSize: 10 }}>{ac.org}</Text>
          {bulletsOf(ac.desc).map((t, j) => (
            <Text
              key={j}
              style={{ fontSize: 10, lineHeight: 1.4, marginTop: 3 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

/* ============================ TEMPLATE: STANDARD ============================ */

export const PDFStandard: React.FC<{ data: CVData }> = ({ data }) => {
  const color = data.themeColor || VN_DEFAULT_COLOR;
  const asideBg = data.asideBg || shadeHex(color, -0.55);
  const pillBg = shadeHex(color, -0.15);

  return (
    <Document>
      <Page
        size="A4"
        style={base.page}
        wrap
      >
        <View style={{ flexDirection: "row", gap: 16 }}>
          {/* LEFT */}
          <View
            style={{
              width: 210,
              backgroundColor: asideBg,
              color: "#fff",
              padding: 12,
              borderRadius: 6,
            }}
          >
            {/* Avatar + name/title */}
            <View style={{ alignItems: "center", marginBottom: 10 }}>
              {data.avatarDataUrl ? (
                <Image
                  src={data.avatarDataUrl}
                  style={{ width: 96, height: 96, borderRadius: 48 }}
                />
              ) : (
                <View
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: 48,
                    backgroundColor: "rgba(255,255,255,0.15)",
                  }}
                />
              )}
              <Text
                style={{
                  marginTop: 8,
                  fontWeight: 700,
                  fontSize: 14,
                  textAlign: "center",
                }}
              >
                {data.fullName || ""}
              </Text>
              <Text style={{ fontSize: 10, opacity: 0.8, textAlign: "center" }}>
                {data.title || ""}
              </Text>
            </View>

            {/* Contact */}
            <Text style={[base.pill, { backgroundColor: pillBg }]}>
              Liên hệ
            </Text>
            <LeftContactStandard data={data} />
            <View
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                marginVertical: 8,
              }}
            />

            {/* Education */}
            <Text style={[base.pill, { backgroundColor: pillBg }]}>
              Học vấn
            </Text>
            <LeftEducationStandard data={data} />
            <View
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                marginVertical: 8,
              }}
            />

            {/* Skills */}
            <Text style={[base.pill, { backgroundColor: pillBg }]}>
              Kỹ năng
            </Text>
            <LeftSkillsStandard data={data} />
            <View
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                marginVertical: 8,
              }}
            />

            {/* Interests */}
            <Text style={[base.pill, { backgroundColor: pillBg }]}>
              Sở thích
            </Text>
            <LeftInterestsStandard data={data} />
            <View
              style={{
                height: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                marginVertical: 8,
              }}
            />

            {/* References */}
            <Text style={[base.pill, { backgroundColor: pillBg }]}>
              Người giới thiệu
            </Text>
            <LeftReferencesStandard data={data} />
          </View>

          {/* RIGHT */}
          <View style={{ flex: 1, paddingRight: 4 }}>
            <RightObjective
              data={data}
              color={color}
            />

            <SectionHeadingPill
              title="Kinh nghiệm làm việc"
              color={color}
            />
            <RightExperiences data={data} />

            <SectionHeadingPill
              title="Danh hiệu & Giải thưởng"
              color={color}
            />
            <RightAwards data={data} />

            <SectionHeadingPill
              title="Dự án"
              color={color}
            />
            <RightProjects data={data} />

            <SectionHeadingPill
              title="Chứng chỉ"
              color={color}
            />
            <RightCerts data={data} />

            <SectionHeadingPill
              title="Hoạt động"
              color={color}
            />
            <RightActivities data={data} />
          </View>
        </View>
      </Page>
    </Document>
  );
};
/* =============================== TEMPLATE: TWO =============================== */

export const PDFTwo: React.FC<{ data: CVData }> = ({ data }) => {
  const color = data.themeColor || "#B46660";
  const asideBorder = shadeHex(color, 0.85);
  const pillBg = shadeHex(color, 0.85);
  const strong = shadeHex(color, -0.25);

  const LeftEducationTwo = ({ data }: { data: CVData }) => (
    <View style={{ marginTop: 6 }}>
      {(data.educations || []).map((ed, i) => (
        <View
          key={i}
          style={{ marginBottom: 10 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Icon
              name="cap"
              size={12}
              color="#111"
              opacity={0.9}
            />
            <Text style={{ fontSize: 10, fontWeight: 700, marginLeft: 8 }}>
              {ed.major}
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 16, marginTop: 4 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Icon
                name="calendar"
                size={12}
                color="#111"
                opacity={0.9}
              />
              <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
                {ed.start}
              </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Icon
                name="calendar"
                size={12}
                color="#111"
                opacity={0.9}
              />
              <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
                {ed.end}
              </Text>
            </View>
          </View>
          <View
            style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}
          >
            <Icon
              name="building"
              size={12}
              color="#111"
              opacity={0.9}
            />
            <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
              {ed.school}
            </Text>
          </View>
          {bulletsOf(ed.desc).map((t, j) => (
            <Text
              key={j}
              style={{ fontSize: 10, lineHeight: 1.4, marginTop: 4 }}
            >
              • {t}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );

  const LeftSkillsTwo = ({ data }: { data: CVData }) => (
    <View style={{ marginTop: 6, gap: 6 }}>
      {(data.skills || []).map((s, idx) => (
        <View
          key={idx}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Text style={{ fontSize: 10, flexGrow: 1, marginRight: 8 }}>
            {s.name}
          </Text>
          <SkillDots
            fill={Math.max(0, levelIndex(s.level))}
            color={strong}
          />
        </View>
      ))}
    </View>
  );

  return (
    <Document>
      <Page
        size="A4"
        style={base.page}
        wrap
      >
        <View style={{ flexDirection: "row", gap: 16 }}>
          {/* LEFT (boxed) */}
          <View style={{ width: 180, padding: 8 }}>
            {/* Avatar card */}
            <View
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 6,
                padding: 8,
                marginBottom: 8,
              }}
            >
              {data.avatarDataUrl ? (
                <Image
                  src={data.avatarDataUrl}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 6,
                    alignSelf: "center",
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 6,
                    backgroundColor: "#eee",
                    alignSelf: "center",
                  }}
                />
              )}
            </View>

            {/* Contact */}
            <View style={{ marginTop: 6 }}>
              <Text
                style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
              >
                Thông tin cá nhân
              </Text>
              <View style={{ marginTop: 4 }}>
                {(() => {
                  const c = data.contact || {};
                  const extra = c.extra || [];
                  const Row = ({
                    label,
                    value,
                  }: {
                    label: string;
                    value?: string;
                  }) =>
                    value ? (
                      <View
                        style={{ flexDirection: "row", gap: 6, marginTop: 4 }}
                      >
                        <Text style={[base.small, { width: 64 }]}>{label}</Text>
                        <Text style={base.text}>{value}</Text>
                      </View>
                    ) : null;
                  return (
                    <>
                      <Row
                        label="SĐT"
                        value={c.phone}
                      />
                      <Row
                        label="Ngày sinh"
                        value={c.birthday}
                      />
                      <Row
                        label="Email"
                        value={c.email}
                      />
                      <Row
                        label="Facebook"
                        value={c.facebook}
                      />
                      <Row
                        label="Địa chỉ"
                        value={c.address}
                      />
                      {extra.map((e, i) => (
                        <Row
                          key={i}
                          label={e.label}
                          value={e.value}
                        />
                      ))}
                    </>
                  );
                })()}
              </View>
              <View
                style={{
                  height: 1,
                  backgroundColor: asideBorder,
                  marginTop: 8,
                }}
              />
            </View>

            {/* Education */}
            <View style={{ marginTop: 6 }}>
              <Text
                style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
              >
                Học vấn
              </Text>
              <LeftEducationTwo data={data} />
              <View
                style={{
                  height: 1,
                  backgroundColor: asideBorder,
                  marginTop: 4,
                }}
              />
            </View>

            {/* Skills */}
            <View style={{ marginTop: 6 }}>
              <Text
                style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
              >
                Kỹ năng
              </Text>
              <LeftSkillsTwo data={data} />
              <View
                style={{
                  height: 1,
                  backgroundColor: asideBorder,
                  marginTop: 4,
                }}
              />
            </View>

            {/* Certs */}
            {data.certs?.length ? (
              <View style={{ marginTop: 6 }}>
                <Text
                  style={[
                    base.pill,
                    { backgroundColor: pillBg, color: "#111" },
                  ]}
                >
                  Chứng chỉ
                </Text>
                <View style={{ marginTop: 6 }}>
                  {data.certs.map((c, i) => (
                    <View
                      key={i}
                      style={{ marginBottom: 4 }}
                    >
                      <Text style={{ fontSize: 10, fontWeight: 700 }}>
                        {c.name}
                      </Text>
                      <Text style={base.small}>{c.time}</Text>
                    </View>
                  ))}
                </View>
                <View
                  style={{
                    height: 1,
                    backgroundColor: asideBorder,
                    marginTop: 4,
                  }}
                />
              </View>
            ) : null}

            {/* Awards */}
            {data.awards?.length ? (
              <View style={{ marginTop: 6 }}>
                <Text
                  style={[
                    base.pill,
                    { backgroundColor: pillBg, color: "#111" },
                  ]}
                >
                  Danh hiệu & Giải thưởng
                </Text>
                <View style={{ marginTop: 6 }}>
                  {data.awards.map((a, i) => (
                    <View
                      key={i}
                      style={{ marginBottom: 4 }}
                    >
                      <Text style={{ fontSize: 10, fontWeight: 700 }}>
                        {a.title}
                      </Text>
                      <Text style={base.small}>{a.time}</Text>
                    </View>
                  ))}
                </View>
                <View
                  style={{
                    height: 1,
                    backgroundColor: asideBorder,
                    marginTop: 4,
                  }}
                />
              </View>
            ) : null}

            {/* References */}
            {data.references?.length ? (
              <View style={{ marginTop: 6 }}>
                <Text
                  style={[
                    base.pill,
                    { backgroundColor: pillBg, color: "#111" },
                  ]}
                >
                  Người giới thiệu
                </Text>
                <View style={{ marginTop: 6 }}>
                  {data.references.map((r, i) => (
                    <Text
                      key={i}
                      style={{ fontSize: 10 }}
                    >
                      • {r.text}
                    </Text>
                  ))}
                </View>
                <View
                  style={{
                    height: 1,
                    backgroundColor: asideBorder,
                    marginTop: 4,
                  }}
                />
              </View>
            ) : null}

            {/* Interests */}
            {data.interests?.length ? (
              <View style={{ marginTop: 6 }}>
                <Text
                  style={[
                    base.pill,
                    { backgroundColor: pillBg, color: "#111" },
                  ]}
                >
                  Sở thích
                </Text>
                <LeftInterestsStandard data={data} />
              </View>
            ) : null}
          </View>

          {/* RIGHT */}
          <View style={{ flex: 1 }}>
            {/* Hero header + wave */}
            <View
              style={{
                padding: 10,
                borderRadius: 6,
                backgroundColor: shadeHex(color, 0.72),
              }}
            >
              <Text style={{ fontSize: 24, fontWeight: 800, color: strong }}>
                {data.fullName || ""}
              </Text>
              <View
                style={{
                  height: 2,
                  backgroundColor: strong,
                  marginVertical: 6,
                }}
              />
              {!!data.title && (
                <Text style={{ fontSize: 12, fontWeight: 700 }}>
                  {data.title}
                </Text>
              )}
              <Svg
                width="100%"
                height={16}
                viewBox="0 0 1440 60"
              >
                <Path
                  d="M0,24 C240,64 480,0 720,24 C960,48 1200,8 1440,24 L1440,60 L0,60 Z"
                  fill="#fff"
                />
              </Svg>
            </View>

            <View style={{ height: 8 }} />
            <HeadingTwo> Mục tiêu nghề nghiệp </HeadingTwo>
            {(() => {
              const items = bulletsOf(data.objective || "");
              return items.length ? (
                <View style={{ marginLeft: 6 }}>
                  {items.map((t, i) => (
                    <Text
                      key={i}
                      style={{ fontSize: 10, lineHeight: 1.4 }}
                    >
                      • {t}
                    </Text>
                  ))}
                </View>
              ) : (
                <Text style={{ fontSize: 10 }}>{data.objective || ""}</Text>
              );
            })()}

            <HeadingTwo> Kinh nghiệm làm việc </HeadingTwo>
            <RightExperiences data={data} />

            <HeadingTwo> Dự án </HeadingTwo>
            <RightProjects data={data} />

            <HeadingTwo> Hoạt động </HeadingTwo>
            <RightActivities data={data} />
          </View>
        </View>
      </Page>
    </Document>
  );
};

/* ======================== Registry + Public API ======================== */
const TEMPLATES: Record<TemplateId, React.FC<{ data: CVData }>> = {
  standard: PDFStandard,
  two: PDFTwo,
};

export async function renderCVToBlob(
  data: CVData,
  opts?: { template?: TemplateId }
): Promise<Blob> {
  await ensureVietnameseFonts();
  const Template = TEMPLATES[opts?.template ?? "standard"];
  return await pdf(<Template data={data} />).toBlob();
}

// Default export = Standard (backward compatible)
const CVDocument = PDFStandard;
export default CVDocument;
