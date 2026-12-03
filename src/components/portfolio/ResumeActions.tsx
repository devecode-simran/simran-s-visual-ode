import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resume } from "@/lib/site";
import { cn } from "@/lib/utils";

type ResumeActionsProps = {
  className?: string;
  inline?: boolean;
  layout?: "row" | "stack";
  size?: "portfolio" | "portfolioSm";
};

export function ResumeActions({
  className,
  inline = false,
  layout = "row",
  size = "portfolio",
}: ResumeActionsProps) {
  const buttons = (
    <>
      <Button variant="portfolioOutline" size={size} className="gap-2" asChild>
        <Link to={resume.viewPath} data-cursor="pointer">
          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden />
          View resume
        </Link>
      </Button>
      <Button variant="portfolioOutline" size={size} className="gap-2" asChild>
        <a href={resume.pdfPath} download={resume.pdfFileName} data-cursor="pointer">
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Download PDF
        </a>
      </Button>
    </>
  );

  if (inline) {
    return buttons;
  }

  return (
    <div
      className={cn(
        "flex gap-3",
        layout === "stack" ? "flex-col sm:flex-row" : "flex-wrap",
        className,
      )}
    >
      {buttons}
    </div>
  );
}
