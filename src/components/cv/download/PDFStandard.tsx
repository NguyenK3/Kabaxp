// /* ============================ TEMPLATE: STANDARD ============================ */
// import {Document, Page} from "@react-pdf/renderer";
//
// export const PDFStandard: React.FC<{ data: CVData }> = ({ data }) => {
//   const color = data.themeColor || VN_DEFAULT_COLOR;
//   const asideBg = data.asideBg || shadeHex(color, -0.55);
//   const pillBg = shadeHex(color, -0.15);
//
//   return (
//     <Document>
//       <Page
//         size="A4"
//         style={base.page}
//         wrap
//       >
//         <View style={{ flexDirection: "row", gap: 16 }}>
//           {/* LEFT */}
//           <View
//             style={{
//               width: 210,
//               backgroundColor: asideBg,
//               color: "#fff",
//               padding: 12,
//               borderRadius: 6,
//             }}
//           >
//             {/* Avatar + name/title */}
//             <View style={{ alignItems: "center", marginBottom: 10 }}>
//               {data.avatarDataUrl ? (
//                 <Image
//                   src={data.avatarDataUrl}
//                   style={{ width: 96, height: 96, borderRadius: 48 }}
//                 />
//               ) : (
//                 <View
//                   style={{
//                     width: 96,
//                     height: 96,
//                     borderRadius: 48,
//                     backgroundColor: "rgba(255,255,255,0.15)",
//                   }}
//                 />
//               )}
//               <Text
//                 style={{
//                   marginTop: 8,
//                   fontWeight: 700,
//                   fontSize: 14,
//                   textAlign: "center",
//                 }}
//               >
//                 {data.fullName || ""}
//               </Text>
//               <Text style={{ fontSize: 10, opacity: 0.8, textAlign: "center" }}>
//                 {data.title || ""}
//               </Text>
//             </View>
//
//             {/* Contact */}
//             <Text style={[base.pill, { backgroundColor: pillBg }]}>
//               Liên hệ
//             </Text>
//             <LeftContactStandard data={data} />
//             <View
//               style={{
//                 height: 1,
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 marginVertical: 8,
//               }}
//             />
//
//             {/* Education */}
//             <Text style={[base.pill, { backgroundColor: pillBg }]}>
//               Học vấn
//             </Text>
//             <LeftEducationStandard data={data} />
//             <View
//               style={{
//                 height: 1,
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 marginVertical: 8,
//               }}
//             />
//
//             {/* Skills */}
//             <Text style={[base.pill, { backgroundColor: pillBg }]}>
//               Kỹ năng
//             </Text>
//             <LeftSkillsStandard data={data} />
//             <View
//               style={{
//                 height: 1,
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 marginVertical: 8,
//               }}
//             />
//
//             {/* Interests */}
//             <Text style={[base.pill, { backgroundColor: pillBg }]}>
//               Sở thích
//             </Text>
//             <LeftInterestsStandard data={data} />
//             <View
//               style={{
//                 height: 1,
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 marginVertical: 8,
//               }}
//             />
//
//             {/* References */}
//             <Text style={[base.pill, { backgroundColor: pillBg }]}>
//               Người giới thiệu
//             </Text>
//             <LeftReferencesStandard data={data} />
//           </View>
//
//           {/* RIGHT */}
//           <View style={{ flex: 1, paddingRight: 4 }}>
//             <RightObjective
//               data={data}
//               color={color}
//             />
//
//             <SectionHeadingPill
//               title="Kinh nghiệm làm việc"
//               color={color}
//             />
//             <RightExperiences data={data} />
//
//             <SectionHeadingPill
//               title="Danh hiệu & Giải thưởng"
//               color={color}
//             />
//             <RightAwards data={data} />
//
//             <SectionHeadingPill
//               title="Dự án"
//               color={color}
//             />
//             <RightProjects data={data} />
//
//             <SectionHeadingPill
//               title="Chứng chỉ"
//               color={color}
//             />
//             <RightCerts data={data} />
//
//             <SectionHeadingPill
//               title="Hoạt động"
//               color={color}
//             />
//             <RightActivities data={data} />
//           </View>
//         </View>
//       </Page>
//     </Document>
//   );
// };
