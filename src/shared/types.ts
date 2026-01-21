export interface FieldOption {
  label: string;
  value: unknown;
}

export interface FormField {
  name: string;
  label?: string;
  type: "input" | "select" | "checkbox" | "textarea" | "button";
  placeholder?: string;
  options?: FieldOption[];
  value?: unknown;
  rows?: number;
  [key: string]: unknown;
}

export interface FormProps {
  formSchema: FormField[];
  modelValue: Record<string, unknown>;
}

export interface FormEmits {
  (_e: "update:modelValue", _value: Record<string, unknown>): void;
  (_e: "submit", _value: Record<string, unknown>): void;
  (_e: "cancel"): void;
}

export type FormData = Record<string, unknown>;
