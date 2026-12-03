"use client";

import { ThinkingOrb, type OrbState } from "thinking-orbs";
import type { ReactNode } from "react";
import styled from "styled-components";

interface OrbProgressLabelProps {
  children: ReactNode;
  size?: 20 | 64;
  state?: OrbState;
}

interface ThinkingLoaderProps {
  label: string;
  centered?: boolean;
  size?: 20 | 64;
  state?: OrbState;
}

const ProgressLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  vertical-align: middle;
`;

const LoadingStatus = styled.div<{ $centered: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $centered }) => ($centered ? "center" : "flex-start")};
  min-height: ${({ $centered }) => ($centered ? "120px" : "auto")};
  color: #77717b;
  font-size: 14px;
  text-align: ${({ $centered }) => ($centered ? "center" : "left")};

  ${ProgressLabel} {
    flex-direction: ${({ $centered }) => ($centered ? "column" : "row")};
  }
`;

export function OrbProgressLabel({
  children,
  size = 20,
  state = "working",
}: OrbProgressLabelProps) {
  return (
    <ProgressLabel>
      <ThinkingOrb
        state={state}
        size={size}
        theme="light"
        aria-hidden="true"
      />
      <span>{children}</span>
    </ProgressLabel>
  );
}

export default function ThinkingLoader({
  label,
  centered = false,
  size = 20,
  state = "searching",
}: ThinkingLoaderProps) {
  return (
    <LoadingStatus role="status" aria-label={label} $centered={centered}>
      <OrbProgressLabel size={size} state={state}>
        {label}
      </OrbProgressLabel>
    </LoadingStatus>
  );
}
