import * as React from "react";
import {
  DocumentText,
  Music,
  Database,
  Camera,
  Box,
  Sparkles,
  Code2,
  Palette,
  Image,
  Video,
  Layers,
  Flash,
  Link,
  WandSparkle,
  Category2,
  type IconComponent,
} from "reicon-react";

export function getPluginIcon(iconName?: string): IconComponent {
  switch (iconName) {
    case "file-text":
    case "DocumentText":
      return DocumentText;
    case "music":
    case "Music":
      return Music;
    case "table":
    case "database":
    case "Database":
      return Database;
    case "camera":
    case "Camera":
      return Camera;
    case "sparkles":
    case "Sparkles":
      return Sparkles;
    case "wand":
    case "WandSparkle":
      return WandSparkle;
    case "code":
    case "Code":
    case "Code2":
      return Code2;
    case "palette":
    case "Palette":
      return Palette;
    case "box":
    case "Box":
      return Box;
    case "image":
    case "Image":
      return Image;
    case "video":
    case "Video":
      return Video;
    case "layers":
    case "Layers":
    case "AppWindow":
      return Layers;
    case "flash":
    case "Flash":
      return Flash;
    case "link":
    case "Link":
      return Link;
    case "LayoutGrid":
    case "Category2":
      return Category2;
    default:
      return Code2;
  }
}

export const getCategoryIcon = getPluginIcon;
