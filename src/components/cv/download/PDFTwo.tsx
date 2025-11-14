// /* =============================== TEMPLATE: TWO =============================== */
// import { View } from "@react-pdf/renderer";
// import { shadeHex, Icon } from "@/components/cv/CVDocument";
//
// export const PDFTwo: React.FC<{ data: CVData }> = ({ data }) => {
//   const color = data.themeColor || "#B46660";
//   const asideBorder = shadeHex(color, 0.85);
//   const pillBg = shadeHex(color, 0.85);
//   const strong = shadeHex(color, -0.25);
//
//   const LeftEducationTwo = ({ data }: { data: CVData }) => (
//     <View style={{ marginTop: 6 }}>
//       {(data.educations || []).map((ed, i) => (
//         <View
//           key={i}
//           style={{ marginBottom: 10 }}
//         >
//           <View style={{ flexDirection: "row", alignItems: "center" }}>
//             <Icon
//               name="cap"
//               size={12}
//               color="#111"
//               opacity={0.9}
//             />
//             <Text style={{ fontSize: 10, fontWeight: 700, marginLeft: 8 }}>
//               {ed.major}
//             </Text>
//           </View>
//           <View style={{ flexDirection: "row", gap: 16, marginTop: 4 }}>
//             <View style={{ flexDirection: "row", alignItems: "center" }}>
//               <Icon
//                 name="calendar"
//                 size={12}
//                 color="#111"
//                 opacity={0.9}
//               />
//               <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//                 {ed.start}
//               </Text>
//             </View>
//             <View style={{ flexDirection: "row", alignItems: "center" }}>
//               <Icon
//                 name="calendar"
//                 size={12}
//                 color="#111"
//                 opacity={0.9}
//               />
//               <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//                 {ed.end}
//               </Text>
//             </View>
//           </View>
//           <View
//             style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}
//           >
//             <Icon
//               name="building"
//               size={12}
//               color="#111"
//               opacity={0.9}
//             />
//             <Text style={{ fontSize: 9, opacity: 0.85, marginLeft: 6 }}>
//               {ed.school}
//             </Text>
//           </View>
//           {bulletsOf(ed.desc).map((t, j) => (
//             <Text
//               key={j}
//               style={{ fontSize: 10, lineHeight: 1.4, marginTop: 4 }}
//             >
//               • {t}
//             </Text>
//           ))}
//         </View>
//       ))}
//     </View>
//   );
//
//   const LeftSkillsTwo = ({ data }: { data: CVData }) => (
//     <View style={{ marginTop: 6, gap: 6 }}>
//       {(data.skills || []).map((s, idx) => (
//         <View
//           key={idx}
//           style={{ flexDirection: "row", alignItems: "center" }}
//         >
//           <Text style={{ fontSize: 10, flexGrow: 1, marginRight: 8 }}>
//             {s.name}
//           </Text>
//           <SkillDots
//             fill={Math.max(0, levelIndex(s.level))}
//             color={strong}
//           />
//         </View>
//       ))}
//     </View>
//   );
//
//   return (
//     <Document>
//       <Page
//         size="A4"
//         style={base.page}
//         wrap
//       >
//         <View style={{ flexDirection: "row", gap: 16 }}>
//           {/* LEFT (boxed) */}
//           <View style={{ width: 180, padding: 8 }}>
//             {/* Avatar card */}
//             <View
//               style={{
//                 borderWidth: 1,
//                 borderColor: "#ddd",
//                 borderRadius: 6,
//                 padding: 8,
//                 marginBottom: 8,
//               }}
//             >
//               {data.avatarDataUrl ? (
//                 <Image
//                   src={data.avatarDataUrl}
//                   style={{
//                     width: 120,
//                     height: 120,
//                     borderRadius: 6,
//                     alignSelf: "center",
//                   }}
//                 />
//               ) : (
//                 <View
//                   style={{
//                     width: 120,
//                     height: 120,
//                     borderRadius: 6,
//                     backgroundColor: "#eee",
//                     alignSelf: "center",
//                   }}
//                 />
//               )}
//             </View>
//
//             {/* Contact */}
//             <View style={{ marginTop: 6 }}>
//               <Text
//                 style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
//               >
//                 Thông tin cá nhân
//               </Text>
//               <View style={{ marginTop: 4 }}>
//                 {(() => {
//                   const c = data.contact || {};
//                   const extra = c.extra || [];
//                   const Row = ({
//                     label,
//                     value,
//                   }: {
//                     label: string;
//                     value?: string;
//                   }) =>
//                     value ? (
//                       <View
//                         style={{ flexDirection: "row", gap: 6, marginTop: 4 }}
//                       >
//                         <Text style={[base.small, { width: 64 }]}>{label}</Text>
//                         <Text style={base.text}>{value}</Text>
//                       </View>
//                     ) : null;
//                   return (
//                     <>
//                       <Row
//                         label="SĐT"
//                         value={c.phone}
//                       />
//                       <Row
//                         label="Ngày sinh"
//                         value={c.birthday}
//                       />
//                       <Row
//                         label="Email"
//                         value={c.email}
//                       />
//                       <Row
//                         label="Facebook"
//                         value={c.facebook}
//                       />
//                       <Row
//                         label="Địa chỉ"
//                         value={c.address}
//                       />
//                       {extra.map((e, i) => (
//                         <Row
//                           key={i}
//                           label={e.label}
//                           value={e.value}
//                         />
//                       ))}
//                     </>
//                   );
//                 })()}
//               </View>
//               <View
//                 style={{
//                   height: 1,
//                   backgroundColor: asideBorder,
//                   marginTop: 8,
//                 }}
//               />
//             </View>
//
//             {/* Education */}
//             <View style={{ marginTop: 6 }}>
//               <Text
//                 style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
//               >
//                 Học vấn
//               </Text>
//               <LeftEducationTwo data={data} />
//               <View
//                 style={{
//                   height: 1,
//                   backgroundColor: asideBorder,
//                   marginTop: 4,
//                 }}
//               />
//             </View>
//
//             {/* Skills */}
//             <View style={{ marginTop: 6 }}>
//               <Text
//                 style={[base.pill, { backgroundColor: pillBg, color: "#111" }]}
//               >
//                 Kỹ năng
//               </Text>
//               <LeftSkillsTwo data={data} />
//               <View
//                 style={{
//                   height: 1,
//                   backgroundColor: asideBorder,
//                   marginTop: 4,
//                 }}
//               />
//             </View>
//
//             {/* Certs */}
//             {data.certs?.length ? (
//               <View style={{ marginTop: 6 }}>
//                 <Text
//                   style={[
//                     base.pill,
//                     { backgroundColor: pillBg, color: "#111" },
//                   ]}
//                 >
//                   Chứng chỉ
//                 </Text>
//                 <View style={{ marginTop: 6 }}>
//                   {data.certs.map((c, i) => (
//                     <View
//                       key={i}
//                       style={{ marginBottom: 4 }}
//                     >
//                       <Text style={{ fontSize: 10, fontWeight: 700 }}>
//                         {c.name}
//                       </Text>
//                       <Text style={base.small}>{c.time}</Text>
//                     </View>
//                   ))}
//                 </View>
//                 <View
//                   style={{
//                     height: 1,
//                     backgroundColor: asideBorder,
//                     marginTop: 4,
//                   }}
//                 />
//               </View>
//             ) : null}
//
//             {/* Awards */}
//             {data.awards?.length ? (
//               <View style={{ marginTop: 6 }}>
//                 <Text
//                   style={[
//                     base.pill,
//                     { backgroundColor: pillBg, color: "#111" },
//                   ]}
//                 >
//                   Danh hiệu & Giải thưởng
//                 </Text>
//                 <View style={{ marginTop: 6 }}>
//                   {data.awards.map((a, i) => (
//                     <View
//                       key={i}
//                       style={{ marginBottom: 4 }}
//                     >
//                       <Text style={{ fontSize: 10, fontWeight: 700 }}>
//                         {a.title}
//                       </Text>
//                       <Text style={base.small}>{a.time}</Text>
//                     </View>
//                   ))}
//                 </View>
//                 <View
//                   style={{
//                     height: 1,
//                     backgroundColor: asideBorder,
//                     marginTop: 4,
//                   }}
//                 />
//               </View>
//             ) : null}
//
//             {/* References */}
//             {data.references?.length ? (
//               <View style={{ marginTop: 6 }}>
//                 <Text
//                   style={[
//                     base.pill,
//                     { backgroundColor: pillBg, color: "#111" },
//                   ]}
//                 >
//                   Người giới thiệu
//                 </Text>
//                 <View style={{ marginTop: 6 }}>
//                   {data.references.map((r, i) => (
//                     <Text
//                       key={i}
//                       style={{ fontSize: 10 }}
//                     >
//                       • {r.text}
//                     </Text>
//                   ))}
//                 </View>
//                 <View
//                   style={{
//                     height: 1,
//                     backgroundColor: asideBorder,
//                     marginTop: 4,
//                   }}
//                 />
//               </View>
//             ) : null}
//
//             {/* Interests */}
//             {data.interests?.length ? (
//               <View style={{ marginTop: 6 }}>
//                 <Text
//                   style={[
//                     base.pill,
//                     { backgroundColor: pillBg, color: "#111" },
//                   ]}
//                 >
//                   Sở thích
//                 </Text>
//                 <LeftInterestsStandard data={data} />
//               </View>
//             ) : null}
//           </View>
//
//           {/* RIGHT */}
//           <View style={{ flex: 1 }}>
//             {/* Hero header + wave */}
//             <View
//               style={{
//                 padding: 10,
//                 borderRadius: 6,
//                 backgroundColor: shadeHex(color, 0.72),
//               }}
//             >
//               <Text style={{ fontSize: 24, fontWeight: 800, color: strong }}>
//                 {data.fullName || ""}
//               </Text>
//               <View
//                 style={{
//                   height: 2,
//                   backgroundColor: strong,
//                   marginVertical: 6,
//                 }}
//               />
//               {!!data.title && (
//                 <Text style={{ fontSize: 12, fontWeight: 700 }}>
//                   {data.title}
//                 </Text>
//               )}
//               <Svg
//                 width="100%"
//                 height={16}
//                 viewBox="0 0 1440 60"
//               >
//                 <Path
//                   d="M0,24 C240,64 480,0 720,24 C960,48 1200,8 1440,24 L1440,60 L0,60 Z"
//                   fill="#fff"
//                 />
//               </Svg>
//             </View>
//
//             <View style={{ height: 8 }} />
//             <HeadingTwo> Mục tiêu nghề nghiệp </HeadingTwo>
//             {(() => {
//               const items = bulletsOf(data.objective || "");
//               return items.length ? (
//                 <View style={{ marginLeft: 6 }}>
//                   {items.map((t, i) => (
//                     <Text
//                       key={i}
//                       style={{ fontSize: 10, lineHeight: 1.4 }}
//                     >
//                       • {t}
//                     </Text>
//                   ))}
//                 </View>
//               ) : (
//                 <Text style={{ fontSize: 10 }}>{data.objective || ""}</Text>
//               );
//             })()}
//
//             <HeadingTwo> Kinh nghiệm làm việc </HeadingTwo>
//             <RightExperiences data={data} />
//
//             <HeadingTwo> Dự án </HeadingTwo>
//             <RightProjects data={data} />
//
//             <HeadingTwo> Hoạt động </HeadingTwo>
//             <RightActivities data={data} />
//           </View>
//         </View>
//       </Page>
//     </Document>
//   );
// };
