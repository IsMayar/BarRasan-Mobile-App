// src/shared/ui/components/MultiImagePicker.tsx
import React, { useCallback } from "react";
import { Alert, Image, Pressable, View } from "react-native";
import * as ImageManipulator from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import { tokens } from "../../../theme/tokens";
import { Text } from "./Text";

type MultiImagePickerProps = {
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
  maxImages?: number;
};

export default function MultiImagePicker({
  images,
  setImages,
  maxImages = 6,
}: MultiImagePickerProps): React.JSX.Element {
  const { t } = useTranslation();

  const canAddMore = images.length < maxImages;

  const pickImages = useCallback(async (): Promise<void> => {
    if (!canAddMore) {
      Alert.alert(
        String(t("multiImagePicker.limitReached")),
        String(t("multiImagePicker.maxPhotosReached", { maxImages })),
      );
      return;
    }

    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!granted) {
      Alert.alert(
        String(t("multiImagePicker.permissionDeniedTitle")),
        String(t("multiImagePicker.galleryAccessRequired")),
      );
      return;
    }

    let result: ImagePicker.ImagePickerResult;

    try {
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        quality: 1,
        selectionLimit: Math.max(1, maxImages - images.length),
      });
    } catch (error) {
      console.warn("ImagePicker error:", error);

      Alert.alert(
        String(t("multiImagePicker.errorTitle")),
        String(t("multiImagePicker.imagePickerFailed")),
      );
      return;
    }

    if (!result || result.canceled) return;

    const pickedAssets = Array.isArray(result.assets) ? result.assets : [];
    if (pickedAssets.length === 0) return;

    const newUris: string[] = [];

    for (const asset of pickedAssets) {
      if (!asset?.uri) continue;

      try {
        const manipulated = await ImageManipulator.manipulateAsync(
          asset.uri,
          [{ resize: { width: 1200 } }],
          {
            compress: 0.7,
            format: ImageManipulator.SaveFormat.JPEG,
          },
        );

        newUris.push(manipulated.uri);
      } catch (error) {
        console.warn("ImageManipulator error:", error);
        newUris.push(asset.uri);
      }
    }

    if (newUris.length === 0) return;

    setImages((prev) => {
      const merged = [...prev, ...newUris];
      return merged.slice(0, maxImages);
    });
  }, [canAddMore, images.length, maxImages, setImages, t]);

  const removeImage = useCallback(
    (uri: string): void => {
      setImages((prev) => prev.filter((image) => image !== uri));
    },
    [setImages],
  );

  const clearAll = useCallback((): void => {
    setImages([]);
  }, [setImages]);

  return (
    <View>
      <View className="flex-row flex-wrap gap-3">
        {canAddMore ? (
          <Pressable
            onPress={pickImages}
            className="h-[106px] w-[31%] items-center justify-center rounded-2xl border border-dashed border-border bg-primary-lighter px-2 active:opacity-80"
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-surface">
              <Ionicons
                name="cloud-upload-outline"
                size={23}
                color={tokens.colors.primary.DEFAULT}
              />
            </View>

            <Text className="mt-2 text-center font-body text-[12px] font-semibold text-primary">
              {String(t("multiImagePicker.addPhoto"))}
            </Text>
          </Pressable>
        ) : null}

        {images.map((uri, index) => (
          <View
            key={`${uri}-${index}`}
            className="relative h-[106px] w-[31%] overflow-hidden rounded-2xl border border-border bg-neutral-light"
            style={tokens.shadows.card}
          >
            <Image
              source={{ uri }}
              className="h-full w-full"
              resizeMode="cover"
            />

            <View className="absolute bottom-2 start-2 rounded-full bg-primary-ink/70 px-2 py-0.5">
              <Text className="font-body text-[10px] font-bold text-surface">
                {index + 1}
              </Text>
            </View>

            <Pressable
              onPress={() => removeImage(uri)}
              hitSlop={10}
              className="absolute end-2 top-2 h-7 w-7 items-center justify-center rounded-full bg-surface active:opacity-80"
              style={tokens.shadows.card}
            >
              <Ionicons
                name="close"
                size={16}
                color={tokens.colors.status.error.DEFAULT}
              />
            </Pressable>
          </View>
        ))}
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <Text className="font-body text-[12px] text-muted">
          {images.length} / {maxImages}{" "}
          {String(t("multiImagePicker.photosLabel"))}
        </Text>

        {images.length > 0 ? (
          <Pressable
            onPress={clearAll}
            hitSlop={10}
            className="rounded-full px-3 py-1 active:bg-danger-light"
          >
            <Text className="font-body text-[12px] font-semibold text-danger">
              {String(t("multiImagePicker.clearAll"))}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
