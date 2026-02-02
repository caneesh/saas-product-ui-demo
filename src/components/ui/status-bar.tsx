import { Badge } from "@/components/ui/badge";

export function StatusBar() {
  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        <span>All systems operational</span>
      </div>
      <Badge variant="secondary" className="text-xs font-normal">
        US-East
      </Badge>
      <span className="hidden sm:inline">99.99% uptime</span>
    </div>
  );
}
