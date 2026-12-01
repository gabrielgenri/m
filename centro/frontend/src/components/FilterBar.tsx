import { Github, Globe, Layers, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type AccessFilter = "all" | "live" | "repo" | "both";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  access: AccessFilter;
  onAccessChange: (value: AccessFilter) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
}

const CHIPS: { value: AccessFilter; label: string; testid: string; icon: typeof Globe }[] = [
  { value: "all", label: "Todos", testid: "filter-chip-all", icon: Layers },
  { value: "live", label: "Web en vivo", testid: "filter-chip-live", icon: Globe },
  { value: "repo", label: "Código", testid: "filter-chip-repo", icon: Github },
  { value: "both", label: "Dual", testid: "filter-chip-both", icon: Layers },
];

export function FilterBar({
  search,
  onSearchChange,
  access,
  onAccessChange,
  category,
  onCategoryChange,
  categories,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          data-testid="project-search-input"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar por nombre, descripción o categoría…"
          className="pl-9"
          aria-label="Buscar proyectos"
        />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de acceso">
        {CHIPS.map((chip) => (
          <Button
            key={chip.value}
            data-testid={chip.testid}
            size="sm"
            variant={access === chip.value ? "default" : "outline"}
            onClick={() => onAccessChange(chip.value)}
            aria-pressed={access === chip.value}
          >
            <chip.icon className="size-3.5" />
            {chip.label}
          </Button>
        ))}
      </div>

      <Select value={category} onValueChange={onCategoryChange}>
        <SelectTrigger data-testid="project-category-filter" className="lg:w-52" aria-label="Filtrar por categoría">
          <SelectValue>{(value) => (value === "all" ? "Todas las categorías" : value)}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas las categorías</SelectItem>
          {categories.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
