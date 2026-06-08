// // src/shared/ui/components/FilterModal.tsx
// import React from "react";
// import { Modal, ScrollView, TouchableOpacity, View } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import type { EdgeInsets } from "react-native-safe-area-context";

// import { shadow } from "../../../theme/shadow";
// import { tokens } from "../../../theme/tokens";
// import AvailabilityFilterChips from "./AvailabilityFilterChips";
// import ProvincePicker from "./ProvincePicker";
// import CategoryPicker from "./CategoryPicker";
// import SubcategoryChips from "./SubcategoryChips";
// import Text from "./Text";
// import { isRTL } from "../../utils/rtl";
// import type {
//   CategoryItem,
//   SubcategoryItem,
// } from "../../../features/ads/api/types";

// type Props = {
//   visible: boolean;
//   onClose: () => void;
//   onReset: () => void;
//   onApply: () => void;
//   insets: EdgeInsets;
//   t: (key: string) => string;
//   pickerTextColor?: string;
//   draftIsAvailable: string;
//   setDraftIsAvailable: (value: string) => void;
//   draftProvince: string;
//   setDraftProvince: (value: string) => void;
//   draftCategoryId: string;
//   setDraftCategoryId: (value: string) => void;
//   draftSubcategoryIds: Array<string | number>;
//   setDraftSubcategoryIds: (ids: Array<string | number>) => void;
//   filterCategories: CategoryItem[];
//   filterSubcategories: SubcategoryItem[];
//   provincesData: { id: number; name: string }[];
//   getCategoryLabel: (cat: CategoryItem) => string;
//   getSubcategoryLabel: (sub: SubcategoryItem) => string;
// };

// export default function FilterModal({
//   visible,
//   onClose,
//   onReset,
//   onApply,
//   insets,
//   t,
//   pickerTextColor = tokens.colors.neutral.text,
//   draftIsAvailable,
//   setDraftIsAvailable,
//   draftProvince,
//   setDraftProvince,
//   draftCategoryId,
//   setDraftCategoryId,
//   draftSubcategoryIds,
//   setDraftSubcategoryIds,
//   filterCategories,
//   filterSubcategories,
//   provincesData,
//   getCategoryLabel,
//   getSubcategoryLabel,
// }: Props): React.JSX.Element {
//   const rtl = isRTL();

//   return (
//     <Modal visible={visible} animationType="slide" transparent>
//       <View className="flex-1 justify-end bg-black/25">
//         <View
//           className="rounded-t-xl bg-surface px-4 pt-2"
//           style={{
//             paddingBottom: Math.max(insets.bottom, 16),
//             ...shadow.modal,
//           }}
//         >
//           <View className="my-2 h-1 w-11 self-center rounded-full bg-border" />

//           <View
//             className="mb-1.5 items-center justify-between"
//             style={{ flexDirection: rtl ? "row-reverse" : "row" }}
//           >
//             <Text className="font-body text-lg font-extrabold text-text">
//               {t("filterModalTitle") ?? "Filters"}
//             </Text>

//             <TouchableOpacity
//               onPress={onClose}
//               hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
//             >
//               <Ionicons
//                 name="close"
//                 size={24}
//                 color={tokens.colors.neutral.text}
//               />
//             </TouchableOpacity>
//           </View>

//           <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
//             <Text className="mb-1.5 mt-2 font-body text-sm font-bold text-text">
//               {t("availabilityLabel") ?? "Availability"}
//             </Text>

//             <AvailabilityFilterChips
//               value={draftIsAvailable}
//               onChange={setDraftIsAvailable}
//               t={t}
//             />

//             <Text className="mb-1.5 mt-2 font-body text-sm font-bold text-text">
//               {t("provinceLabel")}
//             </Text>

//             <ProvincePicker
//               value={draftProvince}
//               onChange={setDraftProvince}
//               provinces={provincesData}
//               anyLabel={t("anyLabel")}
//             />

//             <Text className="mb-1.5 mt-2 font-body text-sm font-bold text-text">
//               {t("categoryLabel")}
//             </Text>

//             <CategoryPicker
//               value={draftCategoryId}
//               onChange={setDraftCategoryId}
//               categories={filterCategories}
//               getCategoryLabel={getCategoryLabel}
//               pickerTextColor={pickerTextColor}
//               anyCategoryLabel={t("anyCategory")}
//             />

//             {draftCategoryId !== "" && filterSubcategories.length > 0 ? (
//               <>
//                 <Text className="mb-1.5 mt-2 font-body text-sm font-bold text-text">
//                   {t("subcategoriesLabel")}
//                 </Text>

//                 <SubcategoryChips
//                   subcategories={filterSubcategories}
//                   selectedIds={draftSubcategoryIds}
//                   onChange={setDraftSubcategoryIds}
//                   getSubcategoryLabel={getSubcategoryLabel}
//                 />
//               </>
//             ) : null}
//           </ScrollView>

//           <View
//             className="mt-2"
//             style={{ flexDirection: rtl ? "row-reverse" : "row" }}
//           >
//             <TouchableOpacity
//               onPress={onReset}
//               className="h-11 flex-1 items-center justify-center rounded-md border border-border"
//               style={rtl ? { marginLeft: 8 } : { marginRight: 8 }}
//             >
//               <Text className="font-body font-bold text-text">
//                 {t("resetBtn") ?? "Clear all"}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={onApply}
//               activeOpacity={0.9}
//               className="h-11 flex-1 items-center justify-center rounded-md bg-primary"
//               style={rtl ? { marginRight: 8 } : { marginLeft: 8 }}
//             >
//               <Text className="font-body font-extrabold text-white">
//                 {t("saveFilterBtn") ?? "Apply"}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// }
