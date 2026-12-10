import type { Jodit } from "jodit-react";
import "jodit-react";

declare module "jodit-react" {
  interface IJoditEditorProps {
    editorRef?: (editor: Jodit) => void;
  }
}
