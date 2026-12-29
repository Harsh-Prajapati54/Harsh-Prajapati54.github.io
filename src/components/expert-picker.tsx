"use client";

import { useState } from "react";
import { Cells } from "@/components/cells";

const EXPERTS = 256;
const PICKS = 8;
const FIRST_PICKS = [5, 38, 71, 109, 150, 187, 214, 249];

function pickExperts(): number[] {
  const picks = new Set<number>();
  while (picks.size < PICKS) picks.add(Math.floor(Math.random() * EXPERTS));
  return [...picks];
}

/** An illustration of routing: 8 of 256 squares. Not real model output. */
export function ExpertPicker({ caption }: { caption: string }) {
  const [picks, setPicks] = useState(FIRST_PICKS);

  return (
    <>
      <Cells
        cells={Array.from({ length: EXPERTS }, (_, index) =>
          picks.includes(index) ? "code" : "code-empty",
        )}
        label={`${EXPERTS} squares, ${PICKS} of them filled`}
        className="w-[205px] grid-cols-16 gap-[3px]"
      />
      <p className="measure">{caption}</p>
      <button
        type="button"
        onClick={() => setPicks(pickExperts())}
        className="focus-code min-h-9 cursor-pointer rounded-control border border-code-gutter px-3 transition-hover hover:border-concrete"
      >
        Route another token
      </button>
    </>
  );
}
