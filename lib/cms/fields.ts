/**
 * Describes an editable document so one generic form can edit it. A schema is
 * plain data (no functions), so the server can hand it straight to the client.
 */
export type Field =
  | {
      type: "text" | "textarea" | "url" | "image";
      name: string;
      label: string;
      help?: string;
      placeholder?: string;
    }
  | { type: "toggle"; name: string; label: string; help?: string }
  | { type: "group"; name: string; label: string; help?: string; fields: Field[] }
  | {
      type: "list";
      name: string;
      label: string;
      /** Singular name used on the buttons, e.g. "slide" -> "Add slide". */
      itemLabel: string;
      help?: string;
      /** Field whose value titles each row, e.g. "title". */
      titleField?: string;
      fields: Field[];
      /** Lists of fixed length (such as three slides) hide add and remove. */
      fixed?: boolean;
    };

export type Schema = Field[];
