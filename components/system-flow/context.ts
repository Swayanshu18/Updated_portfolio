"use client";

import { createContext, useContext } from "react";

/**
 * What a project's custom visual can listen to. `cues` are the `cue` strings of the steps
 * reached so far in the current run (see FlowStep.cue); `run` increments every new run.
 */
export interface FlowSignal {
  cues: string[];
  run: number;
  seq: string;
  active: boolean;
}

export const FlowContext = createContext<FlowSignal>({ cues: [], run: 0, seq: "", active: false });

export const useFlowSignal = () => useContext(FlowContext);

/** true once a step with this cue has been reached in the current run */
export const useCue = (cue: string) => useFlowSignal().cues.includes(cue);
