import { HalfProject } from "@/components/sections/half-project";
import { portfolio } from "@/data/portfolio";

/** Where the same passage lands in each list, counting from 0. */
const stacks = [
  { name: "Keyword", position: 2 },
  { name: "Vector", position: 1 },
  { name: "Merged", position: 0 },
];

export function AskMyPaper() {
  return (
    <HalfProject
      project={portfolio.askMyPaper}
      caption="A passage that both searches like moves to the top."
      className="border-line md:border-l md:pl-10"
    >
      <div
        role="img"
        aria-label="Three ranked lists. One passage is third by keyword, second by vector and first once merged."
        className="grid w-full max-w-85 grid-cols-3 gap-5"
      >
        {stacks.map((stack) => (
          <div key={stack.name}>
            <div className="text-[15px] leading-5">{stack.name}</div>
            <div className="mt-2 grid gap-1.5">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className={`h-3 ${index === stack.position ? "bg-orange" : "border border-muted"}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </HalfProject>
  );
}
