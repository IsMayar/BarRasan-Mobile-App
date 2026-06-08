// // src/shared/ui/components/ProvincePicker.tsx
// import React, { useMemo, useState } from "react";
// import { Pressable, ScrollView, View } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useTranslation } from "react-i18next";

// import { cn } from "../../utils/cn";
// import { tokens } from "../../../theme/tokens";
// import { Text } from "./Text";
// import Modal from "./Modal";
// import { getLocationDisplayName } from "../../utils/locationName";

// export type ProvincePickerItem = {
//   id: string | number;
//   name: string;
//   nameFa?: string | null;
//   namePa?: string | null;
// };

// type Props = {
//   label?: string;
//   value: string;
//   onChange: (value: string) => void;
//   provinces: ProvincePickerItem[];
//   anyLabel: string;
//   disabled?: boolean;
//   errorText?: string;
//   helperText?: string;
//   className?: string;
// };

// export default function ProvincePicker({
//   label,
//   value,
//   onChange,
//   provinces,
//   anyLabel,
//   disabled = false,
//   errorText,
//   helperText,
//   className,
// }: Props): React.JSX.Element {
//   const { i18n } = useTranslation();

//   const [open, setOpen] = useState(false);
//   const [isActive, setIsActive] = useState(false);

//   const selectedProvince = useMemo(() => {
//     return provinces.find((province) => province.name === value) ?? null;
//   }, [provinces, value]);

//   const selectedName = useMemo(() => {
//     if (!value) return anyLabel;

//     return selectedProvince
//       ? getLocationDisplayName(selectedProvince, i18n.language)
//       : value;
//   }, [anyLabel, i18n.language, selectedProvince, value]);

//   const borderColor = errorText
//     ? tokens.colors.status.error.DEFAULT
//     : isActive
//       ? tokens.colors.primary.DEFAULT
//       : tokens.colors.neutral.border;

//   const iconColor = errorText
//     ? tokens.colors.status.error.DEFAULT
//     : isActive
//       ? tokens.colors.primary.DEFAULT
//       : tokens.colors.neutral.iconMuted;

//   const closeModal = (): void => {
//     setOpen(false);
//     setIsActive(false);
//   };

//   return (
//     <View className={cn("w-full", className)}>
//       {label ? (
//         <Text className="mb-2 font-body text-[13px] font-bold text-text">
//           {label}
//         </Text>
//       ) : null}

//       <Pressable
//         disabled={disabled}
//         onPress={() => {
//           setIsActive(true);
//           setOpen(true);
//         }}
//         onPressIn={() => setIsActive(true)}
//         onPressOut={() => setIsActive(false)}
//         style={({ pressed }) => ({
//           opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
//         })}
//       >
//         <View
//           className="py-3 flex-row items-center rounded-2xl bg-surface px-3"
//           style={{
//             borderWidth: 1,
//             borderColor,
//           }}
//         >
//           <Ionicons name="location-outline" size={19} color={iconColor} />

//           <View className="ml-2 flex-1">
//             <Text
//               className={cn("text-[15px]", value ? "text-text" : "text-muted")}
//             >
//               {selectedName}
//             </Text>
//           </View>

//           <Ionicons name="chevron-down" size={18} color={iconColor} />
//         </View>
//       </Pressable>

//       <Modal
//         isOpen={open}
//         onClose={closeModal}
//         title={label || "Select Province"}
//         size="md"
//       >
//         <ScrollView
//           className="max-h-[400px]"
//           showsVerticalScrollIndicator={false}
//         >
//           <Pressable
//             onPress={() => {
//               onChange("");
//               closeModal();
//             }}
//             className="mb-3 rounded-xl border border-border px-4 py-3"
//           >
//             <Text className="text-[14px] text-muted">{anyLabel}</Text>
//           </Pressable>

//           {provinces.map((province) => {
//             const isSelected = value === province.name;
//             const displayName = getLocationDisplayName(province, i18n.language);

//             return (
//               <Pressable
//                 key={String(province.id)}
//                 onPress={() => {
//                   onChange(province.name);
//                   closeModal();
//                 }}
//                 className="mb-2 rounded-xl px-4 py-2"
//                 style={{
//                   backgroundColor: isSelected
//                     ? tokens.colors.primary.light
//                     : tokens.colors.neutral.surface,
//                   borderWidth: 1,
//                   borderColor: isSelected
//                     ? tokens.colors.primary.DEFAULT
//                     : tokens.colors.neutral.border,
//                 }}
//               >
//                 <View className="flex-row items-center justify-between">
//                   <Text
//                     className={cn(
//                       "text-[15px]",
//                       isSelected ? "font-semibold text-primary" : "text-text",
//                     )}
//                   >
//                     {displayName}
//                   </Text>

//                   {isSelected ? (
//                     <Ionicons
//                       name="checkmark"
//                       size={18}
//                       color={tokens.colors.primary.DEFAULT}
//                     />
//                   ) : null}
//                 </View>
//               </Pressable>
//             );
//           })}
//         </ScrollView>
//       </Modal>

//       {errorText ? (
//         <Text className="mt-2 font-body text-[12px] text-danger">
//           {errorText}
//         </Text>
//       ) : helperText ? (
//         <Text className="mt-2 font-body text-[12px] text-muted">
//           {helperText}
//         </Text>
//       ) : null}
//     </View>
//   );
// }
