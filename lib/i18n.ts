import ko from "@/messages/ko.json";
import vi from "@/messages/vi.json";
import en from "@/messages/en.json";

const messages = { ko, vi, en } as const;

type Messages = typeof ko;
type NestedKeyOf<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? NestedKeyOf<T[K], `${Prefix}${K}.`>
        : `${Prefix}${K}`;
    }[keyof T & string]
  : never;

export type MessageKey = NestedKeyOf<Messages>;

export function getMessages(lang: "ko" | "vi" | "en"): Messages {
  return messages[lang];
}

export function t(lang: "ko" | "vi" | "en", key: string): string {
  const keys = key.split(".");
  let result: unknown = messages[lang];
  for (const k of keys) {
    if (result && typeof result === "object" && k in result) {
      result = (result as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }
  return typeof result === "string" ? result : key;
}
