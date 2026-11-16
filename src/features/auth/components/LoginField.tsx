import { useState, type ComponentRef, type ReactNode, type Ref } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";

type LoginFieldProps = Omit<TextInputProps, "style"> & {
  label: string;
  inputRef?: Ref<ComponentRef<typeof TextInput>>;
  trailing?: ReactNode;
};

export default function LoginField({
  label,
  inputRef,
  trailing,
  onFocus,
  onBlur,
  ...props
}: LoginFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.field, focused && styles.focused]}>
      <TextInput
        {...props}
        ref={inputRef}
        accessibilityLabel={label}
        placeholderTextColor="#CCCCCC"
        selectionColor="#E60000"
        autoCapitalize="none"
        autoCorrect={false}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[styles.input, props.value ? styles.filled : null]}
      />
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 44,
    borderWidth: 0.4,
    borderColor: "#CCCCCC",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    color: "#222222",
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    lineHeight: 20,
  },
  filled: { fontFamily: "Pretendard-Medium" },
  focused: { borderColor: "#E60000", borderWidth: 1 },
});
