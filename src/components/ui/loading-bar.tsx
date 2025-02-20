/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import LoadingBar from "react-top-loading-bar";

type LoadingBarProps = {
  isLoading?: boolean;
};

export const TopLoadingBar = ({ isLoading }: LoadingBarProps) => {
  const loadingRef = useRef<any>(null);

  useEffect(() => {
    if (isLoading) {
      loadingRef.current?.continuousStart();
    } else {
      loadingRef.current?.complete();
    }
  }, [isLoading]);

  return (
    <LoadingBar
      color="hsl(var(--foreground))"
      ref={loadingRef}
      height={3}
      shadowStyle={{ boxShadow: "0 0 10px hsl(var(--foreground))" }}
    />
  );
};
