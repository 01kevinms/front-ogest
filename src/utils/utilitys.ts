import { Home, Settings, NotebookPen, BookA, BrickWall, MapPin, Warehouse, MessageSquareWarning } from "lucide-react";
import { ItemCategory } from "../types/manytypes";

export const menuItems = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Requisições", href: "/request", icon: BookA },
  { label: "Estoque", href: "/stock", icon: Warehouse },
  { label: "Obras", href: "/works", icon: BrickWall },
  { label: "Areas da Obra", href: "/location", icon: MapPin },
  { label: "Relatorios", href: "/report", icon: MessageSquareWarning },
  { label: "Configurações", href: "/setting", icon: Settings },
]

export const ItemCategoryLabel = {
  STRUCTURE: "Estrutura",
  BLOCK: "Blocos e Alvenaria",
  HYDRAULIC: "Hidráulica",
  ELECTRICAL: "Elétrica",
  FRAMES: "Esquadrias",
  COATING: "Revestimentos",
  COVERAGE: "Cobertura",
  METAL: "Metais",
  CERAMIC: "Cerâmicos",
  EPI: "Equipamentos de Proteção (EPI)",
  FINISHING: "Acabamentos",
}